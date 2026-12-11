// Host half of @local/chat-audio.
//
// Why this exists: the chat page needs the audio bytes *immediately* and with
// zero authentication round trips. Both other routes cost time on the first
// click — the authenticated `workspace-read` RPC answers with a token URL, and
// the external helper server (127.0.0.1:8794) needs a separate process to be
// running. This route is mounted on DS Bot's own same-origin `/api` table, so
// the renderer can fetch/preload the file directly as a plain HTTP GET.
//
// Endpoint: GET /api/chat-audio/media?path=<path|id>[&session=<sessionId>]
//   * resolves the path against the registered workspace roots, so a relative
//     path from the assistant (or a bare audio id) works unchanged;
//   * streams from disk with Range support (seek + fast start);
//   * answers 404 for anything that is not an audio file inside a workspace.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { appendFile, readFile, realpath, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROUTE = '/api/chat-audio/media'
const DEFAULT_DIR = '训练记录/语音/audio'
const AUDIO_EXT = /\.(mp3|wav|m4a|ogg|oga|opus|flac|aac)$/i
const AUDIO_MIME = {
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg',
  '.oga': 'audio/ogg',
  '.opus': 'audio/ogg',
  '.flac': 'audio/flac',
  '.aac': 'audio/aac',
}

const PLUGIN_DIR = path.dirname(fileURLToPath(import.meta.url))
const DEBUG_FILE = path.join(PLUGIN_DIR, '_debug.log')
const DEBUG = existsSync(path.join(PLUGIN_DIR, '_debug.on'))

function trace(text) {
  if (!DEBUG) return
  appendFile(DEBUG_FILE, `${new Date().toISOString()} ${text}\n`).catch(() => {})
}

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })
}

// Cordis throws when a service that was not declared in `inject` is read as a
// plain property, so every service lookup goes through ctx.get(...) first — the
// same `safeService` helper DS Bot itself uses.
function service(ctx, name) {
  try {
    if (typeof ctx.get === 'function') {
      const value = ctx.get(name)
      if (value !== undefined) return value
    }
  } catch {}
  try {
    const value = ctx[name]
    if (value !== undefined) return value
  } catch {}
  return undefined
}

function workspaceRegistry(ctx) {
  return service(ctx, 'workspaceRegistry')
}

// Last-resort source of workspace roots, for the case where the Cordis service
// is not visible from this plugin at all: DS Bot persists the registry itself.
// Read-only, and only consulted when the service answer is empty.
let storeCache = { key: '', workspaces: [] }

function storeFilePath() {
  const candidates = []
  if (process.env.DS_BOT_WORKSPACE_STORE) candidates.push(process.env.DS_BOT_WORKSPACE_STORE)
  const home = process.env.USERPROFILE || process.env.HOME
  if (home) {
    candidates.push(path.join(home, '.ds-bot', 'storages', 'workspace.json'))
    candidates.push(path.join(home, '.dsh', 'storages', 'workspace.json'))
  }
  for (const file of candidates) {
    try {
      if (statSync(file).isFile()) return file
    } catch {}
  }
  return undefined
}

function storedWorkspaces() {
  const file = storeFilePath()
  if (!file) return []
  try {
    const info = statSync(file)
    const key = `${file}:${info.mtimeMs}:${info.size}`
    if (storeCache.key === key) return storeCache.workspaces
    const data = JSON.parse(readFileSync(file, 'utf8'))
    const table = data?.tables?.workspaces
    const rows = Array.isArray(table) ? table : Object.values(table || {})
    const workspaces = rows.filter((row) => row && typeof row.path === 'string')
    storeCache = { key, workspaces }
    return workspaces
  } catch {
    return storeCache.workspaces
  }
}

function listWorkspaces(ctx) {
  const registry = workspaceRegistry(ctx)
  if (registry && typeof registry.list === 'function') {
    try {
      const items = registry.list() || []
      if (items.length > 0) return items
    } catch {}
  }
  return storedWorkspaces()
}

function resolveRoots(ctx, config, sessionId) {
  const roots = []
  const push = (value) => {
    if (typeof value !== 'string' || value.trim() === '') return
    const resolved = path.resolve(value.trim())
    if (!roots.includes(resolved)) roots.push(resolved)
  }
  if (config && typeof config === 'object') {
    push(config.mediaRoot)
    if (Array.isArray(config.roots)) for (const root of config.roots) push(root)
  }
  const workspaces = listWorkspaces(ctx)
  // The workspace owning the asking session goes first, so the common case is a
  // single stat instead of probing every registered root.
  if (sessionId) {
    const owner = workspaces.find((workspace) => Array.isArray(workspace?.sessionIds)
      && workspace.sessionIds.includes(sessionId))
    if (owner) push(owner.path || owner.root || owner.dir)
  }
  for (const workspace of workspaces) if (workspace) push(workspace.path || workspace.root || workspace.dir)
  return roots
}

function inside(root, file) {
  const a = path.resolve(root)
  const b = path.resolve(file)
  if (process.platform === 'win32') {
    const left = a.toLowerCase()
    const right = b.toLowerCase()
    return right === left || right.startsWith(left.endsWith(path.sep) ? left : left + path.sep)
  }
  return b === a || b.startsWith(a.endsWith(path.sep) ? a : a + path.sep)
}

