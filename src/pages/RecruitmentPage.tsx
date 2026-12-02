import '../styles/recruitment.css'

const steps = [
  { name: 'Open registration', date: '10–16 April 2026' },
  { name: 'Interview session', date: '11–17 April 2026' },
  { name: 'Fiscussion', date: '14 April 2026' },
  { name: 'Leaderless group discussion', date: '18 April 2026' },
  { name: 'Announcement', date: '22 April 2026' },
  { name: 'Welcoming staff', date: '25 April 2026' },
]

const resources = [
  { number: '01', title: 'Terms & conditions', detail: 'Read the requirements and selection details.', image: '/assets/recruitment/terms.webp', url: 'https://drive.google.com/drive/folders/1MdZfg3IqJaJqihfndZRXxPI1R07GrVFW?usp=sharing', action: 'View requirements' },
  { number: '02', title: 'Recruitment form', detail: 'The application document used for the 2026 intake.', image: '/assets/recruitment/form.webp', url: 'https://docs.google.com/document/d/1Y_TYVm67KI1ICqzPfckmLwbChli9FTmg/edit?usp=sharing&ouid=105037079750114874519&rtpof=true&sd=true', action: 'View form' },
  { number: '03', title: 'Submission form', detail: 'The original submission link for the 2026 intake.', image: '/assets/recruitment/submission.webp', url: 'https://docs.google.com/forms/d/e/1FAIpQLScinUEsoSCpGPQpqLvahRf3gLInmNnxP2K8JQNC-IrKHDYP3A/viewform', action: 'View submission' },
]

export function RecruitmentPage() {
  return <main className="recruitment-page">
    <section className="recruitment-hero" aria-labelledby="recruitment-title">
      <div className="home-wrap recruitment-hero-content">
        <span className="recruitment-eyebrow">KOSTAF FIA UI · 2026 recruitment archive</span>
        <h1 id="recruitment-title">Find your place.<br /><em>Grow together.</em></h1>
        <p>A look back at the journey to join KOSTAF FIA UI as an associate in 2026.</p>
        <a className="recruitment-hero-link" href="https://canva.link/o55sli1tzhazyrs" target="_blank" rel="noopener noreferrer">Explore the 2026 booklet <span aria-hidden="true">↗</span></a>
      </div>
      <span className="recruitment-hero-year" aria-hidden="true">2026</span>
    </section>

    <section className="recruitment-timeline" aria-labelledby="recruitment-timeline-title">
      <div className="home-wrap">
        <div className="recruitment-section-heading"><span>01 / THE JOURNEY</span><h2 id="recruitment-timeline-title">From first hello<br />to <em>welcome aboard.</em></h2><p>The six milestones of the 2026 associate selection.</p></div>
        <ol className="recruitment-steps">{steps.map((step, index) => <li key={step.name}><span className="recruitment-step-number">0{index + 1}</span><span className="recruitment-step-dot" aria-hidden="true" /><strong>{step.name}</strong><time>{step.date}</time></li>)}</ol>
      </div>
    </section>

    <section className="recruitment-resources" aria-labelledby="recruitment-resources-title">
      <div className="home-wrap">
        <div className="recruitment-resources-intro"><div><span>02 / THE DETAILS</span><h2 id="recruitment-resources-title">Everything in<br /><em>one place.</em></h2></div><p>Browse the original materials from the 2026 recruitment process. This intake has ended; the links are kept here as a record.</p></div>
        <div className="recruitment-resource-grid">{resources.map((resource) => <a className="recruitment-resource" key={resource.title} href={resource.url} target="_blank" rel="noopener noreferrer"><div className="recruitment-resource-top"><span>{resource.number} / 03</span><span aria-hidden="true">↗</span></div><div className="recruitment-resource-art"><img src={resource.image} alt="" /></div><div className="recruitment-resource-copy"><h3>{resource.title}</h3><p>{resource.detail}</p><span>{resource.action} <span aria-hidden="true">↗</span></span></div></a>)}</div>
      </div>
    </section>

    <section className="recruitment-close"><div className="home-wrap recruitment-close-inner"><div><span>KOSTAF FIA UI</span><h2>Where people<br /><em>move ideas forward.</em></h2><a href="/about-us-2026">Get to know us <span aria-hidden="true">↗</span></a></div><img src="/assets/recruitment/team.webp" alt="Two Fiscal Administration students wearing KOSTAF jackets on campus" /></div></section>
  </main>
}
