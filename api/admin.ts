import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'

type Request = IncomingMessage & { body?: unknown }
type Response = ServerResponse
type Key = 'recruitment' | 'publications' | 'studentCorner' | 'taxplore'
const paths: Record<Key, string> = {
  recruitment: 'src/data/recruitmentContent.json',
  publications: 'src/data/publicationArticles.json',
  studentCorner: 'src/data/studentCornerContent.json',
  taxplore: 'src/data/taxploreContent.json',
}
const failures = new Map<string, { count: number; until: number }>()

function json(res: Response, status: number, value: unknown) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(value))
}

function same(a: string, b: string) {
  const aa = Buffer.from(a)
  const bb = Buffer.from(b)
  return aa.length === bb.length && timingSafeEqual(aa, bb)
}

function secret() { return process.env.CMS_SESSION_SECRET || '' }
function sign(value: string) { return createHmac('sha256', secret()).update(value).digest('base64url') }
function cookies(req: Request) { return Object.fromEntries((req.headers.cookie || '').split(';').map((part) => part.trim().split('=').map(decodeURIComponent)).filter(([key]) => key)) }
function authenticated(req: Request) {
  if (!secret()) return false
  const token = cookies(req).kostaf_admin || ''
  const [value, signature] = token.split('.')
  if (!value || !signature || !same(signature, sign(value))) return false
  const [expiry] = value.split(':')
  return Number(expiry) > Date.now()
}
function setSession(res: Response, token: string, clear = false) {
  const secure = process.env.NODE_ENV !== 'development' ? '; Secure' : ''
  res.setHeader('Set-Cookie', `kostaf_admin=${token}; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=${clear ? 0 : 43200}${secure}`)
}
function validOrigin(req: Request) {
  const origin = req.headers.origin
  const host = req.headers.host
  try { return !origin || (typeof host === 'string' && new URL(origin).host === host) }
  catch { return false }
}
function safeUrl(value: unknown) {
  if (typeof value !== 'string' || value.length > 2000) return false
  try { return new URL(value).protocol === 'https:' } catch { return false }
}
async function body(req: Request) {
  if (req.body && typeof req.body === 'object') return req.body as Record<string, unknown>
  let raw = ''
  for await (const chunk of req) {
    raw += chunk.toString()
    if (raw.length > 3_000_000) throw new Error('Request too large')
  }
  return JSON.parse(raw || '{}') as Record<string, unknown>
}
function keyOf(value: unknown): Key | null { return value === 'recruitment' || value === 'publications' || value === 'studentCorner' || value === 'taxplore' ? value : null }
function string(value: unknown, max = 1500) { return typeof value === 'string' && value.length <= max }
function asset(value: unknown) { return string(value, 250) && /^\/assets\/[\w/.-]+\.(?:png|jpe?g|webp|svg)$/i.test(value as string) && !(value as string).includes('..') }
function localRoute(value: unknown) { return string(value, 120) && /^\/[a-z0-9/-]+$/i.test(value as string) }

async function getDocument(key: Key) {
  if (process.env.CMS_LOCAL_MODE === 'true' && process.env.NODE_ENV === 'development') {
    const raw = await readFile(join(process.cwd(), paths[key]), 'utf8')
    return { value: JSON.parse(raw), sha: createHmac('sha256', 'local').update(raw).digest('hex') }
  }
  const token = process.env.CMS_GITHUB_TOKEN
  if (!token) throw new Error('CMS_GITHUB_TOKEN is not configured')
  const response = await fetch(`https://api.github.com/repos/kostaf-fia-ui/kostaf-website/contents/${paths[key]}?ref=main`, { headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'kostaf-cms' }, cache: 'no-store' })
  if (!response.ok) throw new Error(`GitHub read failed (${response.status})`)
  const file = await response.json() as { content: string; sha: string }
  return { value: JSON.parse(Buffer.from(file.content.replace(/\s/g, ''), 'base64').toString('utf8')), sha: file.sha }
}

async function saveDocument(key: Key, value: unknown, sha: string) {
  const content = JSON.stringify(value, null, 2) + '\n'
  if (process.env.CMS_LOCAL_MODE === 'true' && process.env.NODE_ENV === 'development') {
    const current = await getDocument(key)
    if (current.sha !== sha) return false
    await writeFile(join(process.cwd(), paths[key]), content, 'utf8')
    return true
  }
  const token = process.env.CMS_GITHUB_TOKEN || ''
  const response = await fetch(`https://api.github.com/repos/kostaf-fia-ui/kostaf-website/contents/${paths[key]}`, { method: 'PUT', headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'kostaf-cms' }, body: JSON.stringify({ message: `Update ${key} from KOSTAF CMS`, content: Buffer.from(content).toString('base64'), sha, branch: 'main' }) })
  if (response.status === 409) return false
  if (!response.ok) throw new Error(`GitHub save failed (${response.status})`)
  return true
}

