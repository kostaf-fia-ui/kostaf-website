import { Link } from 'react-router'
import { programCategories, programsPath, type Program } from '../data/programs'
import { ProgramPageHeader } from '../components/programs/ProgramPageHeader'
import {
  programPageActions,
  programPageHiddenSections,
} from '../data/programPageActions'
import { programPageArtwork } from '../data/programPageArtwork'
import '../styles/program-artwork.css'

function getArtworkAlt(programName: string, filename: string, index: number) {
  if (filename.toLowerCase() === 'logo.png') {
    return `${programName} event logos`
  }

  const section = filename
    .replace(/\.(png|webp|jpe?g)$/i, '')
    .replaceAll('_', ' ')
  return `${programName} artwork: ${section || `event information ${index + 1}`}`
}

function ArtworkImage({
  src,
  alt,
  to,
}: {
  src: string
  alt: string
  to?: string | null
}) {
  const image = <img src={src} alt={alt} loading="eager" decoding="async" />

  if (!to) return image
  if (to.startsWith('/')) {
    return (
      <Link className="program-artwork-image-link" to={to} aria-label={alt}>
        {image}
      </Link>
    )
  }

  return (
    <a
      className="program-artwork-image-link"
      href={to}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={alt}
    >
      {image}
    </a>
  )
}

export function ProgramArtworkPage({ program }: { program: Program }) {
  const isWorkshop = program.to === '/copy-of-taxtion'
  const isNationalSeminar = program.to === '/seminar-nasional-taxplore'
  const isAccountax = program.to === '/accountax'
  const isTaxEssay = program.to === '/tax-essay-competition'
  const isTaxtion = program.to === '/taxtion'
  const isArticleFair = program.to === '/article-writin'
  const sourceArtwork = programPageArtwork[program.to] ?? []
  const artwork = isWorkshop || isNationalSeminar || isAccountax || isTaxtion
    ? [sourceArtwork[1], sourceArtwork[0], ...sourceArtwork.slice(2)]
    : sourceArtwork
  const hiddenSections = programPageHiddenSections[program.to] ?? []
  const actions = programPageActions[program.to] ?? []

  return (
    <div className="taxplore-page program-artwork-page">
      <div className="taxplore-page-inner">
        <section className="program-page-hero">
          <div className="program-page-hero-inner">
            <Link className="program-page-back" to={programsPath}>
              <span aria-hidden="true">←</span> All programs
            </Link>
            <ProgramPageHeader
              title={program.name}
              category={programCategories[program.category]}
              description={program.description}
              logo={program.logo}
            />
          </div>
        </section>
        <section className={`program-artwork-stack${isWorkshop ? ' program-workshop-stack' : ''}`} aria-label={program.name}>
          {artwork.map((asset, index) => {
            if (isArticleFair && [2, 3, 6, 7, 8].includes(index)) return null
            if (isArticleFair && (index === 1 || index === 5)) {
              const isDetails = index === 1
              const buttons = isDetails
                ? [sourceArtwork[2], sourceArtwork[3]]
                : [sourceArtwork[7], sourceArtwork[6], sourceArtwork[8]]
              const labels = isDetails
                ? ['Article Writing Fair — More Details', 'Workshop — More Details']
                : ['Booklet', 'Registration Form', 'Submission Form']
              return (
                <figure className={`program-artwork-piece program-awf-panel ${isDetails ? 'program-awf-details' : 'program-awf-registration'}`} key={asset.src}>
                  <img src={asset.src} alt={isDetails ? 'Pre-Event: Article Writing Fair and Workshop' : 'Guideline, registration, article submission and contact information'} />
                  {buttons.map((button, buttonIndex) => (
                    <div className="program-awf-button" key={button.src}>
                      <ArtworkImage src={button.src} alt={labels[buttonIndex]} to={button.to} />
                    </div>
                  ))}
                </figure>
              )
            }
            if (isNationalSeminar && asset.src.endsWith('/section-07.webp')) return null
            if (isNationalSeminar && asset.src.endsWith('/section-06.webp')) {
              const registration = sourceArtwork[6]
              return (
                <figure className="program-artwork-piece program-seminar-registration" key={asset.src}>
                  <img src={asset.src} alt="Register Now. Contact Nathan Kristiawan: LINE nathankristiawan, WhatsApp 082122244823, Instagram @taxplore.ui." />
                  <a href={registration.to ?? undefined} target="_blank" rel="noopener noreferrer" aria-label="Register for Seminar Nasional">
                    <img src={registration.src} alt="Click Here" />
                  </a>
                </figure>
              )
            }
            const sectionNumber = sourceArtwork.indexOf(asset) + 1
            if (((isAccountax || isTaxtion) && sectionNumber === 6) || (isTaxEssay && sectionNumber === 9)) {
              return (
                <figure className="program-artwork-piece program-accountax-registration" key={asset.src}>
                  <img src={asset.src} alt="For Guideline — Booklet. Register Now — Registration Form." />
                  {actions.map((action, actionIndex) => (
                    <a key={action.href} href={action.href} target="_blank" rel="noopener noreferrer" aria-label={action.label}>
                      <img src={`/assets/program-pages/accountax/${actionIndex === 0 ? 'booklet' : 'registration'}-button.svg`} alt={actionIndex === 0 ? 'Booklet' : 'Registration Form'} />
                    </a>
                  ))}
                </figure>
              )
            }
            const isLogo = asset.alt.toLowerCase() === 'logo.png'
            const isFirstContent =
              !isLogo &&
              artwork
                .slice(0, index)
                .every((item) => item.alt.toLowerCase() === 'logo.png')

            if (hiddenSections.includes(sectionNumber)) {
              const sectionActions = actions.filter(
                ({ afterSection }) => afterSection === sectionNumber,
              )

              return (
                <div className="program-artwork-actions" key={asset.src}>
                  {sectionActions.map((action) => (
                    <a
                      key={action.href}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {action.label}
                    </a>
                  ))}
                </div>
              )
            }

            if (isWorkshop && asset.src.endsWith('/section-05.webp')) {
              return (
                <figure className="program-artwork-piece program-workshop-registration" key={asset.src}>
                  <img src={asset.src} alt="Register Now!" />
                  <a href="https://bit.ly/PendaftaranWorkshopTXP2026" target="_blank" rel="noopener noreferrer" aria-label="Workshop Registration Form">
                    <img src="/assets/program-pages/copy-of-taxtion/registration-button.svg" alt="Registration Form" />
                  </a>
                </figure>
              )
            }

            const content = (
              <ArtworkImage
                src={asset.src}
                alt={getArtworkAlt(program.name, asset.alt, index)}
                to={asset.to}
              />
            )

            return isLogo ? (
              <div className="program-artwork-logo" key={asset.src}>
                {content}
              </div>
            ) : (
              <figure
                className={`program-artwork-piece${isFirstContent ? ' program-artwork-piece-first' : ''}`}
                key={asset.src}
              >
                {content}
              </figure>
            )
          })}
        </section>
      </div>
    </div>
  )
}
