// Four phases: slot, player, media route, and persisted workspace fallback.
//   node _selftest.cjs
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')
const os = require('node:os')
const { pathToFileURL } = require('node:url')

async function main() {
  const client = phaseClient()
  await phaseEngine(client)
  // index.js finds _debug.on beside itself. Keep the host tests isolated from
  // the running app's marker and log without modifying either file.
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'chat-audio-host-'))
  try {
    const hostFile = path.join(fixture, 'index.mjs')
    fs.copyFileSync(path.join(__dirname, 'index.js'), hostFile)
    const host = await import(pathToFileURL(hostFile).href)
    await phaseHost(host)
    await phaseStore(host)
    assert.equal(fs.existsSync(path.join(fixture, '_debug.log')), false)
  } finally {
    fs.rmSync(fixture, { recursive: true, force: true })
  }
  console.log('OK all')
}

function phaseClient() {
  let captured = null
  global.window = {
    __ModuleLoader__: {
      load(mod) { captured = mod },
    },
  }

  let useSlot
  const fakeReact = {
    createElement(type, props, ...children) { return { type, props, children } },
    useState(initial) {
      const slot = useSlot()
      if (!('state' in slot)) slot.state = typeof initial === 'function' ? initial() : initial
      return [slot.state, value => { slot.state = value }]
    },
    useEffect(effect, deps) {
      const slot = useSlot()
      if (!changed(slot, deps)) return
      slot.next = () => {
        slot.cleanup?.()
        slot.cleanup = effect()
      }
    },
    useMemo(fn, deps) {
      const slot = useSlot()
      if (changed(slot, deps)) slot.memo = fn()
      return slot.memo
    },
  }
  function changed(slot, deps) {
    const dirty = !slot.deps || deps.some((dep, i) => !Object.is(dep, slot.deps[i]))
    slot.deps = deps
    return dirty
  }
  function mount(props) {
    const slots = []
    return {
      render(next = {}) {
        props = { ...props, ...next }
        let cursor = 0
        useSlot = () => (slots[cursor++] ||= {}) // Allocate each hook once per component.
        const bound = registered.component(props)
        const tree = bound.type(bound.props)
        for (const slot of slots) {
          slot.next?.()
          slot.next = null
        }
        return tree
      },
      unmount() { for (const slot of slots) slot.cleanup?.() },
    }
  }

  const file = path.join(__dirname, 'client.js')
  delete require.cache[require.resolve(file)]
  require(file)
  if (!captured) throw new Error('module loader was not called')
  if (captured.id !== '@local/chat-audio') throw new Error('unexpected module id: ' + captured.id)

  const requireClient = (name) => {
    if (name === 'react') return fakeReact
    throw new Error('unexpected require: ' + name)
  }
  assert.equal(typeof captured.factory(requireClient).apply, 'function')
  assert.equal(window.__chatAudioTrace, undefined, 'diagnostics must be off by default')
  window.sessionStorage = { getItem: key => key === 'chat-audio:trace' ? '1' : null }
  const mod = captured.factory(requireClient)
  if (!mod || typeof mod.apply !== 'function') throw new Error('factory did not return apply')
  if (!Array.isArray(mod.inject)) throw new Error('factory did not return inject')

  let registered = null
  const ctx = {
    remote: { workspaceFiles: { readBytes: async () => ({ data: new Uint8Array([1, 2, 3]) }) } },
    slots: {
      inject(name, callback) {
        if (name !== 'conversation.chat.markdown.fence') throw new Error('unexpected inject slot: ' + name)
        return callback()
      },
      register(spec, component) {
        registered = { spec, component }
        return () => {}
      },
    },
    effect(fn) { return fn() },
  }

  mod.apply(ctx)
  if (!registered) throw new Error('no slot registration')
  if (registered.spec.name !== 'conversation.chat.markdown.fence') throw new Error('wrong slot: ' + registered.spec.name)
  if (registered.spec.key !== 'devoice') throw new Error('wrong key: ' + registered.spec.key)
  if (typeof registered.component !== 'function') throw new Error('component is not a function')
  // The fence renders without throwing on a real-looking payload.
  const streaming = mount({ code: '训练记录/语音/audio/slot.mp3', meta: '测试', sessionId: 's1', streaming: true })
  assert.equal(streaming.render().props.className, 'dsb-voice-fence')
  streaming.render()
  streaming.unmount()
  assert.deepEqual(window.__chatAudioTrace.read().map(row => [row.event, row.streaming]), [['commit', true]])
  console.log('OK client slot=' + registered.spec.name + ' key=' + registered.spec.key)
  return { api: mod.__internals, mount, trace: window.__chatAudioTrace }
}

