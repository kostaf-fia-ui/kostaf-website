import '../styles/about.css'
import { taxcussionPressPath } from '../data/programs'

const milestones = [
  {
    label: '1983',
    artwork: 'milestone-22.png',
    title: 'KOSTAF was established after the Tax Reform',
    description:
      'Founded in 1983 as a study group for Fiscal Administration students.',
  },
  {
    title: 'KOSTAF was set to become BSO at FISIP UI',
    label: 'FISIP UI',
    artwork: 'milestone-23.png',
    description: 'At the time, Fiscal Administration was part of FISIP UI.',
  },
  {
    label: '2015',
    artwork: 'milestone-24.png',
    title: 'The Establishment of FIA UI',
    description:
      'Fiscal Administration became part of the new Faculty of Administrative Sciences.',
  },
  {
    title: 'Officially became the Student Organization',
    label: 'FIA UI',
    artwork: 'milestone-25.png',
    description:
      'KOSTAF represents Fiscal Administration students and connects them with alumni and the department.',
  },
]

const values = [
  {
    title: 'Respectful',
    motif: 'tile',
    artwork: 'respect.png',
    description:
      'We place respect for others at the core of how we think and act, with a strong willingness to listen and understand differences.',
  },
  {
    title: 'Compassionate',
    motif: 'flower',
    artwork: 'compassion.png',
    description:
      'Acting with care and empathy, while creating a supportive space where everyone feels seen and valued.',
  },
  {
    title: 'Resilient',
    motif: 'star',
    artwork: 'resilience.png',
    description:
      'Building strength as a foundation to face change and challenges, with the belief that every obstacle is an opportunity to grow.',
  },
]

const gallery = [
  {
    title: 'Taxcussion 2026',
    photo: '/assets/home/student-taxcussion.jpg',
    alt: 'A speaker at Taxcussion 2026',
    description: 'An annual discussion forum on current tax and fiscal policy.',
    source: taxcussionPressPath,
  },
  {
    title: 'Tax Goes to School',
    photo: '/assets/about/tax-school.jpg',
    alt: 'Photo collage of the Tax Goes to School 2025 roadshow and activities',
    description: 'KOSTAF volunteers bring tax education to school students.',
    source:
      'https://fia.ui.ac.id/fia-ui-dan-pajak-com-gelar-tax-goes-to-school-2025-tanamkan-kesadaran-pajak-sejak-dini/',
  },
  {
    title: 'UMKM Tax Community',
    photo: '/assets/about/tax-community.jpg',
    alt: 'A presenter speaking at the UMKM Tax Community workshop in Depok',
    description:
      'A workshop on tax and digital business practices for local entrepreneurs.',
    source:
      'https://fia.ui.ac.id/fia-ui-dan-rdn-consulting-dorong-umkm-depok-melek-pajak-dan-cerdas-berbisnis-di-media-sosial/',
  },
]

