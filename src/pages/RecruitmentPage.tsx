import '../styles/recruitment.css'

const base = '/assets/recruitment'

const stages = [
  { title: 'Open registration', date: '10–16 April 2026' },
  { title: 'Interview session', date: '11–17 April 2026' },
  { title: 'Fiscussion', date: '14 April 2026' },
  { title: 'Leaderless group discussion', date: '18 April 2026' },
  { title: 'Announcement', date: '22 April 2026' },
  { title: 'Welcoming staff', date: '25 April 2026' },
]

const resources = [
  { title: 'Terms & Conditions', description: 'Requirements and selection details', image: 'terms.png', url: 'https://drive.google.com/drive/folders/1MdZfg3IqJaJqihfndZRXxPI1R07GrVFW?usp=sharing', action: 'Read the terms' },
  { title: 'Recruitment Form', description: 'Application document for the 2026 intake', image: 'form.png', url: 'https://docs.google.com/document/d/1Y_TYVm67KI1ICqzPfckmLwbChli9FTmg/edit?usp=sharing&ouid=105037079750114874519&rtpof=true&sd=true', action: 'View the form' },
  { title: 'Submission Form', description: 'The original submission form', image: 'submission.png', url: 'https://docs.google.com/forms/d/e/1FAIpQLScinUEsoSCpGPQpqLvahRf3gLInmNnxP2K8JQNC-IrKHDYP3A/viewform', action: 'View submission' },
]

export function RecruitmentPage() {
  return <main className="recruitment-page">
    <section className="recruitment-hero" aria-labelledby="recruitment-title">
      <img className="recruitment-hero-flower recruitment-hero-flower-left" src={`${base}/flower-a.png`} alt="" />
      <img className="recruitment-hero-flower recruitment-hero-flower-right" src={`${base}/flower-c.png`} alt="" />
      <div className="home-wrap recruitment-hero-content">
        <span className="recruitment-status">KOSTAF FIA UI · Recruitment 2026</span>
        <h1 id="recruitment-title"><span className="sr-only">We're Hiring Associates!</span><img src={`${base}/wordmark.png`} alt="" /></h1>
        <div className="recruitment-hero-bottom"><p>Curious minds. New perspectives.<br />A place to grow together.</p><a href="https://canva.link/o55sli1tzhazyrs" target="_blank" rel="noopener noreferrer">Explore the 2026 booklet <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>

    <section className="recruitment-timeline" aria-labelledby="recruitment-timeline-title">
      <div className="home-wrap">
        <div className="recruitment-timeline-heading"><h2 id="recruitment-timeline-title"><img src={`${base}/heading.png`} alt="Recruitment Timeline" /></h2><p>Six steps from application to your first day with KOSTAF.</p></div>
        <img className="recruitment-timeline-art" src={`${base}/timeline-art.png`} alt="Open Registration 10–16 April; Interview Session 11–17 April; Fiscussion 14 April; Leaderless Group Discussion 18 April; Announcement 22 April; Welcoming Staff 25 April 2026" />
        <ol className="recruitment-timeline-mobile">{stages.map((stage, i) => <li key={stage.title}><span>0{i + 1}</span><strong>{stage.title}</strong><time>{stage.date}</time></li>)}</ol>
      </div>
      <img className="recruitment-timeline-flower" src={`${base}/flower-b.png`} alt="" />
    </section>

    <section className="recruitment-resources" aria-labelledby="recruitment-resources-title">
      <div className="home-wrap">
        <div className="recruitment-resources-head"><div><span>YOUR STARTING POINT</span><h2 id="recruitment-resources-title">Everything you<br />need to <em>get started.</em></h2></div><p>Explore the original recruitment materials. The 2026 selection has ended, but its resources remain here for reference.</p></div>
        <div className="recruitment-resource-grid">{resources.map((resource, i) => <a className="recruitment-resource" key={resource.title} href={resource.url} target="_blank" rel="noopener noreferrer"><span className="recruitment-resource-index">0{i + 1} <span aria-hidden="true">↗</span></span><img src={`${base}/${resource.image}`} alt="" /><div className="recruitment-resource-text"><h3>{resource.title}</h3><p>{resource.description}</p><strong>{resource.action} <span aria-hidden="true">↗</span></strong></div></a>)}</div>
      </div>
      <img className="recruitment-resources-flower" src={`${base}/flower-a.png`} alt="" />
    </section>

    <section className="recruitment-close"><div className="home-wrap recruitment-close-inner"><div><span>YOUR NEXT CHAPTER</span><h2><span className="sr-only">Elevate Your Potential</span><img src={`${base}/elevate.png`} alt="" /></h2><img className="recruitment-joining" src={`${base}/joining.png`} alt="by Joining KOSTAF 2026" /><a href="/about-us-2026">Meet KOSTAF <span aria-hidden="true">↗</span></a></div><div className="recruitment-close-photo"><img src={`${base}/team.webp`} alt="Two Fiscal Administration students wearing KOSTAF jackets on campus" /><img className="recruitment-close-flower" src={`${base}/flower-b.png`} alt="" /></div></div></section>
  </main>
}
