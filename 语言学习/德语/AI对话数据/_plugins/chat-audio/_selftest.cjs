// Two-phase self test.
//
//   node _selftest.cjs
//
// Phase 1 (client): load the plugin factory with fake React and a fake slot
// registry, assert the `devoice` fence layer is registered.
// Phase 2 (host): import index.js, register the media route against a fake
// connection, and exercise it with a real temp audio file (200/206/HEAD/404).
const path = require('node:path')
const fs = require('node:fs')
const os = require('node:os')
const { pathToFileURL } = require('node:url')

async function main() {
  const mod = phaseClient()
  await phaseEngine(mod)
  await phaseHost()
  await phaseStore()
  console.log('OK all')
}

function phaseClient() {
  let captured = null
  global.window = {
    __ModuleLoader__: {
      load(mod) { captured = mod },
    },
  }

  const fakeReact = {
    createElement() { return {} },
    useState(initial) { return [typeof initial === 'function' ? initial() : initial, () => {}] },
    useEffect() {},
    useRef(value) { return { current: value } },
    useMemo(fn) { return fn() },
    useCallback(fn) { return fn },
  }

  const file = path.join(__dirname, 'client.js')
  delete require.cache[require.resolve(file)]
  require(file)
  if (!captured) throw new Error('module loader was not called')
  if (captured.id !== '@local/chat-audio') throw new Error('unexpected module id: ' + captured.id)

  const mod = captured.factory((name) => {
    if (name === 'react') return fakeReact
    throw new Error('unexpected require: ' + name)
  })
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
  const rendered = registered.component({ code: '训练记录/语音/audio/t1.mp3', meta: '测试', sessionId: 's1' })
  if (!rendered) throw new Error('fence rendered nothing')
  console.log('OK client slot=' + registered.spec.name + ' key=' + registered.spec.key)
  return mod
}

