import { Link } from 'react-router'
import { programsPath } from '../data/programs'
import { ProgramPageHeader } from '../components/programs/ProgramPageHeader'
import content from '../data/taxploreContent.json'
import '../styles/taxplore.css'

export function TaxplorePage() {
  return (
    <main className="taxplore-page" aria-label={content.title}>
      <div className="taxplore-page-inner">
        <section className="program-page-hero">
          <div className="program-page-hero-inner">
            <Link className="program-page-back" to={programsPath}>
              <span aria-hidden="true">←</span> All programs
            </Link>
            <ProgramPageHeader
              title={content.title}
              category={content.category}
              description={content.description}
              logo={content.headerLogo}
            />
          </div>
        </section>

        <div className="taxplore-poster-stack">
          <div className="taxplore-logo-lockup">
            <img src={content.logo} alt="Taxplore" />
          </div>

          <img
            className="taxplore-welcome-poster"
            src={content.welcomePoster}
            alt="Greetings, Tax Enthusiast! Welcome to Taxplore UI 2026, featuring Accountax, Tax Essay Competition, and Taxtion."
            fetchPriority="high"
          />

          <section
            className="taxplore-main-poster"
            aria-label="Taxplore UI 2026 poster"
          >
            <img
              className="taxplore-main-poster-background"
              src={content.mainPoster}
              alt="Taxplore UI 2026. Grand theme: Navigating Indonesia’s Fiscal Strategy: Strengthening Revenue in a Global Economic Uncertainty."
            />
            <div
              className="taxplore-competition-logos"
              aria-label="Taxplore competitions"
            >
              {content.competitions.map((competition) => (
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
              {content.events.map((event) => <Link key={event.name} to={event.to} aria-label={`Taxplore ${event.name}`}><img src={event.image} alt={event.name} /></Link>)}
            </div>
          </section>

          <img
            className="taxplore-contact-poster"
            src={content.contactPoster}
            alt="Taxplore contact person: Reisha Syalwa Ayudhia. LINE: rarirureii, WhatsApp: 085117463328, email: mediarelation.txp@gmail.com."
            loading="lazy"
          />
        </div>
      </div>
    </main>
  )
}
