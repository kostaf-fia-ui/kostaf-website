import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { assets } from '../data/home'
import { fiscalIssues, rujakIssues, type PublicationIssue } from '../data/publicationIssues'
import '../styles/publication-series.css'

function IssueCard({ issue, kind, featured = false }: { issue: PublicationIssue; kind: 'fiscal' | 'rujak'; featured?: boolean }) {
  return (
    <details className={`pub-issue ${featured ? 'pub-issue-featured' : ''}`}>
      <summary>
        <span className="pub-issue-top"><span>VOL. {issue.volume}</span><span>{issue.topic}</span></span>
        <span className="pub-issue-title">{issue.title}</span>
        <span className="pub-issue-bottom"><span>{issue.date}</span><span className="pub-issue-toggle" aria-hidden="true">+</span></span>
      </summary>
      <div className="pub-issue-detail">
        <p>{issue.summary}</p>
        <small>By {issue.authors}</small>
        <span className="pub-issue-detail-end">{kind === 'fiscal' ? 'Fiscal’s Lab' : 'RUJAK'} / KOSTAF FIA UI</span>
      </div>
    </details>
  )
}

export function PublicationSeriesPage({ kind }: { kind: 'fiscal' | 'rujak' }) {
  const [topic, setTopic] = useState('All')
  const isFiscal = kind === 'fiscal'
  const issues = isFiscal ? fiscalIssues : rujakIssues
  const topics = useMemo(() => ['All', ...new Set(issues.map((issue) => issue.topic))], [issues])
  const visible = topic === 'All' ? issues : issues.filter((issue) => issue.topic === topic)
  const name = isFiscal ? 'Fiscal’s Lab' : 'RUJAK'

  return (
    <div className={`pub-page pub-${kind}`}>
      <section className="pub-hero">
        <div className="home-wrap pub-hero-inner">
          <div className="pub-hero-copy">
            <Link to="/tax-update" className="pub-back">← All Tax Updates</Link>
            <div className="pub-hero-heading">
              <span className="pub-hero-index">KOSTAF PUBLICATIONS / {isFiscal ? '01' : '03'}</span>
              <h1>{isFiscal ? <>Fiscal’s <em>Lab.</em></> : <>RU<em>JAK.</em></>}</h1>
              <p>{isFiscal ? 'A space to question, research, and write about the fiscal ideas shaping our world.' : 'Rilis Isu Pajak. Timely tax issues, fresh perspectives, and the questions worth asking next.'}</p>
              <a className="pub-hero-jump" href="#issues">Explore the issues <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="pub-hero-visual">
            <div className="pub-hero-frame">
              <img src={`${assets}/${isFiscal ? 'fiscals' : 'rujak'}.webp`} alt={`${name} publication cover`} fetchPriority="high" />
            </div>
            <span className="pub-hero-sticker">{isFiscal ? 'IDEAS IN PROGRESS' : 'WHAT’S THE ISSUE?'}</span>
            <img className="pub-hero-flower" src={`${assets}/flower.png`} alt="" />
          </div>
        </div>
        <div className="pub-hero-edge" aria-hidden="true">{isFiscal ? 'READ / THINK / WRITE' : 'READ / QUESTION / DISCUSS'}</div>
      </section>

      <section className="pub-intro">
        <div className="home-wrap pub-intro-inner">
          <span className="pub-intro-marker">{isFiscal ? 'THE LAB NOTE' : 'THE ISSUE FILE'}</span>
          <p>{isFiscal ? <>Good questions lead somewhere. <em>Follow the thinking.</em></> : <>Tax is never just a number. <em>Look closer.</em></>}</p>
          <span className="pub-intro-count">{issues.length} selected issues<br />from the KOSTAF archive</span>
        </div>
      </section>

      <section id="issues" className="pub-archive">
        <div className="home-wrap">
          <div className="pub-archive-heading">
            <div><span className="pub-section-kicker">THE ARCHIVE</span><h2>{isFiscal ? <>Open the <em>notebook.</em></> : <>Pick an <em>issue.</em></>}</h2></div>
            <p>{isFiscal ? 'Research, analysis, and student perspectives on fiscal policy.' : 'From everyday essentials to the future of tax policy.'}</p>
          </div>
          <div className="pub-filters" role="group" aria-label="Filter issues by topic">
            {topics.map((item) => <button key={item} type="button" className={topic === item ? 'is-active' : ''} onClick={() => setTopic(item)} aria-pressed={topic === item}>{item}</button>)}
          </div>
          <div className="pub-issues" aria-live="polite">
            {visible.map((issue, index) => <IssueCard key={issue.volume} issue={issue} kind={kind} featured={topic === 'All' && index === 0} />)}
          </div>
          <div className="pub-archive-end"><span>More ideas are always in the making.</span><Link to="/tax-update">Explore all Tax Updates ↗</Link></div>
        </div>
      </section>
    </div>
  )
}
