import { Link } from 'react-router'
import { programCategories, programsPath, type Program } from '../data/programs'
import '../styles/programs.css'

export function ProgramOverviewPage({ program }: { program: Program }) {
  const { name, category, logo, description } = program

  return (
    <div className="programs-page">
      <section
        className={`home-wrap program-overview programs-category-${category}`}
        aria-labelledby="program-overview-title"
      >
        <Link className="programs-directory-link" to={programsPath}>
          ← All programs
        </Link>
        <div className="program-overview-layout">
          <div>
            <span className="programs-card-category">
              {programCategories[category]}
            </span>
            <h1 id="program-overview-title">{name}</h1>
            <p>{description}</p>
          </div>
          <div className="programs-card-art">
            <img src={logo} alt="" fetchPriority="high" />
          </div>
        </div>
      </section>
    </div>
  )
}
