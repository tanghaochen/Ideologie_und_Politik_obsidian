// Inline voice player for DS Bot chat messages.
//
// The assistant writes a fenced block whose language is `devoice` and whose body
// is the audio path (or an audio id). This module registers a fence layer for that
// language and replaces the code block with a player. The file is resolved through
// DS Bot's own `workspace-read` channel, which returns the authenticated media URL
// the desktop app already uses for its audio preview.
//
// v1.1: the control is rendered and clickable immediately. Resolving the media URL
// happens in the background; a click that lands before the URL is ready is queued
// and playback starts as soon as the URL arrives. This removes the "wait a few
// seconds before the player can be clicked" gap.
window.__ModuleLoader__.load({
  id: '@local/chat-audio',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const AUDIO_EXT = /\.(mp3|wav|m4a|ogg|oga|opus|flac|aac)$/i
    const DEFAULT_DIR = '训练记录/语音/audio'
    const MEDIA_CACHE = new Map()
    const MEDIA_CACHE_MS = 10 * 60 * 1000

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

    function VoiceFence(props) {
      const path = React.useMemo(() => resolveAudioPath(props.code), [props.code])
      const sessionId = props.sessionId
      const title = React.useMemo(() => {
        const meta = typeof props.meta === 'string' ? props.meta.trim() : ''
        return meta !== '' ? meta : '本轮语音'
      }, [props.meta])

      const [status, setStatus] = React.useState('loading')
      const [src, setSrc] = React.useState('')
      const [name, setName] = React.useState('')
      const [error, setError] = React.useState('')
      const [playing, setPlaying] = React.useState(false)
      const [current, setCurrent] = React.useState(0)
      const [duration, setDuration] = React.useState(0)
      const [retry, setRetry] = React.useState(0)

      const audioRef = React.useRef(null)
      const pendingRef = React.useRef(false)

      // Resolve the media URL in the background; never block the control itself.
      React.useEffect(() => {
        if (!path || !sessionId || !AUDIO_EXT.test(path)) {
          setStatus('error')
          setError('路径不是音频')
          return undefined
        }
        const key = cacheKeyOf(sessionId, path)
        const cached = MEDIA_CACHE.get(key)
        if (cached && Date.now() - cached.at < MEDIA_CACHE_MS) {
          setSrc(cached.src)
          setName(cached.name)
          setStatus('ready')
          return undefined
        }
        let cancelled = false
        const controller = new AbortController()
        setStatus('loading')
        setError('')
        botCall('workspace-read', { sessionId, path }, controller.signal)
          .then((value) => {
            if (cancelled) return
            if (!value || value.kind !== 'audio' || typeof value.mediaUrl !== 'string' || value.mediaUrl === '') {
              throw new Error('这个文件不是可播放的音频')
            }
            const next = { src: value.mediaUrl, name: value.name || fileLabel(path) }
            MEDIA_CACHE.set(key, { ...next, at: Date.now() })
            setSrc(next.src)
            setName(next.name)
            setStatus('ready')
          })
          .catch((err) => {
            if (cancelled) return
            setStatus('error')
            setError(String((err && err.message) || err))
          })
        return () => {
          cancelled = true
          controller.abort()
        }
      }, [path, sessionId, retry])

      // Build the audio element as soon as the URL is known; a click before that
      // sets pendingRef and starts playback here.
      React.useEffect(() => {
        if (status !== 'ready' || !src) return undefined
        const el = new Audio(src)
        el.preload = 'auto'
        audioRef.current = el
        const onTime = () => setCurrent(el.currentTime)
        const onMeta = () => setDuration(el.duration)
        const onPlay = () => setPlaying(true)
        const onPause = () => setPlaying(false)
        const onEnded = () => {
          setPlaying(false)
          setCurrent(0)
        }
        el.addEventListener('timeupdate', onTime)
        el.addEventListener('loadedmetadata', onMeta)
        el.addEventListener('durationchange', onMeta)
        el.addEventListener('play', onPlay)
        el.addEventListener('pause', onPause)
        el.addEventListener('ended', onEnded)
        if (pendingRef.current) {
          pendingRef.current = false
          Promise.resolve().then(() => el.play().catch(() => {}))
        }
        return () => {
          el.pause()
          el.removeEventListener('timeupdate', onTime)
          el.removeEventListener('loadedmetadata', onMeta)
          el.removeEventListener('durationchange', onMeta)
          el.removeEventListener('play', onPlay)
          el.removeEventListener('pause', onPause)
          el.removeEventListener('ended', onEnded)
          el.src = ''
          audioRef.current = null
        }
      }, [status, src])

      if (path === '') return props.children
      if (!AUDIO_EXT.test(path)) return props.children
      if (props.streaming && status === 'error') return props.children

      const ready = status === 'ready' && src !== ''
      const toggle = () => {
        if (status === 'error') {
          setRetry((n) => n + 1)
          return
        }
        if (!ready) {
          pendingRef.current = true
          setPlaying(true)
          return
        }
        const el = audioRef.current
        if (!el) return
        if (el.paused) {
          el.play().catch(() => setPlaying(false))
        } else {
          el.pause()
        }
      }

      const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0
      const hasError = status === 'error'

      return h('div', {
        className: 'dsb-voice-fence',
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
          }, hasError ? '加载失败' : (name || '')),
        ]),
        h('div', {
          key: 'body',
          style: { display: 'flex', alignItems: 'center', gap: '8px' },
        }, [
          h('button', {
            key: 'toggle',
            type: 'button',
            onClick: toggle,
            'aria-label': hasError ? '重试' : (playing ? '暂停' : '播放'),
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
          }, hasError ? '↻' : (playing ? '❚❚' : '▶')),
          h('div', {
            key: 'track',
            style: {
              position: 'relative',
              flex: '1 1 auto',
              height: '6px',
              borderRadius: '3px',
              background: 'var(--bt-line, rgba(127,127,127,.28))',
              overflow: 'hidden',
            },
          }, h('div', {
            style: {
              position: 'absolute',
              inset: '0 auto 0 0',
              width: `${progress}%`,
              background: 'var(--bt-accent, #4c7dff)',
            },
          })),
          h('span', {
            key: 'time',
            style: { fontSize: '11px', color: 'var(--bt-ink-3, #7f8aa3)', whiteSpace: 'nowrap' },
          }, hasError ? '点击重试' : `${fmt(current)} / ${fmt(duration)}`),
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
    }
  },
})
