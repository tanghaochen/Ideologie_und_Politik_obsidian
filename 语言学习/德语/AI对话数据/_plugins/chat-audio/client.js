// Inline voice player for DS Bot chat messages.
//
// The assistant writes a fenced block whose language is `devoice` and whose body
// is the audio path (or an audio id). This module registers a fence layer for
// that language and replaces the code block with a player.
//
// v1.3 playback path — the point is that the control is *ready before you click*:
//   1) the host half (index.js) exposes the file on DS Bot's own origin
//      (`/api/chat-audio/media`), so the bytes come from a local disk read with
//      no token exchange and no cross-origin connection;
//   2) this module prefetches those bytes into a blob as soon as a fence appears
//      (and on hover), and keeps ONE shared <audio> element for the whole chat;
//   3) a click therefore only has to call play() on a source that is already in
//      memory — milliseconds, and the user gesture is never lost.
// Fallbacks (only when the host route is unavailable): the authenticated
// `workspace-read` media URL, then the external helper server on 8794.
//
// Why v1.2 was slow: every fence mounted its own `new Audio(src)` with
// preload='auto' pointing at http://127.0.0.1:8794 — a cross-origin request per
// player competing for sockets, and each element had to fetch and decode from
// scratch on the first click.
window.__ModuleLoader__.load({
  id: '@local/chat-audio',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const AUDIO_EXT = /\.(mp3|wav|m4a|ogg|oga|opus|flac|aac)$/i
    const DEFAULT_DIR = '训练记录/语音/audio'
    // Same-origin route registered by the host half.
    const HOST_ROUTE = 'api/chat-audio/media?'
    // External helper server, kept as the last resort.
    const LEGACY_MEDIA = 'http://127.0.0.1:8794/media?path='
    const MEDIA_CACHE = new Map()
    const MEDIA_CACHE_MS = 10 * 60 * 1000
    const MAX_BUFFER_BYTES = 8 * 1024 * 1024
    const MAX_BUFFERS = 4
    const FAIL_COOLDOWN_MS = 4000
    const PREFETCH_DEBOUNCE_MS = 120

    function cacheKeyOf(sessionId, path) {
      return `${sessionId || ''}\u0000${path}`
    }

    function resolveAudioPath(code) {
      let raw = String(code || '').trim()
      if (raw === '') return ''
      raw = raw.split(/\r?\n/).map(line => line.trim()).find(Boolean) || ''
      raw = raw.replace(/^`+/, '').replace(/`+$/, '').trim()
      raw = raw.replace(/^(?:file|path|audio)\s*[:：]\s*/i, '').trim()
      if (raw === '') return ''
      if (AUDIO_EXT.test(raw) || /[\\/]/.test(raw)) return raw
      return `${DEFAULT_DIR}/${raw}.mp3`
    }

    async function botCall(endpoint, payload, signal) {
      const response = await fetch('api/bot', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ endpoint, payload }),
        signal,
        cache: 'no-store',
        credentials: 'same-origin',
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const body = await response.json().catch(() => ({}))
      if (!body || body.ok !== true) {
        const message = body && body.error && body.error.message
        throw new Error(typeof message === 'string' && message !== '' ? message : '请求失败')
      }
      return body.value
    }

    function fileLabel(path) {
      const match = /[\\/]([^\\/]+)$/.exec(String(path || ''))
      return match ? match[1] : String(path || '')
    }

    function fmt(sec) {
      if (!Number.isFinite(sec) || sec < 0) return '0:00'
      const total = Math.floor(sec)
      return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
    }

    function now() {
      try {
        if (typeof performance !== 'undefined' && typeof performance.now === 'function') return performance.now()
      } catch {}
      return Date.now()
    }

    function hostMediaUrl(sessionId, path) {
      const key = cacheKeyOf(sessionId, path)
      const cached = MEDIA_CACHE.get(key)
      if (cached && Date.now() - cached.at < MEDIA_CACHE_MS) return Promise.resolve(cached.src)
      return botCall('workspace-read', { sessionId, path })
        .then((value) => {
          if (!value || value.kind !== 'audio' || typeof value.mediaUrl !== 'string' || value.mediaUrl === '') {
            throw new Error('这个文件不是可播放的音频')
          }
          MEDIA_CACHE.set(key, { src: value.mediaUrl, at: Date.now() })
          return value.mediaUrl
        })
        .catch(() => '')
    }

    function buildProviders(path, sessionId) {
      const list = []
      if (!path) return list
      const query = `path=${encodeURIComponent(path)}${sessionId ? `&session=${encodeURIComponent(sessionId)}` : ''}`
      list.push({ url: HOST_ROUTE + query })
      if (sessionId) list.push({ resolve: () => hostMediaUrl(sessionId, path) })
      list.push({ url: LEGACY_MEDIA + encodeURIComponent(path) })
      return list
    }

    // ---------------------------------------------------------------------
    // One shared audio engine for the whole chat.
    // ---------------------------------------------------------------------
    const engine = {
      el: null,
      key: '',
      providers: [],
      cursor: 0,
      attempts: 0,
      status: 'idle', // idle | loading | playing | paused | ended | error
      current: 0,
      duration: 0,
      error: '',
      wantPlay: false,
      bufferedUrl: '',
      buffers: new Map(),
      pending: new Map(),
      failed: new Map(),
      skipBuffer: new Set(),
      subs: new Set(),
    }

    function revokeUrl(url) {
      if (typeof url !== 'string' || url.indexOf('blob:') !== 0) return
      if (url === engine.bufferedUrl) return
      try { URL.revokeObjectURL(url) } catch {}
    }

    function dropBuffer(key) {
      const entry = engine.buffers.get(key)
      if (!entry) return
      engine.buffers.delete(key)
      revokeUrl(entry.url)
    }

    function rememberBuffer(key, entry) {
      const existing = engine.buffers.get(key)
      if (existing) revokeUrl(existing.url)
      engine.buffers.set(key, entry)
      while (engine.buffers.size > MAX_BUFFERS) {
        const oldest = engine.buffers.keys().next().value
        if (oldest === key) break
        const gone = engine.buffers.get(oldest)
        engine.buffers.delete(oldest)
        if (gone) revokeUrl(gone.url)
      }
    }

    function snapshotFor(key) {
      if (!engine.key || engine.key !== key) {
        return { active: false, status: 'idle', current: 0, duration: 0, error: '' }
      }
      return {
        active: true,
        status: engine.status,
        current: engine.current,
        duration: Number.isFinite(engine.duration) ? engine.duration : 0,
        error: engine.error,
      }
    }

    function emit(scope) {
      for (const entry of [...engine.subs]) {
        if (scope !== 'all' && entry.key !== engine.key) continue
        try { entry.cb(snapshotFor(entry.key)) } catch {}
      }
    }

    function subscribe(key, cb) {
      const entry = { key, cb }
      engine.subs.add(entry)
      try { cb(snapshotFor(key)) } catch {}
      return () => { engine.subs.delete(entry) }
    }

    function ensureEl() {
      if (engine.el) return engine.el
      if (typeof Audio === 'undefined') return null
      let el
      try { el = new Audio() } catch { return null }
      el.preload = 'auto'
      el.addEventListener('loadedmetadata', () => {
        engine.duration = Number(el.duration) || 0
        emit('all')
      })
      el.addEventListener('durationchange', () => {
        engine.duration = Number(el.duration) || 0
        emit('all')
      })
      el.addEventListener('timeupdate', () => {
        engine.current = Number(el.currentTime) || 0
        emit('active')
      })
      el.addEventListener('play', () => {
        engine.status = 'playing'
        engine.error = ''
        engine.current = Number(el.currentTime) || 0
        emit('all')
      })
      el.addEventListener('playing', () => {
        if (engine.status === 'loading') {
          engine.status = 'playing'
          emit('all')
        }
      })
      el.addEventListener('pause', () => {
        if (engine.status === 'playing') {
          engine.status = 'paused'
          emit('all')
        }
      })
      el.addEventListener('ended', () => {
        engine.status = 'ended'
        engine.wantPlay = false
        engine.current = 0
        emit('all')
      })
      el.addEventListener('error', () => recover('解码或读取失败'))
      engine.el = el
      return el
    }

    function playNow(el) {
      if (!el) return
      engine.wantPlay = true
      try {
        const result = el.play()
        if (result && typeof result.then === 'function') {
          result.catch(() => {
            if (engine.status === 'loading') {
              engine.status = 'paused'
              emit('all')
            }
          })
        }
      } catch {
        if (engine.status === 'loading') {
          engine.status = 'paused'
          emit('all')
        }
      }
    }

    function resolveUrl(provider) {
      if (!provider) return Promise.resolve('')
      if (typeof provider.url === 'string' && provider.url !== '') return Promise.resolve(provider.url)
      if (typeof provider.resolve === 'function') {
        try {
          return Promise.resolve(provider.resolve()).then(value => (typeof value === 'string' ? value : ''))
        } catch {
          return Promise.resolve('')
        }
      }
      return Promise.resolve('')
    }

    function loadSrc(el, key, url, autoplay) {
      engine.key = key
      engine.status = 'loading'
      engine.current = 0
      engine.duration = 0
      engine.error = ''
      engine.bufferedUrl = typeof url === 'string' && url.indexOf('blob:') === 0 ? url : ''
      try {
        el.src = url
      } catch {
        engine.status = 'error'
        engine.error = '地址无效'
        emit('all')
        return
      }
      el.preload = 'auto'
      try { el.load() } catch {}
      emit('all')
      if (autoplay) playNow(el)
    }

    function recover(reason) {
      const el = engine.el
      if (!el || !engine.key) return
      const key = engine.key
      engine.attempts += 1
      if (engine.attempts > 4) {
        engine.status = 'error'
        engine.error = reason || '无法加载语音'
        emit('all')
        return
      }
      if (engine.bufferedUrl) {
        const broken = engine.bufferedUrl
        engine.bufferedUrl = ''
        dropBuffer(key)
        revokeUrl(broken)
      }
      engine.cursor += 1
      const list = engine.providers || []
      if (engine.cursor >= list.length) {
        engine.status = 'error'
        engine.error = reason || '无法加载语音'
        emit('all')
        return
      }
      engine.status = 'loading'
      emit('all')
      resolveUrl(list[engine.cursor]).then((url) => {
        if (engine.key !== key) return
        if (!url) { recover('空地址'); return }
        loadSrc(el, key, url, engine.wantPlay)
      }).catch(() => recover('来源不可用'))
    }

    function ensureBuffer(key, providers) {
      const cached = engine.buffers.get(key)
      if (cached) return Promise.resolve(cached.url)
      if (engine.skipBuffer.has(key)) return Promise.resolve('')
      const failedAt = engine.failed.get(key)
      if (failedAt && Date.now() - failedAt < FAIL_COOLDOWN_MS) return Promise.resolve('')
      const inflight = engine.pending.get(key)
      if (inflight) return inflight
      const provider = providers && providers[0]
      if (!provider || typeof provider.url !== 'string' || provider.url === '') return Promise.resolve('')
      const started = now()
      const task = (async () => {
        const response = await fetch(provider.url, { credentials: 'same-origin', cache: 'force-cache' })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const size = Number(response.headers.get('content-length') || 0)
        if (!size || size > MAX_BUFFER_BYTES) return ''
        const blob = await response.blob()
        if (!blob || blob.size === 0) throw new Error('空音频')
        const url = URL.createObjectURL(blob)
        rememberBuffer(key, { url, bytes: blob.size, at: Date.now(), ms: Math.round(now() - started) })
        return url
      })().catch(() => {
        engine.failed.set(key, Date.now())
        return ''
      })
      engine.pending.set(key, task)
      const clear = () => { engine.pending.delete(key) }
      task.then(clear, clear)
      return task
    }

    function start(key, providers, options) {
      const el = ensureEl()
      if (!el) return
      const autoplay = !options || options.autoplay !== false
      engine.providers = providers
      engine.wantPlay = autoplay
      if (options && options.force) {
        engine.cursor = 0
        engine.attempts = 0
        engine.skipBuffer.delete(key)
        engine.failed.delete(key)
        dropBuffer(key)
      }
      if (engine.key === key && el.src && !(options && options.force)) {
        if (autoplay) playNow(el)
        return
      }
      const ready = engine.buffers.get(key)
      engine.cursor = 0
      engine.attempts = 0
      if (ready) {
        loadSrc(el, key, ready.url, autoplay)
        return
      }
      const first = providers && providers[0]
      if (first && typeof first.url === 'string' && first.url !== '') {
        // Play straight from the same-origin URL inside the click gesture; the
        // background buffer attempt would only duplicate the download.
        engine.skipBuffer.add(key)
        loadSrc(el, key, first.url, autoplay)
        return
      }
      engine.status = 'loading'
      engine.current = 0
      engine.duration = 0
      engine.key = key
      emit('all')
      ensureBuffer(key, providers).then((url) => {
        if (engine.key !== key) return
        if (!url) { recover('无法取得音频'); return }
        loadSrc(el, key, url, autoplay)
      })
    }

    function toggle(key, providers) {
      const el = ensureEl()
      if (!el) return
      const sameTrack = engine.key === key && el.src !== ''
      if (sameTrack && engine.status !== 'error') {
        if (el.paused) {
          playNow(el)
          return
        }
        engine.wantPlay = false
        try { el.pause() } catch {}
        return
      }
      start(key, providers, { autoplay: true, force: sameTrack && engine.status === 'error' })
    }

    function seek(key, ratio) {
      const el = engine.el
      if (!el || engine.key !== key) return
      const duration = Number(el.duration)
      if (!Number.isFinite(duration) || duration <= 0) return
      const clamped = Math.min(0.999, Math.max(0, ratio))
      try { el.currentTime = clamped * duration } catch {}
    }

    function prefetch(key, providers) {
      if (!key || !providers || providers.length === 0) return
      if (typeof window === 'undefined' || typeof document === 'undefined') return
      ensureBuffer(key, providers).then((url) => {
        if (!url || engine.key === key) return
        const el = ensureEl()
        if (!el) return
        const busy = engine.key !== '' && engine.status !== 'ended' && engine.status !== 'error'
        if (busy) return
        engine.key = key
        engine.providers = providers
        engine.cursor = 0
        engine.attempts = 0
        engine.status = 'idle'
        engine.current = 0
        engine.duration = 0
        engine.error = ''
        engine.wantPlay = false
        engine.bufferedUrl = url
        try { el.src = url } catch { return }
        el.preload = 'auto'
        try { el.load() } catch {}
        emit('all')
      })
    }

    // Only the last rendered fence prefetches: during streaming the newest
    // message is the one the user is about to play.
    let prefetchTimer = 0
    let prefetchRequest = null
    function requestPrefetch(key, providers) {
      if (!key || typeof window === 'undefined' || typeof document === 'undefined') return
      prefetchRequest = { key, providers }
      try { clearTimeout(prefetchTimer) } catch {}
      prefetchTimer = setTimeout(() => {
        const request = prefetchRequest
        prefetchRequest = null
        if (request) prefetch(request.key, request.providers)
      }, PREFETCH_DEBOUNCE_MS)
    }

    function VoiceFence(props) {
      const path = React.useMemo(() => resolveAudioPath(props.code), [props.code])
      const sessionId = props.sessionId
      const title = React.useMemo(() => {
        const meta = typeof props.meta === 'string' ? props.meta.trim() : ''
        return meta !== '' ? meta : '本轮语音'
      }, [props.meta])
      const providers = React.useMemo(() => buildProviders(path, sessionId), [path, sessionId])
      const key = React.useMemo(() => cacheKeyOf(sessionId, path), [path, sessionId])

      const [snap, setSnap] = React.useState(snapshotFor(key))
      const streaming = !!props.streaming

      React.useEffect(() => subscribe(key, setSnap), [key])
      React.useEffect(() => {
        if (!streaming && path) requestPrefetch(key, providers)
      }, [key, streaming, path])

      if (path === '' || !AUDIO_EXT.test(path)) return props.children
      if (streaming && snap.active && snap.error) return props.children

      const playing = snap.active && snap.status === 'playing'
      const loading = snap.active && snap.status === 'loading'
      const error = snap.active ? snap.error : ''
      const current = snap.active ? snap.current : 0
      const duration = snap.active ? snap.duration : 0
      const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0
      const name = fileLabel(path)

      const activate = () => {
        toggle(key, providers)
      }

      const scrub = (event) => {
        const target = event && event.currentTarget
        if (!target || typeof target.getBoundingClientRect !== 'function') return
        const rect = target.getBoundingClientRect()
        if (!rect || !rect.width) return
        seek(key, (event.clientX - rect.left) / rect.width)
      }

      return h('div', {
        className: 'dsb-voice-fence',
        'data-ready': snap.active && !error ? '1' : '0',
        style: {
          margin: '8px 0',
          padding: '9px 11px',
          border: '1px solid var(--bt-line, rgba(127,127,127,.28))',
          borderRadius: '10px',
          background: 'var(--bt-card, rgba(127,127,127,.08))',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
        },
      }, [
        h('div', {
          key: 'head',
          style: { display: 'flex', alignItems: 'center', gap: '8px', minHeight: '18px' },
        }, [
          h('span', {
            key: 'icon',
            'aria-hidden': true,
            style: { fontSize: '14px', lineHeight: '18px' },
          }, playing ? '🔊' : '🔈'),
          h('span', {
            key: 'title',
            style: {
              fontSize: '12px',
              lineHeight: '18px',
              color: 'var(--bt-ink, #e8e8e8)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            },
          }, title),
          h('span', {
            key: 'name',
            style: {
              marginLeft: 'auto',
              maxWidth: '48%',
              fontSize: '11px',
              color: 'var(--bt-ink-3, #7f8aa3)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            },
          }, error ? '加载失败' : name),
        ]),
        h('div', {
          key: 'body',
          style: { display: 'flex', alignItems: 'center', gap: '8px' },
        }, [
          h('button', {
            key: 'toggle',
            type: 'button',
            onClick: activate,
            'aria-label': error ? '重试' : (playing ? '暂停' : '播放'),
            style: {
              width: '30px',
              height: '30px',
              flex: '0 0 auto',
              borderRadius: '15px',
              border: '1px solid var(--bt-line, rgba(127,127,127,.35))',
              background: 'var(--bt-accent, #4c7dff)',
              color: '#fff',
              fontSize: '12px',
              lineHeight: '28px',
              padding: 0,
              cursor: 'pointer',
            },
          }, error ? '↻' : (playing ? '❚❚' : '▶')),
          h('div', {
            key: 'track',
            onClick: scrub,
            style: {
              position: 'relative',
              flex: '1 1 auto',
              height: '6px',
              borderRadius: '3px',
              background: 'var(--bt-line, rgba(127,127,127,.28))',
              overflow: 'hidden',
              cursor: duration > 0 ? 'pointer' : 'default',
            },
          }, h('div', {
            style: {
              position: 'absolute',
              inset: '0 auto 0 0',
              width: `${progress}%`,
              background: 'var(--bt-accent, #4c7dff)',
              transition: 'width .25s linear',
            },
          })),
          h('span', {
            key: 'time',
            style: { fontSize: '11px', color: 'var(--bt-ink-3, #7f8aa3)', whiteSpace: 'nowrap' },
          }, error ? '点击重试' : (loading ? '准备中…' : `${fmt(current)} / ${fmt(duration)}`)),
        ]),
      ])
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        const Bound = (props) => h(VoiceFence, props)
        ctx.effect(() => ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'devoice',
          order: 20,
        }, Bound)))
      },
      // Exposed for _selftest.cjs only; the chat runtime ignores unknown fields.
      __internals: {
        engine,
        snapshotFor,
        prefetch,
        toggle,
        start,
        seek,
        ensureBuffer,
        recover,
        resolveAudioPath,
        buildProviders,
      },
    }
  },
})
