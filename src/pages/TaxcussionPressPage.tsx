import { Link } from 'react-router'
import { taxcussionPath, taxcussionPressSection } from '../data/programs'
import { taxcussionAssets } from '../data/taxcussion'
import '../styles/taxcussion-press.css'

const articleSections = [
  {
    id: 'fiscal-resilience',
    number: '01',
    eyebrow: 'Latar belakang',
    title: 'Ketahanan fiskal di tengah tekanan global',
    paragraphs: [
      'Taxcussion, forum diskusi perpajakan tahunan sekaligus program kerja Divisi Research and Literature KOSTAF FIA UI, kembali diselenggarakan pada 11 Juli 2026 di Jakarta. Mengangkat tema “Indonesia’s Fiscal Resilience: Testing Policy Response Under Global Economic Pressure”, forum ini mempertemukan pembicara dari pemerintah, akademisi, dan praktisi untuk membahas arah kebijakan fiskal Indonesia.',
      'Diskusi berangkat dari penerimaan pajak 2025 sebesar Rp1.917,6 triliun atau 87,6 persen dari target APBN Rp2.189,3 triliun. Pada 2026, target penerimaan ditetapkan Rp2.357,7 triliun. Tekanan geopolitik, kenaikan harga energi, suku bunga global, dan pelemahan rupiah menjadi konteks bagi target tersebut.',
    ],
    photo: 'press-welcome.webp',
    alt: 'Sambutan pembuka Taxcussion 2026 di hadapan peserta',
    caption:
      'Forum mempertemukan perspektif pemerintah, akademisi, dan praktisi.',
  },
  {
    id: 'keynote',
    number: '02',
    eyebrow: 'Pandangan pembicara utama',
    title: 'Kebijakan fiskal dan iklim investasi',
    paragraphs: [
      'Anita Widiati, Senior Partner Taxco Solution, menyampaikan bahwa kebijakan fiskal perlu menyesuaikan diri dengan siklus ekonomi, selain berfokus pada penerimaan negara. Ia juga menyoroti peran kepastian hukum, kualitas regulasi, dan kemudahan berusaha dalam mendukung daya saing investasi.',
      'Wisamodro Jati, Dosen Program Studi Ilmu Administrasi Fiskal FIA UI, membahas kontribusi UMKM terhadap perekonomian serta tantangan pemungutan pajak di sektor tersebut. Ia menekankan perlunya kebijakan yang mendorong kepatuhan tanpa menghambat pertumbuhan usaha.',
    ],
    photo: 'press-academia.webp',
    alt: 'Keynote dan panelis menyimak pembahasan di panggung Taxcussion',
    caption:
      'Keynote speakers membingkai ketahanan fiskal dari sisi kebijakan dan usaha.',
  },
  {
    id: 'rupiah',
    number: '03',
    eyebrow: 'Mosi pertama · Nilai tukar',
    title: 'Pelemahan rupiah dan penerimaan pajak',
    paragraphs: [
      'Mosi pertama membahas potensi dampak pelemahan rupiah terhadap penerimaan pajak. Rendinta Delasnov Tarigan, pemeriksa pajak sekaligus spesialis transfer pricing Direktorat Jenderal Pajak, menyampaikan bahwa fundamental APBN 2026 masih ditopang aktivitas domestik. Ia juga menjelaskan Mutual Agreement Procedure dan Advance Pricing Agreement sebagai instrumen kepastian bagi wajib pajak dengan transaksi lintas negara.',
      'Adhitya Gema Pratama, Head of Tax Researcher and Advisory Inatax, menyoroti kepercayaan investor serta tekanan arus kas pada pelaku usaha berbasis komoditas yang menerima pendapatan dalam dolar dan menanggung biaya dalam rupiah. Ridzza Djumri, Dosen Program Pendidikan Vokasi Universitas Indonesia, menekankan konsistensi kebijakan dan komunikasi publik sebagai dasar kepastian bagi investor.',
      'Sesi tanya jawab membahas kesiapan UMKM menghadapi perubahan skema PPh Final pada 2027 dan pengawasan transfer pricing. Pembicara menjelaskan instrumen kepastian hukum serta kewajiban wajib pajak untuk membuktikan kewajaran transaksi afiliasi.',
    ],
    photo: 'event-03.webp',
    alt: 'Panelis menyampaikan pandangan dalam mosi tentang nilai tukar rupiah',
    caption:
      'Mosi pertama membahas pelemahan rupiah dan dampaknya terhadap penerimaan pajak.',
  },
  {
    id: 'umkm',
    number: '04',
    eyebrow: 'Mosi kedua · UMKM',
    title: 'Fasilitas PPh Final dan kepatuhan usaha',
    paragraphs: [
      'Mosi kedua membahas Peraturan Pemerintah Nomor 20 Tahun 2026 yang mengatur kembali fasilitas PPh Final bagi UMKM untuk mencegah pemecahan usaha demi memperoleh fasilitas pajak. Pendekatan Single Economic Unit menjadi salah satu pokok pembahasan.',
      'Para pembicara membahas kesiapan wajib pajak orang pribadi dan badan usaha dalam menyelenggarakan pembukuan, serta efektivitas kebijakan dalam mendorong kepatuhan sukarela. Sesi tanya jawab turut mengangkat tunggakan PPh dan akses relaksasi pembayaran sejak tahap klarifikasi.',
    ],
    photo: 'press-questions.webp',
    alt: 'Peserta menyampaikan pertanyaan dalam sesi diskusi Taxcussion',
    caption:
      'Tanya jawab membahas penerapan kebijakan dan pengalaman wajib pajak.',
  },
]

