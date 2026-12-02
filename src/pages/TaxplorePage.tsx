import { Link } from 'react-router'
import { programsPath } from '../data/programs'
import { ProgramPageHeader } from '../components/programs/ProgramPageHeader'
import '../styles/taxplore.css'

const artwork = '/assets/programs/taxplore'

const competitions = [
  {
    name: 'Accountax',
    image: `${artwork}/accountax.svg`,
    to: '/accountax',
    className: 'taxplore-art-accountax',
  },
  {
    name: 'Tax Essay Competition',
    image: `${artwork}/tec.svg`,
    to: '/tax-essay-competition',
    className: 'taxplore-art-tec',
  },
  {
    name: 'Taxtion',
    image: `${artwork}/taxtion.svg`,
    to: '/taxtion',
    className: 'taxplore-art-taxtion',
  },
]

export function TaxplorePage() {
  return (
    <main className="taxplore-page" aria-label="Taxplore UI 2026">
      <div className="taxplore-page-inner">
        <section className="program-page-hero">
          <div className="program-page-hero-inner">
            <Link className="program-page-back" to={programsPath}>
              <span aria-hidden="true">←</span> All programs
            </Link>
            <ProgramPageHeader
              title="Taxplore UI 2026"
              category="Competitions & Festivals"
              description="A national taxation event with academic competitions, a pre-event workshop, and a national seminar."
              logo="/assets/home/taxplore.webp"
            />
          </div>
        </section>

        <div className="taxplore-poster-stack">
          <div className="taxplore-logo-lockup">
            <img src={`${artwork}/logo.webp`} alt="Taxplore" />
          </div>

          <img
            className="taxplore-welcome-poster"
            src={`${artwork}/welcome.webp`}
            alt="Greetings, Tax Enthusiast! Welcome to Taxplore UI 2026, featuring Accountax, Tax Essay Competition, and Taxtion."
            fetchPriority="high"
          />

          <section
            className="taxplore-main-poster"
            aria-label="Taxplore UI 2026 poster"
          >
            <img
              className="taxplore-main-poster-background"
              src={`${artwork}/main.webp`}
              alt="Taxplore UI 2026. Grand theme: Navigating Indonesia’s Fiscal Strategy: Strengthening Revenue in a Global Economic Uncertainty."
            />
            <div
              className="taxplore-competition-logos"
              aria-label="Taxplore competitions"
            >
              {competitions.map((competition) => (
                <Link
                  key={competition.name}
                  className={`taxplore-competition-logo ${competition.className}`}
                  to={competition.to}
                  aria-label={`Explore ${competition.name}`}
                >
                  <img src={competition.image} alt={competition.name} />
                </Link>
              ))}
            </div>
            <div
              className="taxplore-event-buttons"
              aria-label="Taxplore events"
            >
              <Link
                to="/copy-of-taxtion"
                aria-label="Taxplore pre-event workshop"
              >
                <img src={`${artwork}/workshop-button.webp`} alt="Workshop" />
              </Link>
              <Link
                to="/seminar-nasional-taxplore"
                aria-label="Taxplore national seminar"
              >
                <img
                  src={`${artwork}/seminar-button.webp`}
                  alt="National seminar"
                />
              </Link>
            </div>
          </section>

          <img
            className="taxplore-contact-poster"
            src={`${artwork}/contact.webp`}
            alt="Taxplore contact person: Reisha Syalwa Ayudhia. LINE: rarirureii, WhatsApp: 085117463328, email: mediarelation.txp@gmail.com."
            loading="lazy"
          />
        </div>
      </div>
    </main>
  )
}