// Phase 2: drive the single player and real component callbacks without sound.
async function phaseEngine({ api, mount, trace }) {
  const { engine, makeTrack, requestPrefetch, toggle } = api
  const track = name => makeTrack(`训练记录/语音/audio/${name}.mp3`, 'private-session')
  const tick = () => new Promise(resolve => setTimeout(resolve, 0))
  const deferred = () => {
    let resolve, reject
    const promise = new Promise((yes, no) => { resolve = yes; reject = no })
    return { promise, resolve, reject }
  }
  const instances = []
  class FakeAudio {
    src = ''
    currentSrc = ''
    paused = true
    readyState = 0
    currentTime = 0
    duration = NaN
    ended = false
    error = null
    loads = 0
    plays = []
    listeners = new Map()

    constructor() { instances.push(this) }
    addEventListener(type, fn) { this.listeners.set(type, fn) }
    emit(type) { this.listeners.get(type)?.() }
    removeAttribute(attr) { assert.equal(attr, 'src'); this.src = '' }
    load() {
      this.loads++
      this.currentSrc = this.src
      this.readyState = 0
      this.currentTime = 0
      this.ended = false
      this.error = null
      this.paused = true
      this.emit('durationchange')
    }
    canplay() {
      this.readyState = 3
      this.emit('canplay')
    }
    play() {
      this.paused = false
      this.ended = false
      this.emit('play')
      const pending = deferred()
      this.plays.push({ src: this.src, ...pending })
      return pending.promise
    }
    pause() {
      this.paused = true
      queueMicrotask(() => this.emit('pause'))
    }
    fail() {
      this.error = { code: 4 }
      this.emit('error')
    }
    finish() {
      this.canplay()
      this.emit('playing')
      this.plays.at(-1).resolve()
    }
  }

  const audioFetches = []
  const rpcFetches = []
  const reads = new Map()
  const revoked = []
  const pending = new Map()
  let blobId = 0
  const media = (size = 300) => ({
    status: 200, headers: new Headers({ 'content-length': String(size) }), blob: async () => ({ size }),
  })
  const rpcMedia = (name = 'private-token') => ({
    ok: true, json: async () => ({ ok: true, value: { kind: 'audio', mediaUrl: `http://127.0.0.1/rpc-audio?token=${name}` } }),
  })
  const events = event => trace.read().filter(row => row.event === event)
  const button = tree => tree.children[0][1].children[0][0].props
  const originals = { fetch: global.fetch, createObjectURL: URL.createObjectURL, revokeObjectURL: URL.revokeObjectURL }
  global.Audio = FakeAudio
  global.document = {}
  URL.createObjectURL = () => `blob:selftest-${++blobId}`
  URL.revokeObjectURL = url => revoked.push(url)
  global.fetch = async (url, init) => {
    if (url === 'api/bot') {
      const { endpoint, payload } = JSON.parse(init.body)
      assert.equal(endpoint, 'workspace-read')
      rpcFetches.push(payload.path)
      return reads.get(payload.path) || rpcMedia()
    }
    assert.ok(url.startsWith('api/chat-audio/media?path='))
    audioFetches.push({ url, signal: init.signal })
    return pending.get(url) || media()
  }
  trace.clear()
  try {
    // A streaming or invalid fence does not automatically fetch. With two
    // fences committed together only the last one survives to the next task.
    const a = mount({ code: 'old', sessionId: 'private-session', streaming: true })
    const invalid = mount({ code: 'subdir/not-audio.txt', children: 'original' })
    assert.equal(invalid.render(), 'original')
    assert.equal(a.render().props['data-ready'], '0')
    await tick()
    assert.equal(audioFetches.length, 0)
    a.render({ streaming: false })
    const b = mount({ code: 'latest', session: { id: 'private-session' } })
    b.render()
    await tick()
    assert.deepEqual(events('commit').map(row => row.streaming), [true, false, false])
    assert.equal(audioFetches.length, 1)
    assert.match(audioFetches[0].url, /latest\.mp3&session=private-session$/)
    const el = instances[0]
    assert.equal(el.plays.length, 0)
    el.duration = 34
    el.emit('loadedmetadata')
    assert.equal(b.render().props['data-ready'], '0', 'metadata is not canplay')
    el.canplay()
    assert.equal(b.render().props['data-ready'], '1')
    assert.equal(events('canplay').length, 1)

    // Hover wins over an automatic render and replaces a pure preload. Its
    // failure must not use either fallback or mark the button as broken.
    button(a.render()).onPointerEnter()
    const other = mount({ code: 'other', sessionId: 'private-session' })
    other.render()
    await tick()
    assert.equal(engine.track.key, track('old').key)
    assert.equal(el.plays.length, 0)
    el.fail()
    assert.equal(rpcFetches.length, 0)
    assert.equal(engine.source, null)
    assert.equal(button(a.render())['aria-label'], '播放')
    other.unmount()
    a.unmount()

    // Focus can use the already cached blob. A hot click neither reloads it
    // nor fetches again, and only the first playing event counts per intent.
    button(b.render()).onFocus()
    await tick()
    el.canplay()
    const loads = el.loads
    const fetches = audioFetches.length
    const hotButton = button(b.render())
    hotButton.onClick()
    assert.equal(el.loads, loads)
    assert.equal(audioFetches.length, fetches)
    assert.equal(events('playing').length, 0, 'play event alone is not playing')
    assert.equal(events('click').at(-1).readiness, 'canplay')
    el.finish()
    await tick()
    el.emit('playing')
    assert.equal(events('playing').length, 1)
    const hot = events('playing')[0]
    assert.equal(hot.click, events('click').at(-1).click)
    assert.equal(hot.via, 'blob')
    assert.ok(hot.fromClickMs >= hot.fromPlayMs && hot.fromPlayMs >= 0)
    b.unmount()
    assert.equal(engine.status, 'playing', 'unmount must not interrupt user playback')
    toggle(track('latest'))
    assert.equal(engine.status, 'paused')
    const playingBlob = el.src
    for (const name of ['older-1', 'older-2', 'older-3', 'older-4']) {
      requestPrefetch(track(name), 'settled')
      await tick()
    }
    assert.equal(engine.buffers.size, 4)
    assert.equal(engine.buffers.has(track('latest').key), false)
    assert.equal(el.src, playingBlob, 'preload must not replace paused audio')
    assert.equal(revoked.includes(playingBlob), false, 'eviction must not revoke a live source')
    toggle(track('latest'))
    assert.equal(el.loads, loads, 'resume must keep the paused source')

    // Switching sessions and unmounting both abort obsolete background work.
    // The mocked fetch ignores the abort so the stale-result guard is exercised.
    const remote = mount({ code: 'changing', sessionId: 'private-session' })
    const changing = track('changing')
    const firstFetch = deferred()
    const secondFetch = deferred()
    pending.set(changing.providers[0].url, firstFetch.promise)
    const next = makeTrack('训练记录/语音/audio/changing.mp3', 'next-session')
    pending.set(next.providers[0].url, secondFetch.promise)
    remote.render()
    await tick()
    const firstSignal = audioFetches.at(-1).signal
    remote.render({ sessionId: 'next-session' })
    assert.equal(firstSignal.aborted, true)
    await tick()
    const secondSignal = audioFetches.at(-1).signal
    remote.unmount()
    assert.equal(secondSignal.aborted, true)
    firstFetch.resolve(media())
    secondFetch.resolve(media())
    await tick()
    assert.equal(engine.buffers.has(changing.key) || engine.buffers.has(next.key), false)

    // Clicking while a fetch is pending starts the direct source synchronously.
    // A late rejection from the previous play must not disturb the new click.
    const cold = track('cold')
    const coldFetch = deferred()
    pending.set(cold.providers[0].url, coldFetch.promise)
    requestPrefetch(cold, 'interest')
    await tick()
    const coldSignal = audioFetches.at(-1).signal
    const oldPlay = el.plays.at(-1)
    toggle(cold)
    assert.equal(coldSignal.aborted, true)
    assert.equal(el.plays.at(-1).src, cold.providers[0].url)
    assert.equal(revoked.includes(playingBlob), true, 'switch releases evicted source')
    const cancelledClick = events('click').at(-1).click
    toggle(cold)
    toggle(cold)
    const retryClick = events('click').at(-1).click
    oldPlay.reject({ name: 'AbortError' })
    el.canplay()
    el.emit('playing')
    await tick()
    assert.equal(events('playing').length, 1, 'queued event alone cannot finish the new intent')
    assert.equal(engine.status, 'loading')
    coldFetch.resolve(media())
    el.finish()
    await tick()
    assert.equal(events('playing').at(-1).click, retryClick)
    assert.ok(events('cancelled').some(row => row.click === cancelledClick))
    assert.equal(engine.buffers.has(cold.key), false)

    // If a cached blob fails on click, try direct first, then RPC, then 8794.
    const fallback = track('older-4')
    toggle(fallback)
    assert.match(el.src, /^blob:/)
    el.fail()
    assert.equal(rpcFetches.length, 0)
    assert.equal(el.plays.at(-1).src, fallback.providers[0].url)
    el.fail()
    await tick()
    assert.equal(rpcFetches.length, 1)
    assert.match(el.src, /\/rpc-audio\?token=/)
    el.fail()
    assert.match(el.src, /^http:\/\/127\.0\.0\.1:8794\/media/)
    el.finish()
    await tick()
    assert.deepEqual(events('play').filter(row => row.click === events('playing').at(-1).click).map(row => row.via),
      ['blob', 'same-origin', 'workspace-read', '8794'])

    // An RPC resolving after A → B → A cannot replace A's new direct source.
    const stale = track('stale')
    const staleRead = deferred()
    reads.set('训练记录/语音/audio/stale.mp3', staleRead.promise)
    toggle(stale)
    el.fail()
    toggle(track('different'))
    toggle(stale)
    staleRead.resolve(rpcMedia('stale-token'))
    await tick()
    assert.equal(el.src, stale.providers[0].url)
    el.plays.at(-1).reject({ name: 'NotAllowedError' })
    await tick()
    assert.equal(engine.status, 'error')
    assert.equal(events('failed').at(-1).reason, 'blocked')
    assert.equal(rpcFetches.length, 2, 'policy rejection must not advance providers')

    const rows = JSON.stringify(trace.read())
    assert.doesNotMatch(rows, /private-session|private-token|stale-token|\.mp3|api\/chat-audio/)
    assert.equal(instances.length, 1)
    console.log('OK engine commit/prefetch, canplay, hot/cold click, cancellation, fallback')
  } finally {
    delete global.Audio
    delete global.document
    global.fetch = originals.fetch
    URL.createObjectURL = originals.createObjectURL
    URL.revokeObjectURL = originals.revokeObjectURL
  }
}

