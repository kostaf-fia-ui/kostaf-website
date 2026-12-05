import recruitment from '../data/recruitmentContent.json'
import '../styles/recruitment.css'

const base = '/assets/recruitment'

export function RecruitmentPage() {
  return <main className="recruitment-page">
    <section className="recruitment-hero" aria-labelledby="recruitment-title">
      <img className="recruitment-hero-flower recruitment-hero-flower-left" src={`${base}/flower-a.png`} alt="" />
      <img className="recruitment-hero-flower recruitment-hero-flower-right" src={`${base}/flower-c.png`} alt="" />
      <div className="home-wrap recruitment-hero-content">
        <span className="recruitment-status">KOSTAF FIA UI · Recruitment 2026</span>
        <h1 id="recruitment-title"><span className="sr-only">We're Hiring Associates!</span><img src={`${base}/wordmark.png`} alt="" /></h1>
        <div className="recruitment-hero-bottom"><p>{recruitment.intro}</p><a href={recruitment.bookletUrl} target="_blank" rel="noopener noreferrer">Explore the 2026 booklet <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>

    <section className="recruitment-timeline" aria-labelledby="recruitment-timeline-title">
      <div className="home-wrap">
        <div className="recruitment-timeline-heading"><h2 id="recruitment-timeline-title"><img src={`${base}/heading.png`} alt="Recruitment Timeline" /></h2><p>{recruitment.timelineIntro}</p></div>
        <img className="recruitment-timeline-art" src={`${base}/timeline-art.png`} alt="Open Registration 10–16 April; Interview Session 11–17 April; Fiscussion 14 April; Leaderless Group Discussion 18 April; Announcement 22 April; Welcoming Staff 25 April 2026" />
        <ol className="recruitment-timeline-mobile">{recruitment.stages.map((stage, i) => <li key={stage.title}><span>0{i + 1}</span><strong>{stage.title}</strong><time>{stage.date}</time></li>)}</ol>
      </div>
      <img className="recruitment-timeline-flower" src={`${base}/flower-b.png`} alt="" />
    </section>

    <section className="recruitment-resources" aria-labelledby="recruitment-resources-title">
      <div className="home-wrap">
        <div className="recruitment-resources-head"><div><span>YOUR STARTING POINT</span><h2 id="recruitment-resources-title">Everything you<br />need to <em>get started.</em></h2></div><p>{recruitment.resourcesIntro}</p></div>
        <div className="recruitment-resource-grid">{recruitment.resources.map((resource, i) => <a className="recruitment-resource" key={resource.title} href={resource.url} target="_blank" rel="noopener noreferrer"><span className="recruitment-resource-index">0{i + 1} <span aria-hidden="true">↗</span></span><img src={`${base}/${resource.image}`} alt="" /><div className="recruitment-resource-text"><h3>{resource.title}</h3><p>{resource.description}</p><strong>{resource.action} <span aria-hidden="true">↗</span></strong></div></a>)}</div>
      </div>
      <img className="recruitment-resources-flower" src={`${base}/flower-a.png`} alt="" />
    </section>

    <section className="recruitment-close"><div className="home-wrap recruitment-close-inner"><div><span>YOUR NEXT CHAPTER</span><h2><span className="sr-only">Elevate Your Potential</span><img src={`${base}/elevate.png`} alt="" /></h2><img className="recruitment-joining" src={`${base}/joining.png`} alt="by Joining KOSTAF 2026" /><a href="/about-us-2026">Meet KOSTAF <span aria-hidden="true">↗</span></a></div><div className="recruitment-close-photo"><img src={`${base}/team.webp`} alt="Two Fiscal Administration students wearing KOSTAF jackets on campus" /><img className="recruitment-close-flower" src={`${base}/flower-b.png`} alt="" /></div></div></section>
  </main>
}
