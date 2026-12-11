// Inline voice player for DS Bot chat messages.
//
// The assistant writes a fenced block whose language is `devoice` and whose body
// is the audio path (or an audio id). This module registers a fence layer for
// that language and replaces the code block with a player.
//
// Prefetch from DS Bot's own origin and preload the likely next clip in one
// shared <audio>. On a cold click, use the same-origin URL and call play()
// inside the gesture instead of waiting on the prefetch. workspace-read and
// the external helper on 8794 are fallbacks for failed user playback only.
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
    const HAVE_FUTURE_DATA = 3
    const TRACE_LIMIT = 256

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

    async function botCall(endpoint, payload) {
      const response = await fetch('api/bot', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ endpoint, payload }),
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

    const tracing = (() => {
      try { return window.sessionStorage.getItem('chat-audio:trace') === '1' } catch { return false }
    })()
    const traceRows = []
    let trackId = 0
    let clickId = 0
    let sourceId = 0
    if (tracing) {
      window.__chatAudioTrace = {
        version: '1.3.2',
        read: () => traceRows.map(row => ({ ...row })),
        clear: () => { traceRows.length = 0 },
      }
    }

    const roundMs = (ms) => Math.round(ms * 10) / 10
    function mark(track, event, fields, at) {
      if (!tracing) return
      if (!track.id) track.id = ++trackId
      if (traceRows.length === TRACE_LIMIT) traceRows.shift()
      traceRows.push({ t: roundMs(at ?? now()), track: track.id, event, ...fields })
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
      list.push({ via: 'same-origin', url: HOST_ROUTE + query })
      if (sessionId) list.push({ via: 'workspace-read', resolve: () => hostMediaUrl(sessionId, path) })
      list.push({ via: '8794', url: LEGACY_MEDIA + encodeURIComponent(path) })
      return list
    }

    function makeTrack(path, sessionId) {
      return { key: cacheKeyOf(sessionId, path), providers: buildProviders(path, sessionId) }
    }

    // ---------------------------------------------------------------------
    // One shared audio engine for the whole chat.
    // ---------------------------------------------------------------------
    const engine = {
      el: null,
      track: null,
      source: null,
      intent: null,
      status: 'idle', // idle | loading | playing | paused | ended | error
      current: 0,
      duration: 0,
      error: '',
      playedOnce: false,
      buffers: new Map(),
      failed: new Map(),
      subs: new Map(),
    }

    function revokeUnused(key, url) {
      if (!url.startsWith('blob:') || engine.source?.url === url || engine.buffers.get(key) === url) return
      try { URL.revokeObjectURL(url) } catch {}
    }

    function dropBuffer(key) {
      const url = engine.buffers.get(key)
      if (!url) return
      engine.buffers.delete(key)
      revokeUnused(key, url)
    }

    function getBuffer(key) {
      const url = engine.buffers.get(key)
      if (!url) return ''
      engine.buffers.delete(key)
      engine.buffers.set(key, url)
      return url
    }

    function rememberBuffer(key, url) {
      dropBuffer(key)
      engine.buffers.set(key, url)
      if (engine.buffers.size > MAX_BUFFERS) dropBuffer(engine.buffers.keys().next().value)
      engine.failed.delete(key)
    }

    function rememberFailure(key) {
      if (engine.failed.size >= 32) engine.failed.delete(engine.failed.keys().next().value)
      engine.failed.set(key, now())
    }

    function snapshotFor(key) {
      if (engine.track?.key !== key) {
        return { key, active: false, ready: false, status: 'idle', current: 0, duration: 0, error: '' }
      }
      return {
        key,
        active: true,
        ready: !!engine.source && engine.source.src === engine.el.currentSrc
          && engine.el.readyState >= HAVE_FUTURE_DATA && !engine.el.error,
        status: engine.status,
        current: engine.current,
        duration: engine.duration,
        error: engine.error,
      }
    }

    function emit(key = engine.track?.key) {
      const listeners = engine.subs.get(key)
      if (!listeners) return
      const snapshot = snapshotFor(key)
      for (const cb of listeners) {
        try { cb(snapshot) } catch {}
      }
    }

    function subscribe(key, cb) {
      const listeners = engine.subs.get(key) || new Set()
      engine.subs.set(key, listeners)
      listeners.add(cb)
      cb(snapshotFor(key))
      return () => {
        listeners.delete(cb)
        if (!listeners.size) engine.subs.delete(key)
      }
    }

    function ensureEl() {
      if (engine.el) return engine.el
      if (typeof Audio === 'undefined') return null
      let el
      try { el = new Audio() } catch { return null }
      el.preload = 'auto'
      const currentSource = () => engine.source?.src === el.currentSrc ? engine.source : null
      const updateDuration = () => {
        if (!currentSource()) return
        engine.duration = Number.isFinite(el.duration) ? el.duration : 0
        emit()
      }
      el.addEventListener('loadedmetadata', updateDuration)
      el.addEventListener('durationchange', updateDuration)
      el.addEventListener('canplay', () => {
        const source = currentSource()
        if (!source || el.readyState < HAVE_FUTURE_DATA || el.error) return
        if (tracing && !source.markedReady) {
          source.markedReady = true
          mark(source.track, 'canplay', {
            source: source.id, via: source.via, fromLoadMs: roundMs(now() - source.at),
          })
        }
        emit()
      })
      el.addEventListener('waiting', () => {
        if (currentSource()) emit()
      })
      el.addEventListener('timeupdate', () => {
        if (!currentSource() || el.ended) return
        engine.current = Number(el.currentTime) || 0
        emit()
      })
      el.addEventListener('playing', () => {
        const source = currentSource()
        const intent = engine.intent
        const attempt = intent?.attempt
        if (!source || attempt?.source !== source || el.paused || el.ended
          || el.error || el.readyState < HAVE_FUTURE_DATA) return
        attempt.playingAt = tracing ? now() : 0
        finishPlaying(intent, attempt)
      })
      el.addEventListener('pause', () => {
        if (!currentSource() || !el.paused || el.ended || engine.status !== 'playing') return
        cancelIntent('paused')
        engine.status = 'paused'
        emit()
      })
      el.addEventListener('ended', () => {
        if (!currentSource() || !el.ended || !engine.intent) return
        cancelIntent('ended')
        engine.status = 'ended'
        engine.current = 0
        emit()
      })
      el.addEventListener('error', () => {
        const source = engine.source
        if (source && el.error && source.src === el.src && (!el.currentSrc || currentSource())) {
          recover(source)
        }
      })
      engine.el = el
      return el
    }

    function cancelIntent(reason) {
      const intent = engine.intent
      if (!intent) return
      engine.intent = null
      if (!intent.played) mark(intent.track, 'cancelled', { click: intent.id, reason })
    }

    function failIntent(intent, reason) {
      if (engine.intent !== intent) return
      engine.intent = null
      engine.status = 'error'
      engine.error = '无法播放语音'
      mark(intent.track, 'failed', {
        click: intent.id, reason, fromClickMs: tracing ? roundMs(now() - intent.at) : undefined,
      })
      emit()
    }

    function finishPlaying(intent, attempt) {
      // A shared element can still have queued media events after a click or
      // source change. Also require the current play() promise to succeed.
      const { source, playingAt, playAt } = attempt
      if (engine.intent !== intent || engine.source !== source || intent.attempt !== attempt
        || !attempt.accepted || playingAt === undefined || engine.el.paused || engine.el.ended) return
      if (!intent.played) {
        mark(intent.track, 'playing', {
          click: intent.id, source: source.id, via: source.via,
          fromClickMs: tracing ? roundMs(playingAt - intent.at) : undefined,
          fromPlayMs: tracing ? roundMs(playingAt - playAt) : undefined,
        }, playingAt)
      }
      intent.played = true
      engine.playedOnce = true
      engine.status = 'playing'
      emit()
    }

    function playNow(intent, source) {
      const el = engine.el
      const attempt = { source, playAt: tracing ? now() : undefined }
      intent.attempt = attempt
      engine.status = 'loading'
      engine.error = ''
      mark(intent.track, 'play', { click: intent.id, source: source.id, via: source.via }, attempt.playAt)
      const accepted = () => {
        attempt.accepted = true
        finishPlaying(intent, attempt)
      }
      const rejected = (error) => {
        if (engine.intent !== intent || engine.source !== source || intent.attempt !== attempt) return
        if (error?.name === 'NotSupportedError' || el.error?.code >= 2) {
          recover(source)
        } else {
          failIntent(intent, error?.name === 'NotAllowedError' ? 'blocked' : 'play-rejected')
        }
      }
      try {
        const result = el.play()
        if (result) result.then(accepted, rejected)
        else accepted()
      } catch (error) { rejected(error) }
      emit()
    }

    function resetSource() {
      const previous = engine.source
      engine.source = null
      engine.current = 0
      engine.duration = 0
      return previous
    }

    function unloadSource() {
      const previous = resetSource()
      if (!previous) return
      const el = engine.el
      el.pause()
      el.removeAttribute('src')
      el.load()
      revokeUnused(previous.track.key, previous.url)
    }

    function loadSrc(track, url, via, next, intent) {
      const el = ensureEl()
      if (!el) return
      const previousKey = engine.track?.key
      const previous = resetSource()
      if (!el.paused) el.pause()
      const source = { track, url, via, next }
      engine.track = track
      engine.source = source
      engine.status = intent ? 'loading' : 'idle'
      engine.error = ''
      try {
        if (tracing) {
          source.id = ++sourceId
          source.at = now()
          mark(track, 'load', { source: source.id, via, click: intent?.id }, source.at)
        }
        el.src = url
        source.src = el.src
        el.load()
        if (engine.source === source) {
          if (intent) playNow(intent, source)
          else emit()
        }
      } catch {
        recover(source)
      } finally {
        if (previous) revokeUnused(previous.track.key, previous.url)
        if (previousKey && previousKey !== track.key) emit(previousKey)
      }
    }

    async function tryProvider(intent, index) {
      const { track } = intent
      for (let i = index; i < track.providers.length; i++) {
        const provider = track.providers[i]
        let url = provider.url
        if (!url) {
          mark(track, 'resolve', { click: intent.id, via: provider.via })
          try { url = await provider.resolve() } catch {}
        }
        if (engine.intent !== intent) return
        if (!url) continue
        loadSrc(track, url, provider.via, i + 1, intent)
        return
      }
      failIntent(intent, 'no-source')
    }

    function recover(source) {
      if (engine.source !== source) return
      const { track, via, next } = source
      const intent = engine.intent
      mark(track, 'source-error', { source: source.id, via, click: intent?.id })
      if (via === 'blob') {
        if (engine.buffers.get(track.key) === source.url) dropBuffer(track.key)
        rememberFailure(track.key)
      }
      unloadSource()
      if (!intent) {
        // Preload must never start the RPC or the legacy player in the background.
        if (engine.status === 'idle') engine.track = null
        emit(track.key)
        return
      }
      engine.status = 'loading'
      emit()
      void tryProvider(intent, next)
    }

    // Only the latest candidate may install its blob. Abort on click, unmount
    // or replacement; checking identity also covers a fetch that already resolved.
    let prefetchRequest = null
    function cancelPrefetch(request = prefetchRequest) {
      if (!request || request !== prefetchRequest) return
      prefetchRequest = null
      clearTimeout(request.timer)
      request.controller.abort()
      mark(request.track, 'prefetch-cancelled')
    }

    async function ensureBuffer(request) {
      const { track, controller } = request
      const { key } = track
      const cached = getBuffer(key)
      if (cached) {
        mark(track, 'blob-ready', { via: 'cache' })
        return cached
      }
      const failedAt = engine.failed.get(key)
      if (failedAt !== undefined && now() - failedAt < FAIL_COOLDOWN_MS) {
        mark(track, 'prefetch-skipped', { reason: 'cooldown' })
        return ''
      }
      const started = tracing ? now() : undefined
      mark(track, 'prefetch-start', { via: 'same-origin', fromQueueMs: tracing ? roundMs(started - request.at) : undefined }, started)
      try {
        const response = await fetch(track.providers[0].url, {
          credentials: 'same-origin', cache: 'force-cache', signal: controller.signal,
        })
        const size = Number(response.headers.get('content-length'))
        if (request !== prefetchRequest || response.status !== 200 || !Number.isFinite(size) || size <= 0 || size > MAX_BUFFER_BYTES) {
          if (response.body) void response.body.cancel().catch(() => {})
          if (request === prefetchRequest) {
            rememberFailure(key)
            if (response.status !== 200) mark(track, 'prefetch-failed', { status: response.status })
            else mark(track, 'prefetch-skipped', { reason: 'size' })
          }
          return ''
        }
        const blob = await response.blob()
        if (request !== prefetchRequest) return ''
        if (!blob.size || blob.size > MAX_BUFFER_BYTES) throw new Error('Invalid audio size')
        const url = URL.createObjectURL(blob)
        rememberBuffer(key, url)
        mark(track, 'blob-ready', { via: 'same-origin', fromFetchMs: tracing ? roundMs(now() - started) : undefined })
        return url
      } catch {
        if (request === prefetchRequest) {
          rememberFailure(key)
          mark(track, 'prefetch-failed', { reason: 'fetch' })
        }
        return ''
      }
    }

    async function prefetch(request) {
      const { track } = request
      const url = await ensureBuffer(request)
      if (request !== prefetchRequest) return
      prefetchRequest = null
      if (!url || engine.source?.track.key === track.key) return
      if (engine.intent || engine.status === 'paused') return
      loadSrc(track, url, 'blob', 0, null)
    }

    function requestPrefetch(track, reason) {
      if (!track.providers.length || typeof document === 'undefined') return
      if (engine.source?.track.key === track.key) {
        if (reason !== 'settled') cancelPrefetch()
        return
      }
      // A hover/focus candidate takes priority over an automatic render.
      if (prefetchRequest?.track === track) {
        if (reason === 'interest') prefetchRequest.reason = reason
        return
      }
      if (reason === 'settled' && prefetchRequest?.reason === 'interest') return
      cancelPrefetch()
      const request = { track, reason, controller: new AbortController(), at: tracing ? now() : undefined }
      prefetchRequest = request
      mark(track, 'prefetch-queued', { reason }, request.at)
      request.timer = setTimeout(() => { void prefetch(request) }, 0)
    }

    function releasePrefetch(track) {
      if (prefetchRequest?.track === track) cancelPrefetch()
      if (engine.track === track && engine.status === 'idle' && !engine.intent) {
        unloadSource()
        engine.track = null
        emit(track.key)
      }
    }

    function toggle(track) {
      const at = tracing ? now() : undefined
      const { key } = track
      const sameTrack = engine.track?.key === key
      const existing = sameTrack && engine.status !== 'error' && !engine.el.error ? engine.source : null
      const cached = !existing && getBuffer(key)
      const click = tracing ? ++clickId : undefined
      if (sameTrack && engine.intent && !engine.el.ended) {
        mark(track, 'click', { click, action: 'pause' }, at)
        cancelIntent('paused')
        engine.el.pause()
        engine.status = existing ? 'paused' : 'idle'
        emit()
        return
      }
      mark(track, 'click', {
        click, action: 'play',
        via: existing?.via || (cached ? 'blob' : 'same-origin'),
        readiness: existing ? (engine.el.readyState >= HAVE_FUTURE_DATA ? 'canplay' : 'loaded') : (cached ? 'blob' : 'cold'),
        first: !engine.playedOnce,
      }, at)
      cancelPrefetch()
      cancelIntent('switched')
      const intent = { track, id: click, at }
      engine.intent = intent
      if (!ensureEl()) {
        engine.track = track
        failIntent(intent, 'audio-unavailable')
      } else if (existing) {
        engine.track = track
        playNow(intent, existing)
      } else if (cached) {
        loadSrc(track, cached, 'blob', 0, intent)
      } else {
        // tryProvider's first URL is synchronous; only an RPC fallback awaits.
        void tryProvider(intent, 0)
      }
    }

    function seek(key, ratio) {
      const el = engine.el
      if (!el || !engine.source || engine.track?.key !== key) return
      const duration = Number(el.duration)
      if (!Number.isFinite(duration) || duration <= 0) return
      const clamped = Math.min(0.999, Math.max(0, ratio))
      try { el.currentTime = clamped * duration } catch {}
    }

    function VoiceFence(props) {
      const path = React.useMemo(() => resolveAudioPath(props.code), [props.code])
      const sessionId = props.sessionId ?? props.session?.id ?? props.face?.sessionId
      const title = React.useMemo(() => {
        const meta = typeof props.meta === 'string' ? props.meta.trim() : ''
        return meta !== '' ? meta : '本轮语音'
      }, [props.meta])
      const track = React.useMemo(() => makeTrack(path, sessionId), [path, sessionId])
      const { key } = track
      const valid = AUDIO_EXT.test(path)
      const streaming = !!props.streaming
      const [stored, setSnap] = React.useState(() => snapshotFor(key))
      const snap = stored.key === key ? stored : snapshotFor(key)
      const visible = valid && !(streaming && snap.error)

      React.useEffect(() => {
        if (!valid) return
        const off = subscribe(key, setSnap)
        return () => { off(); releasePrefetch(track) }
      }, [track, valid])
      React.useEffect(() => {
        if (!visible || track.committed === streaming) return
        track.committed = streaming
        mark(track, 'commit', { streaming })
      }, [track, streaming, visible])
      React.useEffect(() => {
        if (valid && !streaming) requestPrefetch(track, 'settled')
      }, [track, valid, streaming])

      if (!visible) return props.children

      const loading = snap.active && snap.status === 'loading'
      const playing = snap.active && (snap.status === 'playing' || loading)
      const error = snap.active ? snap.error : ''
      const current = snap.active ? snap.current : 0
      const duration = snap.active ? snap.duration : 0
      const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0
      const name = fileLabel(path)

      const activate = () => { toggle(track) }
      const prepare = () => { requestPrefetch(track, 'interest') }

      const scrub = (event) => {
        const target = event && event.currentTarget
        if (!target || typeof target.getBoundingClientRect !== 'function') return
        const rect = target.getBoundingClientRect()
        if (!rect || !rect.width) return
        seek(key, (event.clientX - rect.left) / rect.width)
      }

      return h('div', {
        className: 'dsb-voice-fence',
        'data-ready': snap.ready && !error ? '1' : '0',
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
            onPointerEnter: prepare,
            onFocus: prepare,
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
        makeTrack,
        requestPrefetch,
        releasePrefetch,
        toggle,
      },
    }
  },
})
