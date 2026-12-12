// Click-to-play voice card for DS Bot chat - v4 (seek + pause + replay).
//
// Fence: ```devoice <title>\n<audio id>\n```
// Playback happens in the local player (127.0.0.1:8792), never in the browser.
//
// Every call tries, in order: same-origin host route -> direct fetch -> 1x1
// image beacon. The beacon only proves the player received the request (no JSON),
// so the card then keeps its own clock until a JSON reply is available again.
window.__ModuleLoader__.load({
  id: '@local/devoice-click',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const PLAYER = 'http://127.0.0.1:8792'
    const ROUTE = '/api/devoice-click/play'
    const AUDIO_EXT = /\.(mp3|wav|m4a|ogg|oga|opus|flac|aac)$/i
    const POLL_MS = 200

    function audioIdOf(code) {
      let raw = String(code || '').trim()
      if (raw === '') return ''
      raw = raw.split(/\r?\n/).map((line) => line.trim()).find(Boolean) || ''
      raw = raw.replace(/^`+/, '').replace(/`+$/, '').trim()
      raw = raw.replace(/^(?:file|path|audio|id)\s*[:：]\s*/i, '').trim()
      const base = raw.replace(/\\/g, '/').split('/').pop() || raw
      return base.replace(AUDIO_EXT, '').trim()
    }

    function fmtSec(value) {
      const s = Math.max(0, Math.floor(Number(value) || 0))
      const m = Math.floor(s / 60)
      const r = s % 60
      return m + ':' + (r < 10 ? '0' + r : String(r))
    }

    function beacon(url) {
      return new Promise((resolve) => {
        const image = new Image()
        let settled = false
        const done = (ok) => {
          if (settled) return
          settled = true
          image.onload = null
          image.onerror = null
          resolve(ok)
        }
        image.onload = () => done(true)
        image.onerror = () => done(false)
        image.src = `${url}${url.includes('?') ? '&' : '?'}_=${Date.now()}`
        setTimeout(() => done(false), 2500)
      })
    }

    // Returns { json, sent }: json is the player snapshot when we could read it,
    // sent is true when at least one transport reached the player.
    async function call(action, id, extra, opts) {
      const tail = `&id=${encodeURIComponent(id || '')}${extra || ''}`
      try {
        const res = await fetch(`${ROUTE}?action=${action}${tail}&_=${Date.now()}`, { cache: 'no-store' })
        if (res.ok) {
          const json = await res.json().catch(() => null)
          if (json && json.ok !== false) return { json, sent: true }
          if (json && json.error) return { json, sent: true }
        }
      } catch (_) { /* route not installed yet */ }
      try {
        const res = await fetch(`${PLAYER}/${action}?id=${encodeURIComponent(id || '')}${extra || ''}&_=${Date.now()}`, {
          cache: 'no-store',
        })
        if (res.ok) {
          const json = await res.json().catch(() => null)
          if (json) return { json, sent: true }
        }
      } catch (_) { /* CSP blocks reading; try the image transport */ }
      if (opts && opts.beacon === false) return { json: null, sent: false }
      const sent = await beacon(`${PLAYER}/${action}?id=${encodeURIComponent(id || '')}${extra || ''}`)
      return { json: null, sent }
    }

    function VoiceFence(props) {
      const id = React.useMemo(() => audioIdOf(props.code), [props.code])
      const title = React.useMemo(() => {
        const meta = typeof props.meta === 'string' ? props.meta.trim() : ''
        return meta !== '' ? meta : '本轮语音'
      }, [props.meta])

      const [state, setState] = React.useState('idle') // idle|playing|paused|done|missing|offline
      const [pos, setPos] = React.useState(0)
      const [dur, setDur] = React.useState(0)
      const [ms, setMs] = React.useState(null)
      const [engine, setEngine] = React.useState('')
      const [drag, setDrag] = React.useState(null)

      const aliveRef = React.useRef(true)
      const timerRef = React.useRef(0)
      const busyRef = React.useRef(false)
      const clockRef = React.useRef({ at: 0, pos: 0 }) // local clock anchor
      const stateRef = React.useRef('idle')

      React.useEffect(() => {
        stateRef.current = state
      }, [state])

      const stopPoll = React.useCallback(() => {
        if (timerRef.current) clearTimeout(timerRef.current)
        timerRef.current = 0
      }, [])

      const localPos = React.useCallback(() => {
        const anchor = clockRef.current
        if (!anchor.at) return anchor.pos
        return anchor.pos + (Date.now() - anchor.at) / 1000
      }, [])

      const tick = React.useCallback(async () => {
        if (!aliveRef.current || id === '') return
        const res = await call('status', id, '', { beacon: false })
        if (!aliveRef.current) return
        if (res.json) {
          const snap = res.json
          if (snap.found === false) {
            stopPoll()
            setState('missing')
            return
          }
          if (typeof snap.position === 'number') {
            clockRef.current = { at: Date.now(), pos: snap.position }
            setPos(snap.position)
          }
          if (typeof snap.duration === 'number' && snap.duration > 0) setDur(snap.duration)
          if (snap.engine) setEngine(snap.engine)
          if (snap.playing) {
            setState('playing')
            timerRef.current = setTimeout(tick, POLL_MS)
          } else if (snap.paused) {
            setState('paused')
            stopPoll()
          } else if (snap.finished) {
            setState('done')
            stopPoll()
          } else if ((snap.position || 0) > 0.05) {
            setState('paused')
            stopPoll()
          } else {
            setState((prev) => (prev === 'playing' ? 'done' : 'idle'))
            stopPoll()
          }
          return
        }
        // no JSON from the player: fall back to the local clock (beacon-only mode)
        if (stateRef.current !== 'playing') {
          stopPoll()
          return
        }
        const now = localPos()
        setPos(now)
        if (dur > 0 && now >= dur - 0.05) {
          setState('done')
          stopPoll()
          return
        }
        timerRef.current = setTimeout(tick, POLL_MS)
      }, [id, dur, localPos, stopPoll])

      React.useEffect(() => {
        aliveRef.current = true
        if (id === '') return undefined
        call('warm', id).catch(() => {})
        return () => {
          aliveRef.current = false
          stopPoll()
        }
      }, [id, stopPoll])

      const applyStart = (res, spent) => {
        const snap = res.json
        setMs(spent)
        if (snap && snap.engine) setEngine(snap.engine)
        if (snap && typeof snap.duration === 'number' && snap.duration > 0) setDur(snap.duration)
        clockRef.current = { at: Date.now(), pos: 0 }
        setPos(0)
      }

      const startPlay = React.useCallback(async () => {
        const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now()
        const res = await call('play', id, '&engine=fast')
        const spent = Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0)
        if (res.json || res.sent) {
          applyStart(res, spent)
          setState('playing')
          stopPoll()
          timerRef.current = setTimeout(tick, POLL_MS)
          return true
        }
        setState('offline')
        return false
      }, [id, tick, stopPoll])

      const onPrimary = React.useCallback(async () => {
        if (id === '' || busyRef.current) return
        busyRef.current = true
        try {
          if (state === 'playing') {
            const at = localPos()
            const res = await call('pause', id)
            clockRef.current = { at: Date.now(), pos: at }
            setPos(at)
            stopPoll()
            if (res.json || res.sent) setState('paused')
            return
          }
          if (state === 'paused') {
            const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now()
            const res = await call('resume', id)
            const spent = Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0)
            if (res.json || res.sent) {
              setMs(spent)
              if (res.json && res.json.engine) setEngine(res.json.engine)
              clockRef.current = { at: Date.now(), pos: localPos() }
              setState('playing')
              stopPoll()
              timerRef.current = setTimeout(tick, POLL_MS)
            } else {
              await startPlay()
            }
            return
          }
          await startPlay()
        } finally {
          busyRef.current = false
        }
      }, [id, state, call, localPos, startPlay, tick, stopPoll])

      const onReplay = React.useCallback(async () => {
        if (id === '' || busyRef.current) return
        busyRef.current = true
        try {
          await startPlay()
        } finally {
          busyRef.current = false
        }
      }, [id, startPlay])

      const seekTo = React.useCallback(
        async (seconds) => {
          if (id === '') return
          const total = dur || seconds
          const target = Math.max(0, Math.min(seconds, total))
          const wasPlaying = stateRef.current === 'playing'
          clockRef.current = { at: Date.now(), pos: target }
          setPos(target)
          const res = await call('seek', id, `&pos=${target.toFixed(2)}`)
          const snap = res.json
          if (snap) {
            if (typeof snap.position === 'number') {
              clockRef.current = { at: Date.now(), pos: snap.position }
              setPos(snap.position)
            }
            if (typeof snap.duration === 'number' && snap.duration > 0) setDur(snap.duration)
            if (snap.engine) setEngine(snap.engine)
          }
          if (snap && snap.playing) {
            setState('playing')
            stopPoll()
            timerRef.current = setTimeout(tick, POLL_MS)
          } else if (snap) {
            setState(snap.position > 0.05 ? 'paused' : 'idle')
            stopPoll()
          } else if (wasPlaying) {
            setState('playing')
            stopPoll()
            timerRef.current = setTimeout(tick, POLL_MS)
          } else {
            setState('paused')
            stopPoll()
          }
        },
        [id, dur, call, tick, stopPoll],
      )

      const ratioFromEvent = (event, node) => {
        if (!node || !dur) return 0
        const rect = node.getBoundingClientRect()
        const x = Math.min(Math.max((event.clientX || 0) - rect.left, 0), rect.width)
        return Math.min(Math.max(x / Math.max(rect.width, 1), 0), 1)
      }

      const onTrackDown = (event) => {
        if (!dur || id === '') return
        event.preventDefault()
        const node = event.currentTarget
        setDrag(ratioFromEvent(event, node) * dur)
        const move = (ev) => setDrag(ratioFromEvent(ev, node) * dur)
        const up = (ev) => {
          node.removeEventListener('pointermove', move)
          node.removeEventListener('pointerup', up)
          node.removeEventListener('pointercancel', up)
          const seconds = ratioFromEvent(ev, node) * (dur || 0)
          setDrag(null)
          seekTo(seconds)
        }
        try {
          if (event.pointerId != null && node.setPointerCapture) node.setPointerCapture(event.pointerId)
        } catch (_) { /* not critical */ }
        node.addEventListener('pointermove', move)
        node.addEventListener('pointerup', up)
        node.addEventListener('pointercancel', up)
      }

      if (id === '') return props.children

      const shownPos = drag !== null ? drag : pos
      const progress = dur > 0 ? Math.min(100, Math.max(0, (shownPos / dur) * 100)) : 0
      const playing = state === 'playing'
      const accent =
        state === 'missing' || state === 'offline' ? 'var(--bt-warn, #d97706)' : 'var(--bt-accent, #3b82f6)'
      const glyph = playing ? '❚❚' : '▶'
      const label =
        state === 'playing'
          ? '播放中 ' + fmtSec(shownPos) + (dur ? ' / ' + fmtSec(dur) : '')
          : state === 'paused'
            ? (dur ? '已暂停 ' + fmtSec(shownPos) + ' / ' + fmtSec(dur) : '已暂停，点 ▶ 继续')
            : state === 'done'
              ? '播完了，点 ↻ 重播'
              : state === 'missing'
                ? '没找到这段音频'
                : state === 'offline'
                  ? '播放服务没连上（127.0.0.1:8792）'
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
          onClick: onPrimary,
          'aria-label': playing ? `暂停 ${title}` : `播放 ${title}`,
          title: playing ? '暂停' : state === 'paused' ? '继续' : '播放',
          style: {
            flex: 'none',
            width: '38px',
            height: '38px',
            padding: '0',
            border: '0',
            borderRadius: '50%',
            cursor: 'pointer',
            background: accent,
            color: 'var(--bt-accent-ink, #fff)',
            fontSize: '13px',
            lineHeight: '38px',
          },
        }, glyph),
        h('button', {
          key: 'replay',
          type: 'button',
          onClick: onReplay,
          'aria-label': `重播 ${title}`,
          title: '重播',
          style: {
            flex: 'none',
            width: '30px',
            height: '30px',
            padding: '0',
            border: '1px solid var(--bt-line, rgba(127,127,127,.35))',
            borderRadius: '50%',
            cursor: 'pointer',
            background: 'transparent',
            color: 'var(--bt-ink-2, #8b94a7)',
            fontSize: '15px',
            lineHeight: '28px',
          },
        }, '↻'),
        h('div', {
          key: 'body',
          style: { flex: '1 1 auto', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' },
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
            key: 'track',
            onPointerDown: onTrackDown,
            title: dur ? '点击或拖动定位' : '',
            style: {
              position: 'relative',
              height: '5px',
              margin: '2px 0',
              borderRadius: '3px',
              background: 'var(--bt-line, rgba(127,127,127,.22))',
              cursor: dur ? (drag !== null ? 'grabbing' : 'pointer') : 'default',
              touchAction: 'none',
            },
          }, [
            h('span', {
              key: 'fill',
              style: {
                position: 'absolute',
                inset: '0 auto 0 0',
                width: progress + '%',
                borderRadius: '3px',
                background: accent,
                transition: drag !== null ? 'none' : 'width .18s linear',
              },
            }),
            h('span', {
              key: 'knob',
              style: {
                position: 'absolute',
                top: '50%',
                left: progress + '%',
                width: '9px',
                height: '9px',
                marginLeft: '-4.5px',
                marginTop: '-4.5px',
                borderRadius: '50%',
                background: accent,
                boxShadow: '0 0 0 2px var(--bt-card, rgba(20,20,24,.9))',
                opacity: dur ? 1 : 0,
                transition: drag !== null ? 'none' : 'left .18s linear',
              },
            }),
          ]),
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
          }, label),
        ]),
        h('span', {
          key: 'meta',
          style: {
            flex: 'none',
            maxWidth: '30%',
            fontSize: '11px',
            color: 'var(--bt-ink-3, #7f8aa3)',
            fontVariantNumeric: 'tabular-nums',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          },
        }, ms === null ? '' : ms + 'ms' + (engine ? ' · ' + engine : '')),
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
