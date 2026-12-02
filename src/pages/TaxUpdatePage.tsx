import { Link } from 'react-router'
import { assets, publications } from '../data/home'
import '../styles/tax-update.css'

const descriptions = [
  'Ruang eksplorasi gagasan dan tulisan fiskal dari KOSTAF.',
  'Angka dan fakta perpajakan yang lebih mudah dibaca.',
  'Rilis isu pajak untuk mengikuti percakapan yang sedang berkembang.',
  'Cerita dan penjelasan pajak dalam format yang bergerak.',
]

export function TaxUpdatePage() {
  return (
    <div className="tax-update-page">
      <section className="tax-update-hero" aria-labelledby="tax-update-title">
        <div className="home-wrap tax-update-hero-inner">
          <div className="tax-update-hero-copy">
            <span className="tax-update-overline">KOSTAF FIA UI / Publication desk</span>
            <h1 id="tax-update-title">Tax <em>Update.</em></h1>
            <p>Ide, angka, dan isu perpajakan dari sudut pandang yang berbeda. Pilih seri yang ingin kamu jelajahi.</p>
            <a href="#tax-update-series" className="tax-update-jump">Jelajahi serinya <span aria-hidden="true">↓</span></a>
          </div>
          <div className="tax-update-hero-art" aria-hidden="true">
            <div className="tax-update-orbit" />
            <img className="tax-update-art-main" src={`${assets}/fiscals.webp`} alt="" />
            <img className="tax-update-art-small" src={`${assets}/rujak.webp`} alt="" />
            <img className="tax-update-art-flower" src={`${assets}/flower.png`} alt="" />
          </div>
        </div>
      </section>

      <div className="tax-update-marquee" aria-hidden="true"><span>READ</span><b>✳</b><span>THINK</span><b>✳</b><span>DISCUSS</span><b>✳</b><span>EXPLORE</span></div>

      <section id="tax-update-series" className="tax-update-series" aria-labelledby="tax-update-series-title">
        <div className="home-wrap">
          <div className="tax-update-series-heading"><h2 id="tax-update-series-title">Empat cara melihat <em>pajak.</em></h2><p>Dari bacaan mendalam sampai konten singkat yang mudah dibagikan.</p></div>
          <div className="tax-update-grid">
            {publications.map((item, index) => {
              const external = !item.to.startsWith('/')
              const content = <>
                <div className="tax-update-card-image"><img src={`${assets}/${item.image}.webp`} alt="" loading="lazy" /></div>
                <div className="tax-update-card-copy"><span className="tax-update-card-number">0{index + 1}</span><h3>{item.name}</h3><p>{descriptions[index]}</p><span className="tax-update-card-action">Buka seri <span aria-hidden="true">↗</span></span></div>
              </>
              return external ? <a className={`tax-update-card tax-update-card-${index + 1}`} key={item.name} href={item.to} target="_blank" rel="noopener noreferrer">{content}</a> : <Link className={`tax-update-card tax-update-card-${index + 1}`} key={item.name} to={item.to}>{content}</Link>
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
