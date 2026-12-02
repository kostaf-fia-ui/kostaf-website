import { Link, useLocation } from 'react-router'
import {
  taxcussionPressPath,
  taxcussionPressSection,
} from '../../data/programs'
import {
  taxcussionAssets,
  taxcussionBookletSection,
  taxcussionMedia,
  taxcussionMediaSection,
  taxcussionResourcesSection,
} from '../../data/taxcussion'

const booklet = `${taxcussionAssets}/taxcussion-2026-booklet.pdf`

const resources = [
  {
    id: taxcussionMediaSection,
    to: undefined,
    title: 'Media Partner’s Press Release',
    art: 'media-folder',
    tone: 'mint',
    description: 'Coverage from Hukumonline and IKPI',
  },
  {
    id: taxcussionBookletSection,
    to: undefined,
    title: 'Booklet',
    art: 'booklet-folder',
    tone: 'orchid',
    description: 'The original 22-page event booklet',
  },
  {
    id: taxcussionPressSection,
    to: taxcussionPressPath,
    title: 'Press Release',
    art: 'press-folder',
    tone: 'blue',
    description: 'KOSTAF’s recap of both discussion motions',
  },
] as const

export function TaxcussionResources() {
  const { hash } = useLocation()
  const active = resources.find(({ id }) => hash === `#${id}`)

  return (
    <section
      className="taxcussion-resources"
      id={taxcussionResourcesSection}
      aria-labelledby="taxcussion-resources-heading"
    >
      <div className="home-wrap">
        <h2 id="taxcussion-resources-heading">
          Take a <em>closer look</em>
        </h2>
        <ul className="taxcussion-resource-list">
          {resources.map(({ id, title, description, art, tone, to }) => (
            <li key={id}>
              <Link
                to={
                  to ??
                  `#${active?.id === id ? taxcussionResourcesSection : id}`
                }
                className={`taxcussion-resource-card taxcussion-resource-${tone}`}
                aria-label={title}
                aria-describedby={`${id}-description`}
                aria-expanded={to ? undefined : active?.id === id}
                aria-controls={to ? undefined : 'taxcussion-resource-content'}
              >
                <img
                  src={`${taxcussionAssets}/${art}.webp`}
                  alt=""
                  loading="lazy"
                />
                <span
                  className="taxcussion-resource-caption"
                  id={`${id}-description`}
                >
                  <span>
                    <strong className="taxcussion-resource-title">
                      {title}
                    </strong>
                    {description}
                  </span>
                  <span
                    className="taxcussion-resource-indicator"
                    aria-hidden="true"
                  >
                    {active?.id === id ? '−' : '+'}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div id="taxcussion-resource-content">
          {active?.id === taxcussionMediaSection && (
            <section
              className="taxcussion-resource-panel"
              id={taxcussionMediaSection}
              aria-labelledby="taxcussion-media-heading"
              lang="id"
            >
              <h3 id="taxcussion-media-heading">Liputan media partner</h3>
              <ul className="taxcussion-media-list">
                {taxcussionMedia.map(
                  ({ publisher, logo, title, summary, url }) => (
                    <li key={url}>
                      <span className="taxcussion-media-logo">
                        <img src={logo} alt={publisher} loading="lazy" />
                      </span>
                      <h4>{title}</h4>
                      <p>{summary}</p>
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        Baca di {publisher} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </section>
          )}

          {active?.id === taxcussionBookletSection && (
            <section
              className="taxcussion-resource-panel taxcussion-booklet"
              id={taxcussionBookletSection}
              aria-labelledby="taxcussion-booklet-heading"
            >
              <img
                className="taxcussion-booklet-cover"
                src={`${taxcussionAssets}/booklet-cover.webp`}
                alt="Cover of the Taxcussion 2026 booklet"
                width="566"
                height="801"
              />
              <div>
                <h3 id="taxcussion-booklet-heading">Taxcussion 2026 booklet</h3>
                <p>
                  Explore the event theme, speakers, discussion motions, and
                  session format in the original booklet.
                </p>
                <div className="taxcussion-booklet-links">
                  <a href={booklet} target="_blank" rel="noopener noreferrer">
                    Open PDF <span aria-hidden="true">↗</span>
                  </a>
                  <a href={booklet} download>
                    Download PDF <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  )
}
