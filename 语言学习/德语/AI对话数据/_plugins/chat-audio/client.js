// Inline voice player for DS Bot chat messages.
//
// The assistant writes a fenced block whose language is `devoice` and whose body
// is the audio path (or a bare audio id). This module registers a fence layer for
// that language and replaces the code block with a native audio control.
//
// The source is the plugin's own same-origin route `/api/chat-audio/media`, which
// resolves the path against the registered workspace roots and streams the file
// from disk with Range support. That avoids the chat page's missing media
// permission for file:// and cross-origin URLs, and it avoids the authenticated
// `workspace-read` RPC/token round trip. The native element starts loading as soon
// as the player mounts.
window.__ModuleLoader__.load({
  id: '@local/chat-audio',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    function audioPathOf(code) {
      let raw = String(code || '').trim()
      if (raw === '') return ''
      raw = raw.split(/\r?\n/).map(line => line.trim()).find(Boolean) || ''
      raw = raw.replace(/^`+/, '').replace(/`+$/, '').trim()
      raw = raw.replace(/^(?:file|path|audio|id)\s*[:：]\s*/i, '').trim()
      return raw
    }

    function VoiceFence(props) {
      const raw = React.useMemo(() => audioPathOf(props.code), [props.code])
      const sessionId = typeof props.sessionId === 'string' ? props.sessionId : ''
      const title = React.useMemo(() => {
        const meta = typeof props.meta === 'string' ? props.meta.trim() : ''
        return meta !== '' ? meta : '本轮语音'
      }, [props.meta])
      const [failed, setFailed] = React.useState(false)

      if (raw === '') return props.children

      const src = `api/chat-audio/media?path=${encodeURIComponent(raw)}`
        + (sessionId !== '' ? `&session=${encodeURIComponent(sessionId)}` : '')

      if (props.streaming) {
        return h('div', {
          className: 'dsb-voice-fence dsb-voice-fence-pending',
          'aria-busy': true,
          style: {
            margin: '8px 0',
            padding: '9px 11px',
            border: '1px solid var(--bt-line, rgba(127,127,127,.28))',
            borderRadius: '10px',
            background: 'var(--bt-card, rgba(127,127,127,.08))',
            fontSize: '12px',
            lineHeight: '18px',
            color: 'var(--bt-ink-3, #7f8aa3)',
          },
        }, '语音准备中…')
      }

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
          h('span', { key: 'icon', 'aria-hidden': true, style: { fontSize: '14px', lineHeight: '18px' } }, '🔊'),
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
        ]),
        h('audio', {
          key: 'audio',
          src,
          controls: true,
          preload: 'auto',
          style: { display: 'block', width: '100%', height: '34px' },
          onLoadedMetadata: () => setFailed(false),
          onError: () => setFailed(true),
        }),
        failed
          ? h('div', {
            key: 'error',
            role: 'alert',
            style: { fontSize: '11px', lineHeight: '16px', color: 'var(--bt-danger, #e05a5a)' },
          }, `音频没找到或读不出来：${raw}`)
          : null,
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
