import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const dataDir = path.join(__dirname, 'data')
const dbPath = path.join(dataDir, 'submissions.json')

const PORT = Number(process.env.PORT || 5630)
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || ''

function ensureDb() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ registrations: [], messages: [] }, null, 2), 'utf8')
  }
}

function readDb() {
  ensureDb()
  try {
    const raw = fs.readFileSync(dbPath, 'utf8')
    const parsed = JSON.parse(raw)
    return {
      registrations: Array.isArray(parsed.registrations) ? parsed.registrations : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
    }
  } catch {
    return { registrations: [], messages: [] }
  }
}

function writeDb(db) {
  ensureDb()
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8')
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Token',
    'Cache-Control': 'no-store',
  })
  res.end(body)
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 64 * 1024) {
        reject(new Error('Payload too large'))
        req.destroy()
      }
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        reject(new Error('Invalid JSON'))
      }
    })
    req.on('error', reject)
  })
}

function isAuthorizedAdmin(req) {
  if (ADMIN_TOKEN) {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
    const tok = req.headers['x-admin-token'] || url.searchParams.get('token')
    return tok === ADMIN_TOKEN
  }
  const addr = req.socket.remoteAddress || ''
  return addr === '127.0.0.1' || addr === '::1' || addr === '::ffff:127.0.0.1'
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const VALID_SPACES = new Set(['biblioteka', 'watch-party', 'oba', 'wolontariat', 'partner', 'prelegent'])

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
  const pathname = url.pathname

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Token',
    })
    res.end()
    return
  }

  // ── REST API ────────────────────────────────────────────────
  if (pathname === '/api/health' && req.method === 'GET') {
    const db = readDb()
    sendJson(res, 200, {
      ok: true,
      mode: 'backend',
      event: 'TEDxBramaTargowa — Przekraczając próg',
      registrationsCount: db.registrations.length,
      messagesCount: db.messages.length,
    })
    return
  }

  if (pathname === '/api/stats' && req.method === 'GET') {
    const db = readDb()
    const bySpace = { biblioteka: 0, 'watch-party': 0, oba: 0, wolontariat: 0, partner: 0, prelegent: 0 }
    for (const r of db.registrations) {
      if (r.space in bySpace) bySpace[r.space]++
    }
    sendJson(res, 200, {
      ok: true,
      totalRegistrations: db.registrations.length,
      bySpace,
    })
    return
  }

  if (pathname === '/api/registrations' && req.method === 'POST') {
    try {
      const body = await readBody(req)
      const name = String(body.name || '').trim()
      const email = String(body.email || '').trim().toLowerCase()
      const space = VALID_SPACES.has(body.space) ? body.space : 'biblioteka'
      const note = String(body.note || '').trim().slice(0, 1000)
      const consent = Boolean(body.consent)

      if (name.length < 2) {
        sendJson(res, 400, { ok: false, error: 'Podaj imię i nazwisko (min. 2 znaki).' })
        return
      }
      if (!EMAIL_RE.test(email)) {
        sendJson(res, 400, { ok: false, error: 'Podaj poprawny adres e-mail.' })
        return
      }
      if (!consent) {
        sendJson(res, 400, { ok: false, error: 'Zaznacz zgodę na kontakt w sprawie wydarzenia.' })
        return
      }

      const db = readDb()
      const existing = db.registrations.find((r) => r.email === email && r.space === space)
      if (existing) {
        sendJson(res, 200, {
          ok: true,
          duplicate: true,
          id: existing.id,
          message: 'Ten adres e-mail jest już zapisany w wybranej kategorii — dziękujemy!',
          totalRegistrations: db.registrations.length,
        })
        return
      }

      const entry = {
        id: `TEDX-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
        name,
        email,
        space,
        note,
        createdAt: new Date().toISOString(),
      }
      db.registrations.push(entry)
      writeDb(db)

      sendJson(res, 201, {
        ok: true,
        id: entry.id,
        message: 'Zapisano w bazie TEDxBramaTargowa! Powiadomimy Cię w pierwszej kolejności.',
        totalRegistrations: db.registrations.length,
      })
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err instanceof Error ? err.message : 'Błąd zapisu.' })
    }
    return
  }

  if (pathname === '/api/contact' && req.method === 'POST') {
    try {
      const body = await readBody(req)
      const name = String(body.name || '').trim()
      const email = String(body.email || '').trim().toLowerCase()
      const message = String(body.message || '').trim().slice(0, 2000)

      if (name.length < 2) {
        sendJson(res, 400, { ok: false, error: 'Podaj swoje imię.' })
        return
      }
      if (!EMAIL_RE.test(email)) {
        sendJson(res, 400, { ok: false, error: 'Podaj poprawny adres e-mail.' })
        return
      }
      if (message.length < 5) {
        sendJson(res, 400, { ok: false, error: 'Wpisz treść wiadomości (min. 5 znaków).' })
        return
      }

      const db = readDb()
      const entry = {
        id: `MSG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
        name,
        email,
        message,
        createdAt: new Date().toISOString(),
      }
      db.messages.push(entry)
      writeDb(db)

      sendJson(res, 201, {
        ok: true,
        id: entry.id,
        message: 'Wiadomość została zapisana na serwerze. Odpowiemy najszybciej jak to możliwe!',
      })
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err instanceof Error ? err.message : 'Błąd wysyłki.' })
    }
    return
  }

  if (pathname === '/api/submissions' && req.method === 'GET') {
    if (!isAuthorizedAdmin(req)) {
      sendJson(res, 403, { ok: false, error: 'Dostęp tylko lokalnie dla organizatora.' })
      return
    }
    const db = readDb()
    sendJson(res, 200, { ok: true, ...db })
    return
  }

  if (pathname === '/api/export.csv' && req.method === 'GET') {
    if (!isAuthorizedAdmin(req)) {
      sendJson(res, 403, { ok: false, error: 'Dostęp tylko lokalnie dla organizatora.' })
      return
    }
    const db = readDb()
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const rows = [
      ['ID', 'Typ', 'Imie i nazwisko', 'E-mail', 'Kategoria', 'Notatka / Wiadomosc', 'Data'].join(';'),
      ...db.registrations.map((r) => [r.id, 'Zapis', r.name, r.email, r.space, r.note, r.createdAt].map(esc).join(';')),
      ...db.messages.map((m) => [m.id, 'Kontakt', m.name, m.email, 'kontakt', m.message, m.createdAt].map(esc).join(';')),
    ]
    const csv = '\uFEFF' + rows.join('\r\n')
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="tedx-brama-targowa-zgloszenia.csv"',
    })
    res.end(csv)
    return
  }

  // ── Static Frontend Serving (`dist/`) ──────────────────────
  let relPath = decodeURIComponent(pathname === '/' ? '/index.html' : pathname)
  const safePath = path.normalize(path.join(distDir, relPath))
  if (!safePath.startsWith(distDir)) {
    res.writeHead(403)
    res.end('Forbidden')
    return
  }

  let filePath = safePath
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html')
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Brak zbudowanego frontendu w dist/. Uruchom: npm run build')
    return
  }

  const ext = path.extname(filePath).toLowerCase()
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
  fs.createReadStream(filePath).pipe(res)
})

server.listen(PORT, () => {
  ensureDb()
  console.log(`\n  ✕ TEDxBramaTargowa — serwer full-stack (Frontend + Backend API)`)
  console.log(`  ➜ Strona:        http://localhost:${PORT}/`)
  console.log(`  ➜ API status:    http://localhost:${PORT}/api/health`)
  console.log(`  ➜ Eksport CSV:   http://localhost:${PORT}/api/export.csv`)
  console.log(`  ➜ Baza danych:   ${dbPath}\n`)
})
