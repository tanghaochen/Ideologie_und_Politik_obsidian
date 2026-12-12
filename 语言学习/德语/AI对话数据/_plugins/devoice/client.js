// Click-to-play voice card for DS Bot chat messages.
//
// The assistant writes a fenced block whose language is `devoice` and whose body
// is the audio id (or a path whose basename is the id). This module registers a
// fence layer for that language and replaces the code block with a button.
//
// The click sends one GET to the local voice service:
//   http://127.0.0.1:8792/playimg?id=<id>
// The request travels as a 1x1 image, which the chat page's CSP allows
// (`img-src http://127.0.0.1:*`); the service starts ffplay immediately. No
// token, RPC, browser tab, sidebar, audio stream or host bridge is involved.
window.__ModuleLoader__.load({
  id: '@local/devoice',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const PLAYER = 'http://127.0.0.1:8792'
    const AUDIO_EXT = /\.(mp3|wav|m4a|ogg|oga|opus|flac|aac)$/i

    function audioIdOf(code) {
      let raw = String(code || '').trim()
      if (raw === '') return ''
      raw = raw.split(/\r?\n/).map(line => line.trim()).find(Boolean) || ''
      raw = raw.replace(/^`+/, '').replace(/`+$/, '').trim()
      raw = raw.replace(/^(?:file|path|audio|id)\s*[:：]\s*/i, '').trim()
      const base = raw.replace(/\\/g, '/').split('/').pop() || raw
      return base.replace(AUDIO_EXT, '').trim()
    }

    function loadImage(url, timeoutMs) {
      return new Promise((resolve) => {
        const image = new Image()
        let settled = false
        const done = (value) => {
          if (settled) return
          settled = true
          image.onload = null
          image.onerror = null
          resolve(value)
        }
        image.onload = () => done(true)
        image.onerror = () => done(false)
        image.src = `${url}${url.includes('?') ? '&' : '?'}_=${Date.now()}`
        setTimeout(() => done(false), timeoutMs)
      })
    }

    function VoiceFence(props) {
      const id = React.useMemo(() => audioIdOf(props.code), [props.code])
      const title = React.useMemo(() => {
        const meta = typeof props.meta === 'string' ? props.meta.trim() : ''
        return meta !== '' ? meta : '本轮语音'
      }, [props.meta])
      const [online, setOnline] = React.useState(null)
      const [status, setStatus] = React.useState('idle')

      React.useEffect(() => {
        let alive = true
        loadImage(`${PLAYER}/online.png`, 2500).then((ok) => { if (alive) setOnline(ok) })
        return () => { alive = false }
      }, [])

      const play = React.useCallback(() => {
        if (id === '' || props.streaming || status === 'sending') return
        setStatus('sending')
        loadImage(`${PLAYER}/playimg?id=${encodeURIComponent(id)}`, 2500).then((ok) => {
          setStatus(ok ? 'sent' : (online === false ? 'offline' : 'missing'))
        })
      }, [id, online, props.streaming, status])

      if (id === '') return props.children

      const disabled = props.streaming || status === 'sending'
      const statusText = props.streaming
        ? '回复完成后可播放'
        : status === 'sending'
          ? '正在发送播放命令…'
          : status === 'sent'
            ? '已播放 ▶'
            : status === 'missing'
              ? '播放器在线，但找不到这段音频'
              : status === 'offline'
                ? '播放器没连上（127.0.0.1:8792）'
                : online === false
                  ? '播放器未连接，点击会失败'
                  : online === true
                    ? '播放器在线 · 点击播放'
                    : '点击播放'

      return h('div', {
        className: 'dsb-voice-fence',
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          margin: '8px 0',
          padding: '9px 11px',
          border: '1px solid var(--bt-line, rgba(127,127,127,.28))',
          borderRadius: '10px',
          background: 'var(--bt-card, rgba(127,127,127,.08))',
        },
      }, [
        h('button', {
          key: 'play',
          type: 'button',
          onClick: play,
          disabled,
          'aria-label': props.streaming ? '回复完成后播放语音' : `播放 ${title}`,
          style: {
            flex: 'none',
            width: '38px',
            height: '38px',
            padding: '0',
            border: '0',
            borderRadius: '50%',
            cursor: disabled ? 'default' : 'pointer',
            background: disabled ? 'var(--bt-line, rgba(127,127,127,.35))' : 'var(--bt-accent, #3b82f6)',
            color: disabled ? 'var(--bt-ink-2, #8b94a7)' : 'var(--bt-accent-ink, #fff)',
            fontSize: '15px',
            lineHeight: '38px',
            opacity: disabled ? 0.65 : 1,
          },
        }, status === 'sending' ? '…' : '▶'),
        h('div', {
          key: 'body',
          style: { flex: '1 1 auto', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '3px' },
        }, [
          h('div', {
            key: 'title',
            style: {
              fontSize: '12px',
              lineHeight: '17px',
              color: 'var(--bt-ink, #e8e8e8)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            },
          }, title),
          h('div', {
            key: 'status',
            style: {
              fontSize: '11px',
              lineHeight: '15px',
              color: 'var(--bt-ink-3, #7f8aa3)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            },
          }, statusText),
        ]),
        h('span', {
          key: 'id',
          style: {
            flex: 'none',
            maxWidth: '34%',
            fontSize: '11px',
            color: 'var(--bt-ink-3, #7f8aa3)',
            fontVariantNumeric: 'tabular-nums',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          },
        }, id),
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
