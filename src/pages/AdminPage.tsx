import { useEffect, useState } from 'react'
import recruitmentSeed from '../data/recruitmentContent.json'
import publicationSeed from '../data/publicationArticles.json'
import studentSeed from '../data/studentCornerContent.json'
import taxploreSeed from '../data/taxploreContent.json'
import { StudentCornerEditor, TaxploreEditor } from '../components/admin/AdminContentSections'
import '../styles/admin.css'

type Recruitment = typeof recruitmentSeed
type Article = { volume: number; title: string; authors: string; date: string; body: string[]; image?: string; headerImage?: string; fullDocument?: string }
type Publications = { fiscal: Article[]; rujak: Article[] }
type Section = 'recruitment' | 'fiscal' | 'rujak' | 'studentCorner' | 'taxplore'

async function api(action: string, options?: RequestInit, key?: string) {
  const response = await fetch(`/api/admin?action=${action}${key ? `&key=${key}` : ''}`, { credentials: 'same-origin', cache: 'no-store', ...options, headers: { 'Content-Type': 'application/json', ...options?.headers } })
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Request failed')
  return data
}

const blankArticle = (): Article => ({ volume: 1, title: '', authors: '', date: '', body: [''] })

export function AdminPage() {
  const [session, setSession] = useState<'loading' | 'login' | 'ready'>('loading')
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('')
  const [section, setSection] = useState<Section>('recruitment')
  const [recruitment, setRecruitment] = useState<Recruitment>(recruitmentSeed)
  const [publications, setPublications] = useState<Publications>(publicationSeed)
  const [studentCorner, setStudentCorner] = useState(studentSeed)
  const [taxplore, setTaxplore] = useState(taxploreSeed)
  const [shas, setShas] = useState({ recruitment: '', publications: '', studentCorner: '', taxplore: '' })
  const [selected, setSelected] = useState<number | null>(null)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => { void api('session').then((data) => setSession(data.authenticated ? 'ready' : 'login')).catch((error) => { setNotice(error.message); setSession('login') }) }, [])
  useEffect(() => {
    if (session !== 'ready') return
    void Promise.all(['recruitment', 'publications', 'studentCorner', 'taxplore'].map((key) => api('content', undefined, key))).then(([a, b, c, d]) => {
      setRecruitment(a.value); setPublications(b.value); setStudentCorner(c.value); setTaxplore(d.value); setShas({ recruitment: a.sha, publications: b.sha, studentCorner: c.sha, taxplore: d.sha })
    }).catch((error) => setNotice(error.message))
  }, [session])

  async function login(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setNotice('')
    try { await api('login', { method: 'POST', body: JSON.stringify({ username, password }) }); setPassword(''); setSession('ready') }
    catch (error) { setNotice((error as Error).message) }
    finally { setBusy(false) }
  }

  async function save() {
    setBusy(true); setNotice('')
    const key = section === 'fiscal' || section === 'rujak' ? 'publications' : section
    const value = key === 'recruitment' ? recruitment : key === 'studentCorner' ? studentCorner : key === 'taxplore' ? taxplore : publications
    try {
      await api('content', { method: 'PUT', body: JSON.stringify({ value, sha: shas[key] }) }, key)
      const latest = await api('content', undefined, key)
      setShas((current) => ({ ...current, [key]: latest.sha }))
      setNotice('Saved. The public site will update after the new deployment finishes.')
    } catch (error) { setNotice((error as Error).message) }
    finally { setBusy(false) }
  }

  async function logout() { await api('logout', { method: 'POST' }); setSession('login'); setPassword(''); setNotice('') }
  const articles = section === 'fiscal' || section === 'rujak' ? publications[section] : []
  const article = selected === null ? null : articles.find((item) => item.volume === selected)
  function updateArticle(next: Article) { if (section !== 'fiscal' && section !== 'rujak') return; setPublications((current) => ({ ...current, [section]: current[section].map((item) => item.volume === selected ? next : item) })) }
  function newArticle() { if (section !== 'fiscal' && section !== 'rujak') return; const next = blankArticle(); next.volume = Math.max(0, ...articles.map((item) => item.volume)) + 1; setPublications((current) => ({ ...current, [section]: [next, ...current[section]] })); setSelected(next.volume) }
  function removeArticle() { if (!article || (section !== 'fiscal' && section !== 'rujak') || !window.confirm(`Delete volume ${article.volume}?`)) return; setPublications((current) => ({ ...current, [section]: current[section].filter((item) => item.volume !== article.volume) })); setSelected(null) }

  if (session === 'loading') return <main className="admin-login"><p>Checking admin session…</p></main>
  if (session === 'login') return <main className="admin-login"><div className="admin-login-panel"><a href="/" className="admin-brand"><img src="/assets/home/logo.png" alt="" /> KOSTAF FIA UI</a><span className="admin-label">CONTENT STUDIO</span><h1>Welcome back.</h1><p>Sign in to manage KOSTAF website content.</p><form onSubmit={login}><label>Username<input autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} required /></label><label>Password<input autoComplete="current-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label><button disabled={busy} type="submit">{busy ? 'Signing in…' : 'Sign in'}</button></form>{notice && <p className="admin-notice" role="alert">{notice}</p>}</div><div className="admin-login-art"><img src="/assets/home/flower.png" alt="" /><span>Ideas live here.</span></div></main>

  return <main className="admin-app"><aside className="admin-sidebar"><a className="admin-brand" href="/"><img src="/assets/home/logo.png" alt="" /> KOSTAF FIA UI</a><p>CONTENT STUDIO</p><nav aria-label="Content sections"><button className={section === 'recruitment' ? 'active' : ''} onClick={() => { setSection('recruitment'); setSelected(null); setNotice('') }}>Recruitment</button><button className={section === 'fiscal' ? 'active' : ''} onClick={() => { setSection('fiscal'); setSelected(null); setNotice('') }}>Fiscal’s Lab <span>{publications.fiscal.length}</span></button><button className={section === 'rujak' ? 'active' : ''} onClick={() => { setSection('rujak'); setSelected(null); setNotice('') }}>RUJAK <span>{publications.rujak.length}</span></button><button className={section === 'studentCorner' ? 'active' : ''} onClick={() => { setSection('studentCorner'); setSelected(null); setNotice('') }}>Student Corner</button><button className={section === 'taxplore' ? 'active' : ''} onClick={() => { setSection('taxplore'); setSelected(null); setNotice('') }}>Taxplore UI</button></nav><div className="admin-sidebar-bottom"><a href="/" target="_blank" rel="noreferrer">View website ↗</a><button onClick={() => void logout()}>Sign out</button></div></aside>
    <div className="admin-main"><header className="admin-topbar"><span>Website / {section === 'recruitment' ? 'Recruitment' : section === 'fiscal' ? 'Fiscal’s Lab' : section === 'rujak' ? 'RUJAK' : section === 'studentCorner' ? 'Student Corner' : 'Taxplore UI'}</span><button disabled={busy || !shas[section === 'fiscal' || section === 'rujak' ? 'publications' : section]} onClick={() => void save()}>{busy ? 'Saving…' : 'Publish changes'}</button></header>{notice && <div className="admin-message" role="status">{notice}</div>}
      {section === 'recruitment' ? <div className="admin-workspace"><div className="admin-heading"><span>PAGE CONTENT</span><h1>Recruitment</h1><p>Edit the text, dates, and links. The original KOSTAF artwork stays in place.</p></div><div className="admin-panel"><h2>Hero & introduction</h2><label>Status<input value={recruitment.status} onChange={(e) => setRecruitment({ ...recruitment, status: e.target.value })} /></label><label>Introduction<textarea value={recruitment.intro} onChange={(e) => setRecruitment({ ...recruitment, intro: e.target.value })} /></label><label>Booklet URL<input type="url" value={recruitment.bookletUrl} onChange={(e) => setRecruitment({ ...recruitment, bookletUrl: e.target.value })} /></label></div><div className="admin-panel"><h2>Timeline</h2><label>Introduction<input value={recruitment.timelineIntro} onChange={(e) => setRecruitment({ ...recruitment, timelineIntro: e.target.value })} /></label><div className="admin-mini-grid">{recruitment.stages.map((stage, index) => <div key={index}><strong>Step {index + 1}</strong><label>Title<input value={stage.title} onChange={(e) => setRecruitment({ ...recruitment, stages: recruitment.stages.map((item, i) => i === index ? { ...item, title: e.target.value } : item) })} /></label><label>Date<input value={stage.date} onChange={(e) => setRecruitment({ ...recruitment, stages: recruitment.stages.map((item, i) => i === index ? { ...item, date: e.target.value } : item) })} /></label></div>)}</div></div><div className="admin-panel"><h2>Resources</h2><label>Introduction<textarea value={recruitment.resourcesIntro} onChange={(e) => setRecruitment({ ...recruitment, resourcesIntro: e.target.value })} /></label>{recruitment.resources.map((resource, index) => <div className="admin-resource-editor" key={index}><strong>{resource.title}</strong>{(['title', 'description', 'url', 'action'] as const).map((field) => <label key={field}>{field}<input value={resource[field]} onChange={(e) => setRecruitment({ ...recruitment, resources: recruitment.resources.map((item, i) => i === index ? { ...item, [field]: e.target.value } : item) })} /></label>)}</div>)}</div></div> : section === 'studentCorner' ? <StudentCornerEditor value={studentCorner} onChange={setStudentCorner} /> : section === 'taxplore' ? <TaxploreEditor value={taxplore} onChange={setTaxplore} /> : <div className="admin-workspace"><div className="admin-heading"><span>PUBLICATION ARCHIVE</span><h1>{section === 'fiscal' ? 'Fiscal’s Lab' : 'RUJAK'}</h1><p>Choose an article to edit, or create a new volume.</p></div><div className="admin-article-layout"><div className="admin-article-list"><button onClick={newArticle}>+ New article</button>{articles.map((item) => <button className={item.volume === selected ? 'active' : ''} key={item.volume} onClick={() => setSelected(item.volume)}><small>VOL. {item.volume}</small><strong>{item.title || 'Untitled article'}</strong></button>)}</div>{article ? <div className="admin-panel admin-article-editor"><div className="admin-editor-heading"><h2>Volume {article.volume}</h2><button onClick={removeArticle}>Delete article</button></div><label>Volume<input type="number" min="1" value={article.volume} onChange={(e) => { const volume = Number(e.target.value); updateArticle({ ...article, volume }); setSelected(volume) }} /></label><label>Title<input value={article.title} onChange={(e) => updateArticle({ ...article, title: e.target.value })} /></label><label>Authors<input value={article.authors} onChange={(e) => updateArticle({ ...article, authors: e.target.value })} /></label><label>Date<input value={article.date} onChange={(e) => updateArticle({ ...article, date: e.target.value })} /></label><label>Body <small>Separate paragraphs with a blank line</small><textarea rows={14} value={article.body.join('\n\n')} onChange={(e) => updateArticle({ ...article, body: e.target.value.split(/\n\s*\n/).filter(Boolean) })} /></label><label>Cover image path<input value={article.image || ''} onChange={(e) => updateArticle({ ...article, image: e.target.value })} placeholder="/assets/publications/…" /></label><label>Header image path<input value={article.headerImage || ''} onChange={(e) => updateArticle({ ...article, headerImage: e.target.value })} /></label><label>Full document URL<input value={article.fullDocument || ''} onChange={(e) => updateArticle({ ...article, fullDocument: e.target.value })} /></label></div> : <div className="admin-panel admin-empty">Select an article from the list to edit it.</div>}</div></div>}
    </div></main>
}