export function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="home-wrap about-hero-layout">
          <div className="about-hero-copy">
            <div className="about-hero-brand">
              <img
                src="/assets/about/brand-symbol.png"
                width="342"
                height="342"
                alt=""
              />
              <div className="about-brand-wording">
                <strong>KOSTAF FIA UI</strong>
                <small>Kelompok Studi Ilmu Administrasi Fiskal</small>
              </div>
            </div>
            <h1 id="about-title">
              <img
                src="/assets/about/get-closer.png"
                width="1550"
                height="600"
                alt="Get Closer with KOSTAF"
              />
            </h1>
            <p>
              KOSTAF (Kelompok Studi Ilmu Administrasi Fiskal) is a student
              organization that helps Fiscal Administration students develop
              their academic skills.
            </p>
            <div className="about-hero-links">
              <a href="#our-journey">Our journey</a>
              <a href="#our-values">Our values</a>
            </div>
          </div>
          <div className="about-hero-visual">
            <img
              className="about-hero-accent"
              src="/assets/home/flower.png"
              width="80"
              height="82"
              alt=""
            />
            <figure className="about-hero-photo">
              <img
                src="/assets/about/taxcussion-team.jpg"
                width="1500"
                height="995"
                alt="Speakers and attendees together at Taxcussion 2026"
                fetchPriority="high"
              />
              <figcaption>
                <span>Taxcussion 2026</span>
                <span>KOSTAF FIA UI</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="about-content-shell">
        <div className="home-wrap about-content">
          <section
            id="our-journey"
            className="about-journey"
            aria-labelledby="about-journey-title"
            data-reveal
          >
            <div className="about-section-heading">
              <h2 id="about-journey-title">Our Journey</h2>
              <p className="about-journey-lead">
                Our journey reflects a continuous process of <em>growth</em> and{' '}
                <em>transformation</em>, shaped by key milestones along the way.
              </p>
            </div>
            <div className="about-timeline-stage">
              <svg
                className="about-timeline-route"
                viewBox="0 0 800 120"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="about-route-gradient">
                    <stop stopColor="#2680a9" />
                    <stop offset="50%" stopColor="#40836b" />
                    <stop offset="100%" stopColor="#86599d" />
                  </linearGradient>
                </defs>
                <path
                  stroke="url(#about-route-gradient)"
                  d="M0 90H100C200 90 200 65 300 65S400 40 500 40 600 15 700 15H795"
                />
              </svg>
              <ol className="about-timeline" aria-label="KOSTAF milestones">
                {milestones.map(({ artwork, label, title, description }) => (
                  <li key={title}>
                    <article className="about-step-card">
                      <span className="about-step-label">
                        {label === '1983' || label === '2015' ? (
                          <time dateTime={label}>{label}</time>
                        ) : (
                          label
                        )}
                      </span>
                      <h3>
                        <img
                          src={`/assets/about/${artwork}`}
                          alt={title}
                          width="640"
                          height="304"
                          loading="lazy"
                        />
                      </h3>
                      <p>{description}</p>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </section>
          <section
            id="our-values"
            className="about-values"
            aria-labelledby="about-values-title"
            data-reveal
          >
            <div className="about-section-heading">
              <h2 id="about-values-title">Our Values</h2>
              <img
                className="about-values-lead"
                src="/assets/about/values-heading.png"
                alt="Built on values we carry in every step forward."
                loading="lazy"
              />
            </div>
            <ul className="about-values-grid">
              {values.map(({ title, description, motif, artwork }) => (
                <li key={title}>
                  <div className="about-value-identity">
                    <img
                      className="about-value-motif"
                      src={`/assets/home/${motif}.png`}
                      width="64"
                      height="64"
                      alt=""
                      loading="lazy"
                    />
                    <h3>{title}</h3>
                  </div>
                  <img
                    className="about-value-artwork"
                    src={`/assets/about/${artwork}`}
                    alt={description}
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>
          </section>
          <section
            className="about-gallery"
            aria-labelledby="about-gallery-title"
            data-reveal
          >
            <header className="about-gallery-heading">
              <div>
                <h2 id="about-gallery-title">KOSTAF in Action</h2>
                <p>
                  From discussions on campus to tax education in the community.
                </p>
              </div>
            </header>
            <div className="about-gallery-grid">
              {gallery.map(({ title, photo, alt, description, source }) => (
                <figure key={photo}>
                  <img
                    className="about-gallery-photo"
                    src={photo}
                    alt={alt}
                    loading="lazy"
                  />
                  <figcaption>
                    <h3>
                      <a
                        href={source}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {title}
                      </a>
                    </h3>
                    <p>{description}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <a
              className="about-gallery-social"
              href="https://www.instagram.com/kostaffiaui/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/assets/home/instagram.png"
                alt=""
                width="23"
                height="23"
                loading="lazy"
              />
              Follow @kostaffiaui
            </a>
          </section>
        </div>
      </div>
    </div>
  )
}
