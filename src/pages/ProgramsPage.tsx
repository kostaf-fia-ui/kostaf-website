import { useState } from 'react'
import {
  programCatalog,
  programCategories,
  type ProgramCategory,
} from '../data/programs'
import '../styles/programs.css'

const filters = [
  { id: 'all', label: 'All programs' },
  { id: 'forums', label: programCategories.forums },
  { id: 'competitions', label: programCategories.competitions },
  { id: 'community', label: programCategories.community },
] as const

export function ProgramsPage() {
  const [category, setCategory] = useState<ProgramCategory | 'all'>('all')
  const displayedPrograms =
    category === 'all'
      ? programCatalog
      : programCatalog.filter((program) => program.category === category)

  return (
    <div className="programs-page">
      <section className="programs-hero" aria-labelledby="programs-title">
        <div className="home-wrap programs-hero-layout">
          <div className="programs-hero-copy">
            <h1 id="programs-title">
              Our <em>Programs</em>
            </h1>
            <p>
              Debate fiscal policy, put your tax knowledge to the test, and meet
              the people who make up the KOSTAF community.
            </p>
            <a className="programs-directory-link" href="#program-directory">
              Explore programs <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <figure className="programs-hero-photo">
          <img
            src="/assets/programs/tax-seminar-team.webp"
            alt="Participants and speakers gathered in the Tax Seminar auditorium"
            width="1440"
            height="953"
            fetchPriority="high"
          />
          <figcaption>
            <strong>Tax Seminar</strong>
            <span>Fiscal Career Week</span>
          </figcaption>
        </figure>
      </section>

      <section
        className="home-wrap programs-directory"
        id="program-directory"
        aria-labelledby="program-directory-title"
      >
        <div className="programs-directory-heading">
          <h2 id="program-directory-title">Browse programs</h2>
          <span role="status">{displayedPrograms.length} programs</span>
        </div>
        <div
          className="programs-filters"
          role="group"
          aria-label="Filter by category"
        >
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`programs-category-${id}`}
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <ul className="programs-grid">
          {displayedPrograms.map(
            ({ name, to, logo, category, description }) => (
              <li key={to} className={`programs-category-${category}`}>
                <a
                  className="programs-card"
                  href={to}
                  target={to.startsWith('/') ? undefined : '_blank'}
                  rel={to.startsWith('/') ? undefined : 'noopener noreferrer'}
                >
                  <div className="programs-card-art">
                    <img src={logo} alt="" loading="lazy" />
                  </div>
                  <div className="programs-card-body">
                    <span className="programs-card-category">
                      {programCategories[category]}
                    </span>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <div className="programs-card-action" aria-hidden="true">
                      <span>View program</span>
                      <span>↗</span>
                    </div>
                    <span className="sr-only">(opens in a new tab)</span>
                  </div>
                </a>
              </li>
            ),
          )}
        </ul>
      </section>
    </div>
  )
}