function validDocument(key: Key, value: unknown): boolean {
  if (!value || typeof value !== 'object') return false
  if (key === 'studentCorner') {
    const v = value as Record<string, unknown>
    const ids = ['knowledge-vault', 'tax-luthor', 'competition-assistance']
    const competition = v.competition as Record<string, unknown> | undefined
    const calendar = competition?.calendar as Record<string, unknown> | undefined
    const funding = competition?.funding as Record<string, unknown> | undefined
    const validProgram = (value: unknown) => {
      if (!value || typeof value !== 'object') return false
      const p = value as Record<string, unknown>
      return ['tagline', 'about', 'secretTitle', 'secretMessage', 'closingTitle', 'closingText', 'quote', 'quoteAuthor'].every((field) => string(p[field], 2500)) && safeUrl(p.ctaUrl) && ['benefits', 'audience'].every((field) => Array.isArray(p[field]) && (p[field] as unknown[]).length <= 20 && (p[field] as unknown[]).every((item) => string(item, 700))) && Array.isArray(p.faq) && p.faq.length <= 25 && p.faq.every((item: unknown) => item && typeof item === 'object' && string((item as Record<string, unknown>).q, 500) && string((item as Record<string, unknown>).a, 2500))
    }
    return string(v.heroDescription) && asset(v.heroImage) && string(v.heroImageAlt, 250) && string(v.heroCaption, 250) && string(v.quote, 500) && string(v.quoteAuthor, 200) && string(v.youtubeVideoId, 20) && /^[\w-]{0,20}$/.test(v.youtubeVideoId as string) && !!calendar && string(calendar.intro, 500) && safeUrl(calendar.recapUrl) && safeUrl(calendar.googleCalendarUrl) && !!funding && string(funding.hnGIntro, 2500) && (funding.hnGLogo === '' || asset(funding.hnGLogo)) && Array.isArray(funding.mechanism) && funding.mechanism.length <= 10 && funding.mechanism.every((item: unknown) => string(item, 1000)) && Array.isArray(funding.facultySteps) && funding.facultySteps.length <= 10 && funding.facultySteps.every((item: unknown) => string(item, 500)) && Array.isArray(funding.facultyLinks) && funding.facultyLinks.length <= 10 && funding.facultyLinks.every((item: unknown) => item && typeof item === 'object' && string((item as Record<string, unknown>).title, 200) && safeUrl((item as Record<string, unknown>).url)) && validProgram(competition?.top) && validProgram(competition?.esel) && Array.isArray(v.resources) && v.resources.length === 3 && v.resources.every((item: unknown, index: number) => {
      if (!item || typeof item !== 'object') return false
      const r = item as Record<string, unknown>
      return r.id === ids[index] && ['name', 'description', 'intro', 'photoAlt'].every((field) => string(r[field])) && string(r.photo, 200) && /^[\w.-]+\.(?:png|jpe?g|webp)$/i.test(r.photo as string) && Array.isArray(r.links) && r.links.length <= 12 && r.links.every((link: unknown) => {
        if (!link || typeof link !== 'object') return false
        const l = link as Record<string, unknown>
        return string(l.title, 250) && string(l.label, 250) && (safeUrl(l.url) || l.url === '#knowledge-vault')
      })
    })
  }
  if (key === 'taxplore') {
    const v = value as Record<string, unknown>
    return ['title', 'category', 'description'].every((field) => string(v[field])) && ['headerLogo', 'logo', 'welcomePoster', 'mainPoster', 'contactPoster'].every((field) => asset(v[field])) && Array.isArray(v.competitions) && v.competitions.length === 3 && v.competitions.every((item: unknown) => {
      if (!item || typeof item !== 'object') return false
      const c = item as Record<string, unknown>
      return string(c.name, 150) && asset(c.image) && localRoute(c.to) && string(c.className, 100)
    }) && Array.isArray(v.events) && v.events.length === 2 && v.events.every((item: unknown) => {
      if (!item || typeof item !== 'object') return false
      const e = item as Record<string, unknown>
      return string(e.name, 150) && asset(e.image) && localRoute(e.to)
    })
  }
  if (key === 'recruitment') {
    const v = value as Record<string, unknown>
    return ['status', 'intro', 'timelineIntro', 'resourcesIntro'].every((name) => typeof v[name] === 'string' && (v[name] as string).length < 1500) && safeUrl(v.bookletUrl) && Array.isArray(v.stages) && v.stages.length <= 12 && v.stages.every((step: unknown) => step && typeof step === 'object' && typeof (step as Record<string, unknown>).title === 'string' && typeof (step as Record<string, unknown>).date === 'string') && Array.isArray(v.resources) && v.resources.length <= 12 && v.resources.every((resource: unknown) => resource && typeof resource === 'object' && ['title', 'description', 'image', 'url', 'action'].every((name) => typeof (resource as Record<string, unknown>)[name] === 'string') && safeUrl((resource as Record<string, unknown>).url))
  }
  const v = value as Record<string, unknown>
  return ['fiscal', 'rujak'].every((name) => Array.isArray(v[name]) && (v[name] as unknown[]).length <= 150 && new Set((v[name] as Record<string, unknown>[]).map((item) => item?.volume)).size === (v[name] as unknown[]).length && (v[name] as unknown[]).every((item: unknown) => item && typeof item === 'object' && Number.isInteger((item as Record<string, unknown>).volume) && Number((item as Record<string, unknown>).volume) > 0 && ['title', 'authors', 'date'].every((field) => typeof (item as Record<string, unknown>)[field] === 'string' && ((item as Record<string, unknown>)[field] as string).length < 1000) && (!((item as Record<string, unknown>).fullDocument) || safeUrl((item as Record<string, unknown>).fullDocument)) && Array.isArray((item as Record<string, unknown>).body) && ((item as Record<string, unknown>).body as unknown[]).every((paragraph) => typeof paragraph === 'string')))
}