export function TaxcussionPressPage() {
  return (
    <div
      className="taxcussion-press-page"
      id={taxcussionPressSection}
      lang="id"
    >
      <header className="taxcussion-press-masthead">
        <div className="home-wrap">
          <Link className="taxcussion-press-back" to={taxcussionPath}>
            <span aria-hidden="true">←</span> Taxcussion 2026
          </Link>
          <div className="taxcussion-press-brandline">
            <div>
              <img
                className="taxcussion-press-brandmark"
                src="/assets/home/logo.png"
                alt="KOSTAF FIA UI"
              />
              <span>
                Kelompok Studi Ilmu Administrasi Fiskal
                <strong>KOSTAF FIA UI</strong>
              </span>
            </div>
            <p>
              <span>Siaran Pers</span>
              <time dateTime="2026-07-11">11 Juli 2026</time>
              <span>Jakarta</span>
            </p>
          </div>

          <div className="taxcussion-press-headline">
            <span className="taxcussion-press-kicker">
              Taxcussion 2026 <span aria-hidden="true">/</span> Fiscal Policy
              Forum
            </span>
            <h1>
              Taxcussion 2026 Bahas Tantangan Ketahanan Fiskal Indonesia di
              Tengah Tekanan Global
            </h1>
            <p className="taxcussion-press-theme">
              Indonesia’s Fiscal Resilience: Testing Policy Response Under
              Global Economic Pressure
            </p>
          </div>

          <figure className="taxcussion-press-cover">
            <img
              src={`${taxcussionAssets}/event-02.webp`}
              alt="Pembicara membuka Taxcussion 2026 di hadapan peserta"
              fetchPriority="high"
            />
            <figcaption>
              Pembukaan Taxcussion 2026, Jakarta, 11 Juli 2026.
            </figcaption>
          </figure>
        </div>
      </header>

      <div className="taxcussion-press-story">
        <div className="home-wrap taxcussion-press-story-layout">
          <aside className="taxcussion-press-aside">
            <span className="taxcussion-press-aside-label">Daftar isi</span>
            <nav aria-label="Bagian siaran pers">
              {articleSections.map(({ id, number, title }) => (
                <a key={id} href={`#${id}`}>
                  <span>{number}</span>
                  {title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="taxcussion-press-article">
            <p className="taxcussion-press-lead">
              Jakarta, 11 Juli 2026 — Kelompok Studi Ilmu Administrasi Fiskal
              FIA UI (KOSTAF FIA UI) menyelenggarakan Taxcussion 2026, forum
              diskusi tahunan yang membahas ketahanan kebijakan fiskal Indonesia
              di tengah tekanan ekonomi global.
            </p>
            <div className="taxcussion-press-section-list">
              {articleSections.map(
                ({
                  id,
                  number,
                  eyebrow,
                  title,
                  paragraphs,
                  photo,
                  alt,
                  caption,
                }) => (
                  <section
                    className="taxcussion-press-chapter"
                    id={id}
                    key={id}
                    aria-labelledby={`${id}-heading`}
                  >
                    <div className="taxcussion-press-chapter-heading">
                      <div className="taxcussion-press-chapter-meta">
                        <span>{number}</span>
                        <span>{eyebrow}</span>
                      </div>
                      <h2 id={`${id}-heading`}>{title}</h2>
                    </div>
                    <figure>
                      <img
                        src={`${taxcussionAssets}/${photo}`}
                        alt={alt}
                        loading="lazy"
                      />
                      <figcaption>{caption}</figcaption>
                    </figure>
                    <div className="taxcussion-press-prose">
                      {paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                ),
              )}
            </div>
            <footer className="taxcussion-press-endnote">
              <p>
                Moderator Krisna Herdiana menutup diskusi dengan menekankan
                bahwa kebijakan fiskal perlu menjaga penerimaan negara sekaligus
                memberikan arah yang konsisten dan dapat diandalkan oleh dunia
                usaha serta masyarakat.
              </p>
              <span>— KOSTAF FIA UI</span>
            </footer>
          </article>
        </div>
      </div>
    </div>
  )
}
