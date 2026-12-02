import { Link } from 'react-router'
import { assets, publications } from '../data/home'
import '../styles/tax-update.css'

const descriptions = [
  'Fresh perspectives and thoughtful writing on fiscal issues from KOSTAF.',
  'Tax facts and figures, made easier to understand.',
  'Timely perspectives on the tax issues shaping the conversation.',
  'Tax stories and explainers brought to life through motion.',
]

export function TaxUpdatePage() {
  return (
    <div className="tax-update-page">
      <section className="tax-update-hero" aria-labelledby="tax-update-title">
        <div className="home-wrap tax-update-hero-inner">
          <div className="tax-update-hero-copy">
            <h1 id="tax-update-title">Tax <em>Update.</em></h1>
            <p>Ideas, numbers, and tax issues from different perspectives. Find the series that sparks your curiosity.</p>
            <a href="#tax-update-series" className="tax-update-jump">Explore the series <span aria-hidden="true">↓</span></a>
          </div>
          <div className="tax-update-hero-art" aria-hidden="true">
            <img className="tax-update-art-main" src="/assets/programs/tax-seminar/gallery-02.jpg" alt="" />
            <img className="tax-update-art-flower" src={`${assets}/flower.png`} alt="" />
            <span className="tax-update-photo-note">Ideas worth sharing <span aria-hidden="true">✳</span> KOSTAF FIA UI</span>
          </div>
        </div>
        <img className="tax-update-hero-flower" src={`${assets}/flower.png`} alt="" aria-hidden="true" />
      </section>

      <section id="tax-update-series" className="tax-update-series" aria-labelledby="tax-update-series-title">
        <div className="home-wrap">
          <div className="tax-update-series-heading"><h2 id="tax-update-series-title">Four ways to explore <em>tax.</em></h2><p>From deep reads to quick ideas worth sharing.</p></div>
          <div className="tax-update-grid">
            {publications.map((item, index) => {
              const external = !item.to.startsWith('/')
              const content = <>
                <div className="tax-update-card-image"><img src={`${assets}/${item.image}.webp`} alt="" loading="lazy" /></div>
                <div className="tax-update-card-copy"><span className="tax-update-card-number">0{index + 1}</span><h3>{item.name}</h3><p>{descriptions[index]}</p><span className="tax-update-card-action">Explore series <span aria-hidden="true">↗</span></span></div>
              </>
              return external ? <a className={`tax-update-card tax-update-card-${index + 1}`} key={item.name} href={item.to} target="_blank" rel="noopener noreferrer">{content}</a> : <Link className={`tax-update-card tax-update-card-${index + 1}`} key={item.name} to={item.to}>{content}</Link>
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
