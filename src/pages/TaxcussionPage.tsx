import { Link } from 'react-router'
import { TaxcussionGallery } from '../components/programs/TaxcussionGallery'
import { TaxcussionResources } from '../components/programs/TaxcussionResources'
import { programsPath } from '../data/programs'
import {
  taxcussionAssets,
  taxcussionResourcesSection,
} from '../data/taxcussion'
import '../styles/taxcussion.css'

const heroMoments = [
  {
    photo: 'press-conclusion.webp',
    caption: 'Inside the forum',
    alt: 'Attendees seated around tables at the Taxcussion 2026 forum',
    width: 1440,
    height: 951,
  },
  {
    photo: 'thumbnails/event-03.webp',
    caption: 'Panel discussion',
    alt: 'Two panelists speaking on the Taxcussion stage',
    width: 720,
    height: 474,
  },
  {
    photo: 'thumbnails/event-11.webp',
    caption: 'Speaker appreciation',
    alt: 'Guests presenting a commemorative Taxcussion award',
    width: 720,
    height: 478,
  },
]

const topics = [
  {
    index: '01',
    label: 'Exchange rate · Tax revenue',
    title: 'A weaker rupiah. A wider fiscal question.',
    description:
      'The first motion explored how rupiah pressure could affect tax receipts, from domestic revenue fundamentals to investor confidence and policy certainty.',
    photo: 'press-government.webp',
    alt: 'A remote government speaker joins the Taxcussion panel from a screen',
  },
  {
    index: '02',
    label: 'UMKM · PPh Final',
    title: 'A fairer tax path for small businesses.',
    description:
      'The second motion examined changes to final income-tax facilities for UMKM, including how to prevent firm splitting while supporting voluntary compliance.',
    photo: 'press-practice.webp',
    alt: 'Taxcussion panelists discuss policy beneath the event’s floral backdrop',
  },
]

export function TaxcussionPage() {
  return (
    <div className="taxcussion-page">
      <section className="taxcussion-hero" aria-labelledby="taxcussion-title">
        <div className="home-wrap">
          <Link className="taxcussion-back" to={programsPath}>
            <span aria-hidden="true">←</span> All programs
          </Link>
          <div className="taxcussion-hero-grid">
            <div className="taxcussion-copy">
              <h1 id="taxcussion-title">
                <img
                  src="/assets/programs/taxcussion.webp"
                  alt="Taxcussion 2026"
                  width="880"
                  height="185"
                />
              </h1>
              <p className="taxcussion-theme">
                <img
                  src={`${taxcussionAssets}/theme.webp`}
                  alt="Indonesia’s Fiscal Resilience"
                />
              </p>
              <p className="taxcussion-subtitle">
                Testing Policy Response Under Global Economic Pressure
              </p>
              <div className="taxcussion-actions">
                <a href="#taxcussion-discussion">
                  Event highlights <span aria-hidden="true">↓</span>
                </a>
                <Link to={`#${taxcussionResourcesSection}`}>
                  Explore resources <span aria-hidden="true">↓</span>
                </Link>
              </div>
            </div>
            <div className="taxcussion-hero-mosaic">
              {heroMoments.map(
                ({ photo, caption, alt, width, height }, index) => (
                  <figure className="taxcussion-hero-moment" key={photo}>
                    <img
                      src={`${taxcussionAssets}/${photo}`}
                      alt={alt}
                      width={width}
                      height={height}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                    />
                    <figcaption>{caption}</figcaption>
                  </figure>
                ),
              )}
              <img
                className="taxcussion-hero-spark"
                src="/assets/home/star.png"
                alt=""
                width="76"
                height="76"
              />
              <img
                className="taxcussion-hero-bloom"
                src="/assets/home/flower.png"
                alt=""
                width="50"
                height="51"
              />
            </div>
          </div>
          <dl className="taxcussion-facts">
            <div>
              <dt>When</dt>
              <dd>
                <time dateTime="2026-07-11">11 July 2026</time>
              </dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>Jakarta, Indonesia</dd>
            </div>
            <div>
              <dt>Organised by</dt>
              <dd>Research &amp; Literature · KOSTAF FIA UI</dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        className="taxcussion-about"
        aria-labelledby="taxcussion-about-heading"
      >
        <div className="home-wrap taxcussion-about-layout">
          <div className="taxcussion-about-heading">
            <h2 id="taxcussion-about-heading">
              More than a forum.
              <br />
              <em>A meeting of perspectives.</em>
            </h2>
            <p>
              Taxcussion brings the people shaping fiscal policy into one room
              to question, connect, and exchange ideas.
            </p>
          </div>
          <div className="taxcussion-about-feature">
            <div className="taxcussion-about-copy">
              <p>
                <strong>Taxcussion</strong> is a semi-formal discussion forum
                organised by the Research &amp; Literature Division of KOSTAF
                FIA UI, the Fiscal Administration student association at the
                Faculty of Administrative Sciences, Universitas Indonesia.
                Bringing together experts from government, academia, and
                industry, it creates a platform to exchange insight on pressing
                fiscal issues. The 2026 edition explores how Indonesia’s fiscal
                policy can adapt and remain resilient amid growing global
                economic uncertainty.
              </p>
            </div>
            <div className="taxcussion-about-visual">
              <span className="taxcussion-about-orbit" aria-hidden="true" />
              <img
                className="taxcussion-about-flower"
                src="/assets/home/flower.png"
                alt=""
                width="68"
                height="69"
              />
              <a
                className="taxcussion-linkedin"
                href="https://www.linkedin.com/company/taxcussion/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Taxcussion on LinkedIn (opens in a new tab)"
              >
                <img
                  src={`${taxcussionAssets}/linkedin-tablet.webp`}
                  alt="Taxcussion LinkedIn page"
                  loading="lazy"
                />
                <span>
                  Meet Taxcussion <span aria-hidden="true">↗</span>
                </span>
              </a>
              <div
                className="taxcussion-about-sectors"
                aria-label="Forum perspectives"
              >
                <span>Government</span>
                <span>Academia</span>
                <span>Industry</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TaxcussionResources />
      <TaxcussionGallery />

      <section
        className="taxcussion-discussion"
        id="taxcussion-discussion"
        aria-labelledby="taxcussion-discussion-heading"
      >
        <div className="home-wrap">
          <header className="taxcussion-discussion-heading">
            <div>
              <span>Two motions · One shared question</span>
              <h2 id="taxcussion-discussion-heading">Inside the discussion</h2>
            </div>
            <p>
              What does a resilient tax system look like when the economy is
              under pressure?
            </p>
          </header>
          <ol className="taxcussion-topics">
            {topics.map(({ index, label, title, description, photo, alt }) => (
              <li key={index}>
                <figure>
                  <img
                    src={`${taxcussionAssets}/${photo}`}
                    alt={alt}
                    loading="lazy"
                  />
                  <figcaption>Taxcussion 2026 · Motion {index}</figcaption>
                </figure>
                <div className="taxcussion-topic-copy">
                  <span className="taxcussion-topic-label">
                    <span>{index}</span> {label}
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
