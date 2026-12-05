import { useState } from 'react'
import { studentCornerContent, studentResources } from '../../data/studentCorner'
import '../../styles/student-corner-details.css'

const links = [
  { id: 'competition-calendar', title: 'Competition Calendar', number: '01' },
  { id: 'competition-funding', title: 'Competition Funding', number: '02' },
  { id: 'tax-olympiad-preparation', title: 'Tax Olympiad Preparation', number: '03' },
  { id: 'essay-skill-enhancement-lab', title: 'Essay Skill Enhancement Lab', number: '04' },
]

function ResourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return href ? <a className="student-detail-link" href={href} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true">↗</span></a> : <span className="student-detail-link is-pending">{children}<small>Coming soon</small></span>
}

function MonthCalendar() {
  const now = new Date()
  const [month, setMonth] = useState(new Date(now.getFullYear(), now.getMonth(), 1))
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const first = (month.getDay() + 6) % 7
  const cells = [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)]
  return <div className="student-calendar" aria-label={`Calendar for ${month.toLocaleString('en', { month: 'long', year: 'numeric' })}`}>
    <div className="student-calendar-heading"><button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} aria-label="Previous month">←</button><strong>{month.toLocaleString('en', { month: 'long', year: 'numeric' })}</strong><button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} aria-label="Next month">→</button></div>
    <div className="student-calendar-grid">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <b key={day}>{day}</b>)}{cells.map((day, index) => <span className={day === now.getDate() && month.getMonth() === now.getMonth() && month.getFullYear() === now.getFullYear() ? 'is-today' : ''} key={index}>{day}</span>)}</div>
    <small>Use the calendar link for competition schedules and updates.</small>
  </div>
}

type Program = typeof studentCornerContent.competition.top

function SecretIcon({ variant }: { variant: 'top' | 'esel' }) {
  return <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
    {variant === 'top' ? <path d="M8 24h27l7 8h30v35H8z" fill="#9BDAF1" stroke="#fff" strokeWidth="3" strokeLinejoin="round" /> : <path d="M22 10h36v60H22z" fill="#B9AAEA" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />}
    <rect x="31" y="42" width="18" height="17" rx="3" fill="#173D78" stroke="#fff" strokeWidth="2" />
    <path d="M35 42v-5a5 5 0 0 1 10 0v5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    {variant === 'esel' && <circle cx="53" cy="40" r="2" fill="#fff" />}
  </svg>
}

function ProgramSection({ id, title, program, variant }: { id: string; title: string; program: Program; variant: 'top' | 'esel' }) {
  const [open, setOpen] = useState(false)
  return <section className={`student-program student-program-${variant}`} id={id} aria-labelledby={`${id}-title`}>
    <div className="home-wrap">
      <div className="student-program-intro"><span>{variant === 'top' ? 'TRAIN FOR THE PODIUM' : 'WRITE YOUR NEXT CHAPTER'}</span><h2 id={`${id}-title`}>{title}</h2><p>{program.tagline}</p></div>
      <div className="student-program-blocks">
        <article><span>THE PROGRAM</span><h3>About {variant === 'top' ? 'TOP' : 'ESEL'}</h3><p>{program.about}</p></article>
        <article><span>YOUR PATH</span><h3>{variant === 'top' ? 'The Champion Package' : 'Unlock Exclusive Benefits'}</h3><ul>{program.benefits.map((item) => <li key={item}>{item}</li>)}</ul></article>
        <article><span>YOUR PLACE</span><h3>Who should join?</h3><ul>{program.audience.map((item) => <li key={item}>{item}</li>)}</ul></article>
      </div>
      <button className="student-secret" onClick={() => setOpen(true)}><span className="student-secret-icon"><SecretIcon variant={variant} /></span><span><strong>{program.secretTitle}</strong><small>Open to see what is inside</small></span><b aria-hidden="true">→</b></button>
      <div className="student-program-faq"><div><span>BEFORE YOU BEGIN</span><h3>Good questions.<br /><em>Clear answers.</em></h3></div><div>{program.faq.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div>
      <div className="student-program-closing"><div><h3>{program.closingTitle}</h3><p>{program.closingText}</p>{variant === 'top' && <blockquote>"{program.quote}" <cite>— {program.quoteAuthor}</cite></blockquote>}</div><ResourceLink href={program.ctaUrl}>{variant === 'top' ? 'Register for TOP Now' : 'Join ESEL Now'}</ResourceLink></div>
    </div>
    {open && <div className="student-secret-overlay" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false) }}><div className={`student-secret-dialog student-secret-dialog-${variant}`} role="dialog" aria-modal="true" aria-label={program.secretTitle}><button className="student-dialog-close" onClick={() => setOpen(false)} aria-label="Close">×</button><div className="student-secret-dialog-art"><SecretIcon variant={variant} /><img src="/assets/home/flower.png" alt="" /></div><div className="student-secret-dialog-copy"><span>{program.secretTitle}</span><h3>{variant === 'top' ? 'Oops! Access Denied!' : 'Access Restricted'}</h3><p>{program.secretMessage}</p><ResourceLink href={program.ctaUrl}>{variant === 'top' ? 'Get My Key Now' : 'Get My Key & Open the Door'}</ResourceLink></div></div></div>}
  </section>
}