function candidatePaths(raw, roots) {
  const clean = String(raw).replace(/^file:\/\/\/?/i, '').trim()
  if (clean === '' || clean.includes('\u0000')) return []
  const variants = AUDIO_EXT.test(clean) ? [clean] : [clean, `${clean}.mp3`]
  const list = []
  if (path.isAbsolute(clean)) {
    for (const variant of variants) list.push(path.resolve(variant))
    return list
  }
  const bare = !/[\\/]/.test(clean)
  for (const root of roots) {
    for (const variant of variants) {
      list.push(path.resolve(root, variant))
      if (bare) list.push(path.resolve(root, DEFAULT_DIR, variant))
    }
  }
  return list
}

async function findAudio(raw, roots) {
  const candidates = candidatePaths(raw, roots)
  for (const candidate of candidates) {
    if (!AUDIO_MIME[path.extname(candidate).toLowerCase()]) continue
    if (roots.length > 0 && !roots.some((root) => inside(root, candidate))) continue
    try {
      const real = await realpath(candidate)
      if (roots.length > 0 && !roots.some((root) => inside(root, real))) continue
      const info = await stat(real)
      if (info.isFile() && info.size > 0) return { file: real, size: info.size, mtimeMs: info.mtimeMs }
    } catch {}
  }
  return null
}

function parseRange(header, size) {
  if (typeof header !== 'string' || header.trim() === '') return null
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim())
  if (!match) return 'invalid'
  const [, rawStart, rawEnd] = match
  if (rawStart === '' && rawEnd === '') return 'invalid'
  let start
  let end
  if (rawStart === '') {
    const length = Number(rawEnd)
    if (!Number.isFinite(length) || length <= 0) return 'invalid'
    start = Math.max(0, size - length)
    end = size - 1
  } else {
    start = Number(rawStart)
    end = rawEnd === '' ? size - 1 : Math.min(Number(rawEnd), size - 1)
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= size) return 'invalid'
  return { start, end }
}

async function handleMedia(ctx, config, request) {
  const started = Date.now()
  let url
  try {
    url = new URL(request.url)
  } catch {
    return json(400, { ok: false, error: 'bad url' })
  }
  const raw = (url.searchParams.get('path') || '').trim()
  const session = url.searchParams.get('session') || ''
  if (raw === '') return json(400, { ok: false, error: 'missing path' })
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } })
  }

  const roots = resolveRoots(ctx, config, session)
  const found = await findAudio(raw, roots)
  if (!found) {
    const probes = ['workspaceRegistry', 'workspaces', 'workspace', 'agents', 'workingDirectory', 'sessions', 'connection']
    const probed = roots.length === 0
      ? ` services=${probes.map((name) => `${name}:${service(ctx, name) ? 'y' : 'n'}`).join(',')}`
      : ` roots=${roots.slice(0, 2).join('|')}`
    trace(`404 ${raw} roots=${roots.length} reg=${workspaceRegistry(ctx) ? 'yes' : 'no'}${probed} ${Date.now() - started}ms`)
    return json(404, { ok: false, error: 'audio not found', path: raw })
  }

  const mime = AUDIO_MIME[path.extname(found.file).toLowerCase()] || 'application/octet-stream'
  const base = {
    'content-type': mime,
    'accept-ranges': 'bytes',
    'cache-control': 'private, max-age=86400, immutable',
    'x-content-type-options': 'nosniff',
    etag: `"${found.size.toString(36)}-${Math.trunc(found.mtimeMs).toString(36)}"`,
  }
  if (request.method === 'HEAD') {
    return new Response(null, { status: 200, headers: { ...base, 'content-length': String(found.size) } })
  }

  const range = parseRange(request.headers.get('range'), found.size)
  if (range === 'invalid') {
    return new Response(null, {
      status: 416,
      headers: { ...base, 'content-range': `bytes */${found.size}` },
    })
  }

  // Files here are short TTS snippets, and the renderer prefetches the whole
  // body anyway: one read is cheaper and safer than a stream across the bridge.
  let data
  try {
    data = await readFile(found.file)
  } catch {
    return json(404, { ok: false, error: 'audio not readable' })
  }
  if (range) {
    const body = data.subarray(range.start, range.end + 1)
    trace(`206 ${path.basename(found.file)} ${range.start}-${range.end}/${found.size} ${Date.now() - started}ms`)
    return new Response(body, {
      status: 206,
      headers: {
        ...base,
        'content-range': `bytes ${range.start}-${range.end}/${found.size}`,
        'content-length': String(body.byteLength),
      },
    })
  }

  trace(`200 ${path.basename(found.file)} ${found.size}b ${Date.now() - started}ms${session ? ` s=${session.slice(0, 8)}` : ''}`)
  return new Response(data, {
    status: 200,
    headers: { ...base, 'content-length': String(data.byteLength) },
  })
}

export function apply(ctx, config) {
  const options = config && typeof config === 'object' ? config : {}
  ctx.inject(['connection'], (scoped) => {
    scoped.effect(() => scoped.connection.fetch.register({
      path: ROUTE,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: (request) => handleMedia(scoped, options, request),
    }), 'chat-audio: same-origin media route')
    trace(`route registered ${ROUTE} reg=${workspaceRegistry(scoped) ? 'yes' : 'no'} roots=${resolveRoots(scoped, options).length}`)
  })
}