export default async function handler(req: Request, res: Response) {
  const url = new URL(req.url || '/api/admin', `http://${req.headers.host || 'localhost'}`)
  const action = url.searchParams.get('action')
  if (!validOrigin(req) && req.method !== 'GET') return json(res, 403, { error: 'Invalid origin' })
  if (!secret() || !process.env.CMS_ADMIN_PASSWORD) return json(res, 503, { error: 'CMS server secrets are not configured' })
  try {
    if (action === 'login' && req.method === 'POST') {
      const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'local').split(',')[0]
      const attempt = failures.get(ip)
      if (attempt && attempt.count >= 5 && attempt.until > Date.now()) return json(res, 429, { error: 'Too many attempts. Try again later.' })
      const input = await body(req)
      const user = String(input.username || '')
      const pass = String(input.password || '')
      if (!same(user, process.env.CMS_ADMIN_USERNAME || 'admin') || !same(pass, process.env.CMS_ADMIN_PASSWORD)) {
        failures.set(ip, { count: (attempt?.until || 0) > Date.now() ? (attempt?.count || 0) + 1 : 1, until: Date.now() + 15 * 60_000 })
        return json(res, 401, { error: 'Incorrect username or password' })
      }
      failures.delete(ip)
      const value = `${Date.now() + 43_200_000}:${randomBytes(12).toString('hex')}`
      setSession(res, `${value}.${sign(value)}`)
      return json(res, 200, { ok: true })
    }
    if (action === 'session' && req.method === 'GET') return json(res, 200, { authenticated: authenticated(req) })
    if (action === 'logout' && req.method === 'POST') { setSession(res, '', true); return json(res, 200, { ok: true }) }
    if (!authenticated(req)) return json(res, 401, { error: 'Please sign in' })
    const key = keyOf(url.searchParams.get('key'))
    if (!key) return json(res, 400, { error: 'Unknown content type' })
    if (action === 'content' && req.method === 'GET') return json(res, 200, await getDocument(key))
    if (action === 'content' && req.method === 'PUT') {
      const input = await body(req)
      if (typeof input.sha !== 'string' || !validDocument(key, input.value)) return json(res, 400, { error: 'Invalid content' })
      const saved = await saveDocument(key, input.value, input.sha)
      return json(res, saved ? 200 : 409, saved ? { ok: true } : { error: 'This content changed elsewhere. Reload before saving.' })
    }
    return json(res, 404, { error: 'Not found' })
  } catch (error) { return json(res, 500, { error: error instanceof Error ? error.message : 'Server error' }) }
}