// Phase 4: the Cordis service is invisible to this plugin (real symptom behind
// the v1.3.0 regression) — roots must then come from DS Bot's persisted
// registry file, read-only, so playback still resolves locally.
async function phaseStore(host) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'chat-audio-store-'))
  const dir = path.join(root, '训练记录', '语音', 'audio')
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 's9.mp3'), Buffer.alloc(512, 7))
  const store = path.join(root, 'workspace.json')
  fs.writeFileSync(store, JSON.stringify({ tables: { workspaces: [{ path: root, sessionIds: ['s9'] }] } }))
  const previous = process.env.DS_BOT_WORKSPACE_STORE
  process.env.DS_BOT_WORKSPACE_STORE = store
  try {
    let spec = null
    const scoped = {
      effect(fn) { return fn() },
      connection: { fetch: { register(value) { spec = value; return () => {} } } },
      get() { return undefined },
    }
    Object.defineProperty(scoped, 'workspaceRegistry', { get() { throw new Error('service not injected') } })
    host.apply({ inject(deps, callback) { if (!deps.includes('connection')) throw new Error('expected connection dep'); callback(scoped) } }, {})
    if (!spec) throw new Error('store phase: route was not registered')
    const call = (query) => spec.fetch(new Request('http://127.0.0.1/api/chat-audio/media' + query))
    const ok = await call('?path=' + encodeURIComponent('训练记录/语音/audio/s9.mp3') + '&session=s9')
    if (ok.status !== 200) throw new Error('store fallback did not resolve roots: ' + ok.status)
    const unknown = await call('?path=missing&session=s9')
    if (unknown.status !== 404) throw new Error('expected 404 for unknown id via store roots, got ' + unknown.status)
    console.log('OK store fallback reg=no')
  } finally {
    if (previous === undefined) delete process.env.DS_BOT_WORKSPACE_STORE
    else process.env.DS_BOT_WORKSPACE_STORE = previous
    fs.rmSync(root, { recursive: true, force: true })
  }
}