export function StudentCornerDetails() {
  const { calendar, funding, top, esel } = studentCornerContent.competition
  const resource = studentResources.find(({ id }) => id === 'competition-assistance')!
  return <div className="student-detail-flow">
    <section className="student-assistance-intro" id="competition-assistance"><div className="home-wrap student-assistance-layout"><div><span>YOUR NEXT MOVE STARTS HERE</span><h2>{resource.name}</h2><p>{resource.intro}</p></div><img src={`/assets/home/${resource.photo}`} alt={resource.photoAlt} loading="lazy" /></div><nav className="home-wrap student-assistance-nav" aria-label="Competition Assistance sections">{links.map((item) => <a href={`#${item.id}`} key={item.id}><small>{item.number}</small><strong>{item.title}</strong><span>↗</span></a>)}</nav></section>
    <section className="student-calendar-section" id="competition-calendar"><div className="home-wrap student-split"><div><span className="student-detail-eyebrow">KEEP TRACK</span><h2>Competition<br /><em>Calendar</em></h2><p>{calendar.intro}</p><div className="student-detail-actions"><ResourceLink href={calendar.recapUrl}>Competition Calendar Recap</ResourceLink><ResourceLink href={calendar.googleCalendarUrl}>Comcal Google Calendar</ResourceLink></div></div><MonthCalendar /></div></section>
    <section className="student-funding-section" id="competition-funding"><div className="home-wrap"><span className="student-detail-eyebrow">YOUR SUPPORT SYSTEM</span><h2>Competition <em>Funding</em></h2><div className="student-funding-grid"><article className="student-hng"><div className="student-funding-top"><span>DANA ABADI</span>{funding.hnGLogo && <img src={funding.hnGLogo} alt="HnG logo" />}</div><h3>HnG × Training & Coaching</h3><p>{funding.hnGIntro}</p><h4>Mekanisme Dana Abadi HnG</h4><ol>{funding.mechanism.map((item) => <li key={item}>{item}</li>)}</ol></article><article className="student-faculty"><span>FACULTY SUPPORT</span><h3>Funding through FIA UI</h3><p>Check the official SOP and application materials before submitting a request.</p><div className="student-faculty-steps">{funding.facultySteps.map((item, i) => <div key={item}><b>{String(i + 1).padStart(2, '0')}</b><span>{item}</span></div>)}</div><div className="student-detail-actions">{funding.facultyLinks.map((item) => <ResourceLink key={item.title} href={item.url}>{item.title}</ResourceLink>)}</div></article></div></div></section>
    <ProgramSection id="tax-olympiad-preparation" title="Tax Olympiad Preparation" program={top} variant="top" />
    <ProgramSection id="essay-skill-enhancement-lab" title="Essay Skill Enhancement Lab" program={esel} variant="esel" />
  </div>
}
