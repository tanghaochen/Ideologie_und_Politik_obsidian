// Inline voice player for completed chat turns.
//
// The player is rendered in the Chat turn-tail slot, after the closing reply.
// It reads the files this turn declared through `present`, keeps the audio ones,
// loads their bytes through the Session's authorized file Remote, and plays them
// from a Blob URL. Nothing leaves the app and no desktop player is involved.
window.__ModuleLoader__.load({
  id: '@local/chat-audio',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const AUDIO_PATH = /\.(mp3|wav|m4a|ogg|oga|opus|flac|aac)$/i
    const MIME = {
      mp3: 'audio/mpeg',
      wav: 'audio/wav',
      m4a: 'audio/mp4',
      ogg: 'audio/ogg',
      oga: 'audio/ogg',
      opus: 'audio/ogg',
      flac: 'audio/flac',
      aac: 'audio/aac',
    }

    function extensionOf(path) {
      const match = /\.([a-z0-9]+)$/i.exec(String(path || ''))
      return match ? match[1].toLowerCase() : ''
    }

    function basenameOf(path) {
      const match = /[\\/]([^\\/]+)$/.exec(String(path || ''))
      return match ? match[1] : String(path || '')
    }

    function audioFilesOf(turn) {
      let presented = []
      try {
        const data = turn && turn.data && typeof turn.data.get === 'function'
          ? turn.data.get('deliverables')
          : undefined
        presented = data && Array.isArray(data.presented) ? data.presented : []
      } catch (error) {
        presented = []
      }
      const seen = new Set()
      const files = []
      for (const file of presented) {
        if (!file || typeof file.path !== 'string' || !AUDIO_PATH.test(file.path)) continue
        if (seen.has(file.path)) continue
        seen.add(file.path)
        files.push(file)
      }
      return files
    }

    function Clip({ file, sessionId, readBytes }) {
      const [state, setState] = React.useState({ status: 'loading', url: null, error: '' })

      React.useEffect(() => {
        let url = null
        const controller = new AbortController()
        setState({ status: 'loading', url: null, error: '' })
        Promise.resolve()
          .then(() => readBytes(sessionId, file.path, {}, controller.signal))
          .then((result) => {
            if (controller.signal.aborted) return
            const payload = result && result.data !== undefined ? result.data : result
            const bytes = payload instanceof Uint8Array ? payload : new Uint8Array(payload)
            const type = MIME[extensionOf(file.path)] || 'audio/mpeg'
            url = URL.createObjectURL(new Blob([bytes], { type }))
            setState({ status: 'ready', url, error: '' })
          })
          .catch((error) => {
            if (controller.signal.aborted) return
            setState({ status: 'error', url: null, error: String((error && error.message) || error) })
          })
        return () => {
          controller.abort()
          if (url !== null) URL.revokeObjectURL(url)
        }
      }, [file.path, sessionId])

      const title = typeof file.description === 'string' && file.description.trim() !== ''
        ? file.description.trim()
        : '本轮语音'

      return h('div', {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          padding: '9px 11px',
          border: '1px solid rgba(127,127,127,.28)',
          borderRadius: '10px',
          background: 'rgba(127,127,127,.08)',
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
              opacity: 0.78,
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
              opacity: 0.48,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            },
          }, basenameOf(file.path)),
        ]),
        state.status === 'ready'
          ? h('audio', {
            key: 'audio',
            src: state.url,
            controls: true,
            preload: 'metadata',
            style: { display: 'block', width: '100%', height: '34px' },
          })
          : h('div', {
            key: 'status',
            role: state.status === 'error' ? 'alert' : undefined,
            style: { fontSize: '12px', opacity: 0.6 },
          }, state.status === 'error' ? `语音加载失败：${state.error}` : '语音加载中…'),
      ])
    }

    function AudioTail(props) {
      const files = audioFilesOf(props.turn)
      if (files.length === 0) return null
      return h('div', {
        style: { display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' },
      }, files.map((file, index) => h(Clip, {
        key: file.path || index,
        file,
        sessionId: props.sessionId,
        readBytes: props.readBytes,
      })))
    }

    return {
      inject: ['slots', 'remote', 'remote.workspaceFiles'],
      apply(ctx) {
        const readBytes = (sessionId, path, options, signal) =>
          ctx.remote.workspaceFiles.readBytes(sessionId, path, options, signal)
        const Bound = (props) => h(AudioTail, Object.assign({}, props, { readBytes }))
        ctx.effect(() => ctx.slots.inject('conversation.chat.turnTail', () => ctx.slots.register({
          name: 'conversation.chat.turnTail',
          id: 'chat-audio',
          order: 20,
        }, Bound)))
      },
    }
  },
})
