// Host half of @local/devoice-click - v3.
//
// Registers one same-origin route so the chat card never depends on CORS/CSP to
// reach the local player, and can also fire the command-line path (VBS):
//
//   GET /api/devoice-click/play?action=warm|play|status|pause|resume|seek|toggle
//       &id=<audio id>[&pos=<seconds>][&engine=fast|mci|ffplay][&via=http|vbs]
//
// via=http (default) talks to player_server.py on 127.0.0.1:8792.
// via=vbs spawns:  wscript.exe start_voice_stack.vbs --play <id>
import http from 'node:http'
import { spawn } from 'node:child_process'

export const name = '@local/devoice-click'

const ROUTE = '/api/devoice-click/play'
const PLAYER = 'http://127.0.0.1:8792'
const VBS = 'E:\\obsidianData\\obsidianNote-master\\obsidianNote-master\\政治思想文化成长\\语言学习\\德语\\AI对话数据\\训练记录\\语音\\start_voice_stack.vbs'
const ID_RE = /^[A-Za-z0-9_\-]{1,64}$/
const ACTIONS = new Set(['warm', 'play', 'status', 'pause', 'resume', 'seek', 'toggle', 'position'])

/** Plain GET against the local player; always resolves, never throws. */
function getJson(path, timeoutMs = 4000) {
  return new Promise((resolve) => {
    let done = false
    const finish = (value) => {
      if (done) return
      done = true
      resolve(value)
    }
    let req
    try {
      req = http.get(`${PLAYER}${path}`, (res) => {
        const chunks = []
        res.on('data', (chunk) => chunks.push(chunk))
        res.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8')
          let json = null
          try {
            json = JSON.parse(text)
          } catch {
            json = null
          }
          finish({ ok: res.statusCode >= 200 && res.statusCode < 300, json, text })
        })
      })
      req.setTimeout(timeoutMs, () => {
        req.destroy()
        finish({ ok: false, error: 'timeout' })
      })
      req.on('error', (err) => finish({ ok: false, error: String(err && err.message) }))
    } catch (err) {
      finish({ ok: false, error: String(err && err.message) })
    }
  })
}

/** The command-line path: wscript start_voice_stack.vbs --play <id>. */
function playViaVbs(id) {
  try {
    const child = spawn('wscript.exe', [VBS, '--play', id], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    })
    child.unref()
    return { ok: true, via: 'vbs' }
  } catch (err) {
    return { ok: false, via: 'vbs', error: String(err && err.message) }
  }
}

/** Keep only the query parameters the player understands. */
function playerQuery(params, id, keepEngine) {
  const qs = new URLSearchParams()
  if (id) qs.set('id', id)
  if (keepEngine) {
    const engine = (params.get('engine') || '').trim()
    if (engine) qs.set('engine', engine)
  }
  const pos = (params.get('pos') || '').trim()
  if (pos) qs.set('pos', pos)
  return qs.toString()
}

async function handle(url) {
  const params = url.searchParams
  const action = (params.get('action') || 'play').toLowerCase()
  const via = (params.get('via') || 'http').toLowerCase()
  const id = (params.get('id') || '').trim()

  if (!ACTIONS.has(action)) return { status: 400, body: { ok: false, error: 'bad action' } }
  // warm/play/status address one clip by id; control actions may target the current one.
  const needsId = action === 'warm' || action === 'play' || action === 'status'
  if (needsId && !ID_RE.test(id)) return { status: 400, body: { ok: false, error: 'bad id' } }
  if (!needsId && id && !ID_RE.test(id)) return { status: 400, body: { ok: false, error: 'bad id' } }

  if (action === 'play' && via === 'vbs') {
    const spawned = playViaVbs(id)
    return { status: spawned.ok ? 202 : 500, body: { ...spawned, id, mode: 'vbs' } }
  }

  const qs = playerQuery(params, id, action === 'play')
  const r = await getJson(`/${action}${qs ? `?${qs}` : ''}`, action === 'warm' ? 12000 : 4000)
  if (r.json) return { status: r.ok ? 200 : 502, body: { ...r.json, mode: 'http' } }
  return { status: 502, body: { ok: false, error: r.error || 'player unreachable', mode: 'http' } }
}

export function apply(ctx) {
  const handler = async (req) => {
    const url = new URL(req.url, 'http://127.0.0.1')
    const { status, body } = await handle(url)
    return new Response(JSON.stringify(body), {
      status,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'access-control-allow-origin': '*',
      },
    })
  }

  ctx.inject(['connection'], (scoped) => {
    scoped.effect(() => {
      scoped.connection.fetch.register({
        path: ROUTE,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: handler,
      })
      return () => {}
    })
  })
}
