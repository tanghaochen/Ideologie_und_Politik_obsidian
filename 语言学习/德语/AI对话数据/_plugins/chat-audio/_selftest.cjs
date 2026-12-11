// Minimal harness: load the plugin factory with fake React and a fake UI slot registry.
const path = require('node:path')
const fs = require('node:fs')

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

const mod = captured.factory(name => {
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
console.log('OK slot=' + registered.spec.name + ' key=' + registered.spec.key)