// Phase 3 (engine): drive the shared audio engine with a fake browser.
async function phaseEngine(mod) {
  const api = mod.__internals
  if (!api || !api.engine) throw new Error('client half did not expose __internals')

  const instances = []
  class FakeAudio {
    constructor() {
      this.src = ''
      this.preload = ''
      this.paused = true
      this.currentTime = 0
      this.duration = 0
      this.listeners = Object.create(null)
      instances.push(this)
    }
    addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn) }
    removeEventListener() {}
    emit(type) { for (const fn of this.listeners[type] || []) fn() }
    load() { this.loaded = true }
    play() {
      this.paused = false
      this.emit('play')
      return Promise.resolve()
    }
    pause() {
      this.paused = true
      this.emit('pause')
    }
  }

  const audioFetches = []
  let failAudio = false
  global.Audio = FakeAudio
  global.document = {}
  const originals = { fetch: global.fetch, createObjectURL: URL.createObjectURL, revokeObjectURL: URL.revokeObjectURL }
  try { URL.createObjectURL = () => 'blob:selftest' } catch {}
  try { URL.revokeObjectURL = () => {} } catch {}
  global.fetch = async (url, init) => {
    const target = String(url)
    if (target.startsWith('api/bot')) {
      const body = JSON.parse((init && init.body) || '{}')
      if (body.endpoint === 'workspace-read') {
        return { ok: true, json: async () => ({ ok: true, value: { kind: 'audio', name: 't2.mp3', mediaUrl: 'http://127.0.0.1:8794/media?path=t2.mp3' } }) }
      }
      return { ok: true, json: async () => ({ ok: false, error: { message: 'nope' } }) }
    }
    audioFetches.push(target)
    if (failAudio) return { ok: false, status: 404, headers: { get: () => null } }
    return { ok: true, status: 200, headers: { get: (name) => (name === 'content-length' ? '300' : null) }, blob: async () => ({ size: 300 }) }
  }

  const tick = () => new Promise((resolve) => setTimeout(resolve, 0))
  try {
    // 1. prefetch buffers the bytes and loads metadata without playing.
    const providers = api.buildProviders('训练记录/语音/audio/t1.mp3', 's1')
    if (providers[0].url.indexOf('api/chat-audio/media?path=') !== 0) throw new Error('host provider is not the same-origin route: ' + providers[0].url)
    api.prefetch('k1', providers)
    await tick()
    await tick()
    const el = api.engine.el
    if (!el) throw new Error('prefetch did not create the audio element')
    if (api.engine.key !== 'k1') throw new Error('prefetch did not become the active track')
    if (el.src !== 'blob:selftest') throw new Error('prefetch did not load the buffered blob: ' + el.src)
    if (!api.engine.buffers.has('k1')) throw new Error('buffer was not cached')
    if (instances.length !== 1) throw new Error('expected exactly one audio element, got ' + instances.length)

    el.duration = 34
    el.emit('loadedmetadata')
    if (Math.round(api.snapshotFor('k1').duration) !== 34) throw new Error('duration did not reach the UI state')

    // 2. clicking a prefetched track only calls play(): no new request.
    const before = audioFetches.length
    api.toggle('k1', providers)
    if (el.paused) throw new Error('click on a prefetched player did not start playback')
    if (audioFetches.length !== before) throw new Error('click re-fetched a buffered track')
    if (api.snapshotFor('k1').status !== 'playing') throw new Error('status is not playing')

    // 3. pausing keeps the source; a second click resumes without a reload.
    api.toggle('k1', providers)
    if (!el.paused) throw new Error('second click did not pause')

    // 4. when the host route is unavailable the player falls back to the RPC URL.
    failAudio = true
    const providers2 = api.buildProviders('训练记录/语音/audio/t2.mp3', 's1')
    api.toggle('k2', providers2)
    if (el.src.indexOf('api/chat-audio/media') === -1) throw new Error('expected the direct host URL first, got ' + el.src)
    el.emit('error')
    await tick()
    await tick()
    if (el.src.indexOf('127.0.0.1:8794') === -1) throw new Error('fallback did not reach the workspace-read media URL: ' + el.src)
    if (el.paused) throw new Error('fallback did not resume playback')
    console.log('OK engine buffered=1 play-no-refetch fallback=rpc')
  } finally {
    global.Audio = undefined
    global.document = undefined
    global.fetch = originals.fetch
    try { URL.createObjectURL = originals.createObjectURL } catch {}
    try { URL.revokeObjectURL = originals.revokeObjectURL } catch {}
  }
}

// Phase 4: the Cordis service is invisible to this plugin (real symptom behind
// the v1.3.0 regression) — roots must then come from DS Bot's persisted
// registry file, read-only, so playback still resolves locally.
async function phaseStore() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'chat-audio-store-'))
  const dir = path.join(root, '训练记录', '语音', 'audio')
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 's9.mp3'), Buffer.alloc(512, 7))
  const store = path.join(root, 'workspace.json')
  fs.writeFileSync(store, JSON.stringify({ tables: { workspaces: [{ path: root, sessionIds: ['s9'] }] } }))
  const previous = process.env.DS_BOT_WORKSPACE_STORE
  process.env.DS_BOT_WORKSPACE_STORE = store
  try {
    const host = await import(pathToFileURL(path.join(__dirname, 'index.js')).href)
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

async function phaseHost() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'chat-audio-'))
  const dir = path.join(root, '训练记录', '语音', 'audio')
  fs.mkdirSync(dir, { recursive: true })
  const payload = Buffer.alloc(2048)
  for (let i = 0; i < payload.length; i += 1) payload[i] = i % 251
  const nested = path.join(dir, 't1.mp3')
  fs.writeFileSync(nested, payload)
  fs.writeFileSync(path.join(dir, 't2.mp3'), payload.subarray(0, 100))
  fs.writeFileSync(path.join(root, 'secret.txt'), 'nope')

  const moduleUrl = pathToFileURL(path.join(__dirname, 'index.js')).href
  const host = await import(moduleUrl)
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
