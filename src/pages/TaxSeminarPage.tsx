import { useRef, useState } from 'react'
import { Link } from 'react-router'
import '../styles/tax-seminar.css'

const assets = '/assets/programs/tax-seminar'

export function TaxSeminarPage() {
  const gallery = useRef<HTMLDivElement>(null)
  const lightbox = useRef<HTMLDialogElement>(null)
  const [selectedPhoto, setSelectedPhoto] = useState(0)
  const photo = (index: number) => `${assets}/gallery-${String(index).padStart(2, '0')}.jpg`
  return (
    <div className="tax-seminar-page">
      <div className="tax-seminar-opening">
      <section className="tax-seminar-hero">
        <div className="home-wrap">
          <Link className="tax-seminar-back" to="/programs">← All programs</Link>
          <div className="seminar-hero-layout">
          <div className="tax-seminar-intro">
            <p className="tax-seminar-eyebrow">Fiscal Career Week · 2026</p>
            <h1><img src={`${assets}/01.png`} alt="Tax Seminar" /></h1>
            <h2>Expanding <em>Tax Base</em></h2>
            <p className="tax-seminar-theme">When Digital Economy Challenges<br />The Basic of Taxation</p>
            <a className="tax-seminar-scroll" href="#seminar-highlights">Discover the highlights <span aria-hidden="true">↓</span></a>
          </div>
          <div className="seminar-hero-photos">
            <figure className="seminar-hero-photo-main"><img src={`${assets}/08.jpg`} alt="Tax Seminar participants and speakers together at FIA UI" fetchPriority="high" /></figure>
            <figure className="seminar-hero-photo-detail"><img src={`${assets}/09.jpg`} alt="A speaker presenting at Tax Seminar" /></figure>
            <img className="seminar-hero-flower" src="/assets/home/flower.png" alt="" />
            <span className="seminar-photo-year" aria-hidden="true">20<br />26</span>
          </div>
          </div>
        </div>
      </section>


      <section className="tax-seminar-highlights" id="seminar-highlights">
        <div className="home-wrap tax-seminar-highlights-grid">
          <div>
            <h2 className="seminar-official-heading">The discussion may be over.<br /><em>The insights remain.</em></h2>
            <p>Baca kembali ide para pembicara tentang pajak dan ekonomi digital.</p>
            <Link className="tax-seminar-read" to="/press-release-tax-seminar">Read the press release <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="seminar-resource-stage">
          <Link className="tax-seminar-folder" to="/press-release-tax-seminar" aria-label="Read the Tax Seminar press release">
            <img src={`${assets}/05.png`} alt="Press Release" loading="lazy" />
          </Link>
          </div>
        </div>
      </section>

      </div>

      <section className="seminar-conversations home-wrap" aria-labelledby="seminar-conversation-title">
        <div className="seminar-conversation-heading"><h2 id="seminar-conversation-title">Tiga ide dari <em>Tax Seminar.</em></h2></div>
        <div className="seminar-conversation-grid">
          {[
            ['01', 'People & policy', 'Understanding tax behaviour', 'Trust, technology, and co-operative compliance in a changing tax system.'],
            ['02', 'Digital economy', 'Rethinking the tax base', 'How digital products, services, and business models challenge existing approaches to taxation.'],
            ['03', 'International perspectives', 'Adapting to what comes next', 'Pillar One, Pillar Two, and the role of digital tax administration.'],
          ].map(([number, , title, description], index) => <Link to="/press-release-tax-seminar" className="seminar-conversation-card" key={number}><img className="seminar-card-photo" src={`${assets}/gallery-${String([3, 7, 10][index]).padStart(2, '0')}.jpg`} alt="" loading="lazy" /><div className="seminar-card-content"><span className="seminar-card-number" aria-hidden="true">{number}</span><h3>{title}</h3><p>{description}</p><span className="seminar-card-read">Baca selengkapnya <span aria-hidden="true">↗</span></span></div></Link>)}
        </div>
      </section>

      <section className="tax-seminar-moments" aria-labelledby="seminar-moments-title">
        <div className="home-wrap">
          <div className="tax-seminar-gallery-heading">
            <div><p className="tax-seminar-eyebrow">From the event</p><h2 id="seminar-moments-title">A glimpse of <em>Tax Seminar</em></h2><p>Take a look at the moments worth remembering.</p></div>
            <div className="tax-seminar-gallery-controls">
              <button aria-label="Previous photos" onClick={() => gallery.current?.scrollBy({ left: -gallery.current.clientWidth * .8, behavior: 'smooth' })}>←</button>
              <button aria-label="Next photos" onClick={() => gallery.current?.scrollBy({ left: gallery.current.clientWidth * .8, behavior: 'smooth' })}>→</button>
            </div>
          </div>
          <div className="tax-seminar-gallery" ref={gallery} tabIndex={0} aria-label="Tax Seminar event photos. Scroll to browse.">
            {Array.from({ length: 14 }, (_, index) => (
              <figure key={index}><button onClick={() => { setSelectedPhoto(index); lightbox.current?.showModal() }} aria-label={`Enlarge event photo ${index + 1}`}><img src={photo(index)} alt={`Tax Seminar event documentation ${index + 1}`} loading="lazy" /><span className="seminar-photo-open" aria-hidden="true">↗</span></button></figure>
            ))}
          </div>
        </div>
      </section>
      <dialog className="seminar-lightbox" ref={lightbox} onClick={(event) => { if (event.target === event.currentTarget) lightbox.current?.close() }} onKeyDown={(event) => { if (event.key === 'ArrowRight') setSelectedPhoto((selectedPhoto + 1) % 14); if (event.key === 'ArrowLeft') setSelectedPhoto((selectedPhoto + 13) % 14) }} aria-label="Tax Seminar photo viewer">
        <button className="seminar-lightbox-close" onClick={() => lightbox.current?.close()} autoFocus aria-label="Close photo viewer">×</button>
        <img src={photo(selectedPhoto)} alt={`Tax Seminar event documentation ${selectedPhoto + 1}`} />
        <div><button onClick={() => setSelectedPhoto((selectedPhoto + 13) % 14)} aria-label="Previous photo">←</button><span aria-live="polite">{selectedPhoto + 1} / 14</span><button onClick={() => setSelectedPhoto((selectedPhoto + 1) % 14)} aria-label="Next photo">→</button></div>
      </dialog>
    </div>
  )
}