async function phaseHost(host) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'chat-audio-'))
  const dir = path.join(root, '训练记录', '语音', 'audio')
  fs.mkdirSync(dir, { recursive: true })
  const payload = Buffer.alloc(2048)
  for (let i = 0; i < payload.length; i += 1) payload[i] = i % 251
  const nested = path.join(dir, 't1.mp3')
  fs.writeFileSync(nested, payload)
  fs.writeFileSync(path.join(dir, 't2.mp3'), payload.subarray(0, 100))
  fs.writeFileSync(path.join(root, 'secret.txt'), 'nope')

  if (typeof host.apply !== 'function') throw new Error('host half did not export apply')

  let spec = null
  const registry = { list: () => [{ id: 'w1', path: root, sessionIds: ['s1'] }] }
  const scoped = {
    effect(fn) { return fn() },
    connection: {
      fetch: {
        register(value) { spec = value; return () => {} },
      },
    },
    // Real Cordis throws when a service not in the inject list is read as a plain
    // property; only ctx.get() may see it. Mirror that here so the test proves the
    // route resolves its roots the way it does inside DS Bot.
    get(name) {
      if (name === 'workspaceRegistry') return registry
      if (name === 'connection') return scoped.connection
      return undefined
    },
  }
  Object.defineProperty(scoped, 'workspaceRegistry', {
    get() { throw new Error('workspaceRegistry is not available on this context property') },
  })
  const ctx = { inject(deps, callback) { if (!deps.includes('connection')) throw new Error('expected connection dep'); callback(scoped) } }
  host.apply(ctx, {})
  if (!spec) throw new Error('media route was not registered')
  if (spec.path !== '/api/chat-audio/media') throw new Error('unexpected route path: ' + spec.path)
  if (!Array.isArray(spec.methods) || !spec.methods.includes('GET')) throw new Error('route does not accept GET')

  const call = (query, init) => spec.fetch(new Request('http://127.0.0.1/api/chat-audio/media' + query, init))

  const rel = await call('?path=' + encodeURIComponent('训练记录/语音/audio/t1.mp3'))
  if (rel.status !== 200) throw new Error('expected 200, got ' + rel.status)
  if (rel.headers.get('content-type') !== 'audio/mpeg') throw new Error('wrong content-type: ' + rel.headers.get('content-type'))
  if (Number(rel.headers.get('content-length')) !== payload.length) throw new Error('wrong content-length')
  const bytes = Buffer.from(await rel.arrayBuffer())
  if (!bytes.equals(payload)) throw new Error('served bytes differ from the file')

  const bare = await call('?path=t2&session=s1')
  if (bare.status !== 200) throw new Error('bare id (default dir) lookup failed: ' + bare.status)

  const ranged = await call('?path=' + encodeURIComponent('训练记录/语音/audio/t1.mp3'), { headers: { range: 'bytes=10-19' } })
  if (ranged.status !== 206) throw new Error('expected 206, got ' + ranged.status)
  if (ranged.headers.get('content-range') !== `bytes 10-19/${payload.length}`) throw new Error('wrong content-range: ' + ranged.headers.get('content-range'))
  const slice = Buffer.from(await ranged.arrayBuffer())
  if (!slice.equals(payload.subarray(10, 20))) throw new Error('range bytes differ')

  const head = await call('?path=' + encodeURIComponent('训练记录/语音/audio/t1.mp3'), { method: 'HEAD' })
  if (head.status !== 200 || Number(head.headers.get('content-length')) !== payload.length) throw new Error('HEAD failed: ' + head.status)

  const missing = await call('?path=' + encodeURIComponent('训练记录/语音/audio/none.mp3'))
  if (missing.status !== 404) throw new Error('expected 404 for missing file, got ' + missing.status)

  const traversal = await call('?path=' + encodeURIComponent('../../../secret.txt'))
  if (traversal.status !== 404) throw new Error('expected 404 for non-audio traversal, got ' + traversal.status)

  const outside = await call('?path=' + encodeURIComponent(path.join(os.tmpdir(), 'chat-audio-outside.mp3')))
  if (outside.status !== 404) throw new Error('expected 404 for path outside roots, got ' + outside.status)

  const noParam = await call('')
  if (noParam.status !== 400) throw new Error('expected 400 without path, got ' + noParam.status)

  fs.rmSync(root, { recursive: true, force: true })
  console.log(`OK host route=${spec.path} bytes=${payload.length}`)
}

main().catch((error) => {
  console.error('FAIL ' + (error && error.message ? error.message : error))
  process.exitCode = 1
})
