import { Link } from 'react-router'
import paragraphs from '../data/taxSeminarPress.json'
import '../styles/taxcussion-press.css'

const assets = '/assets/programs/tax-seminar'
const sections = [
  { id: 'latar-belakang', eyebrow: 'Latar belakang', title: 'Perluasan basis pajak di tengah ekonomi digital', paragraphs: paragraphs.slice(0, 3), photo: '09.jpg' },
  { id: 'perspektif', eyebrow: 'Perspektif akademisi', title: 'Perilaku pajak dan karakteristik ekonomi digital', paragraphs: paragraphs.slice(3, 5), photo: 'gallery-02.jpg' },
  { id: 'transformasi', eyebrow: 'Transformasi perpajakan', title: 'Kebijakan adaptif dan administrasi perpajakan digital', paragraphs: paragraphs.slice(5, 6), photo: 'gallery-05.jpg' },
  { id: 'diskusi', eyebrow: 'Diskusi dan penutup', title: 'Merespons tantangan perpajakan di era digital', paragraphs: paragraphs.slice(6), photo: 'gallery-09.jpg' },
]

export function TaxSeminarPressPage() {
  return (
    <div className="taxcussion-press-page" lang="id">
      <header className="taxcussion-press-masthead">
        <div className="home-wrap">
          <Link className="taxcussion-press-back" to="/tax-seminar">← Tax Seminar</Link>
          <div className="taxcussion-press-brandline">
            <div><img className="taxcussion-press-brandmark" src="/assets/home/logo.png" alt="KOSTAF FIA UI" /><span>Kelompok Studi Ilmu Administrasi Fiskal<strong>KOSTAF FIA UI</strong></span></div>
            <p><span>Siaran Pers</span><span>Fiscal Career Week 2026</span></p>
          </div>
          <div className="taxcussion-press-headline">
            <span className="taxcussion-press-kicker">Tax Seminar <span aria-hidden="true">/</span> Fiscal Career Week 2026</span>
            <h1>Tax Seminar Bahas Perluasan Basis Pajak di Tengah Perkembangan Ekonomi Digital</h1>
            <p className="taxcussion-press-theme">Expanding Tax Base: When Digital Economy Challenges the Basics of Taxation</p>
          </div>
          <figure className="taxcussion-press-cover"><img src={`${assets}/08.jpg`} alt="Peserta dan pembicara Tax Seminar Fiscal Career Week 2026" fetchPriority="high" /><figcaption>Dokumentasi Tax Seminar, Fiscal Career Week 2026.</figcaption></figure>
        </div>
      </header>
      <div className="taxcussion-press-story">
        <div className="home-wrap taxcussion-press-story-layout">
          <aside className="taxcussion-press-aside">
            <span className="taxcussion-press-aside-label">Daftar isi</span>
            <nav aria-label="Bagian siaran pers">{sections.map((section, index) => <a key={section.id} href={`#${section.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{section.eyebrow}</a>)}</nav>
          </aside>
          <article className="taxcussion-press-article">
            <div className="taxcussion-press-section-list">
              {sections.map((section, index) => <section className="taxcussion-press-chapter" id={section.id} key={section.id} aria-labelledby={`${section.id}-heading`}>
                <div className="taxcussion-press-chapter-heading"><div className="taxcussion-press-chapter-meta"><span>{String(index + 1).padStart(2, '0')}</span><span>{section.eyebrow}</span></div><h2 id={`${section.id}-heading`}>{section.title}</h2></div>
                <figure><img src={`${assets}/${section.photo}`} alt="Dokumentasi kegiatan Tax Seminar Fiscal Career Week 2026" loading="lazy" /><figcaption>Tax Seminar · Fiscal Career Week 2026.</figcaption></figure>
                <div className="taxcussion-press-prose">{section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</div>
              </section>)}
            </div>
            <footer className="taxcussion-press-endnote"><span>— KOSTAF FIA UI</span><p><Link to="/tax-seminar">← Kembali ke Tax Seminar</Link></p></footer>
          </article>
        </div>
      </div>
    </div>
  )
}
