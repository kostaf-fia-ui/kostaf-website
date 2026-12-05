import { assets } from '../data/home'
import { studentCornerContent, studentResources } from '../data/studentCorner'
import { StudentCornerDetails } from '../components/student/StudentCornerDetails'
import '../styles/student-corner.css'

export function StudentCornerPage() {
  return (
    <div className="student-corner-page">
      <section
        className="student-corner-hero"
        aria-labelledby="student-corner-title"
      >
        <div className="home-wrap student-corner-hero-layout">
          <div>
            <h1 id="student-corner-title">
              Student{' '}
              <img
                className="student-corner-wordmark"
                src="/assets/student-corner/corner-wordmark.png"
                alt="Corner"
                width="1200"
                height="332"
              />
            </h1>
            <p>{studentCornerContent.heroDescription}</p>
          </div>
          <div className="student-corner-collage">
            <figure>
              <img
                src={studentCornerContent.heroImage}
                alt={studentCornerContent.heroImageAlt}
                width="1440"
                height="959"
                fetchPriority="high"
              />
              <figcaption>{studentCornerContent.heroCaption}</figcaption>
            </figure>
            <img
              className="student-corner-sticker"
              src={`${assets}/flower.png`}
              alt=""
              width="80"
              height="82"
            />
          </div>
        </div>
        <nav
          className="home-wrap student-corner-index"
          aria-label="Explore Student Corner"
        >
          {studentResources.map(({ id, name }) => (
            <a key={id} href={`#${id}`} className={`student-corner-${id}`}>
              {name}
              <span aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>
      </section>

      <div className="home-wrap student-corner-stack">
        {studentResources.filter(({ id }) => id !== 'competition-assistance').map(({ id, name, intro, photo, photoAlt, links }) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-title`}
            className={`student-corner-folder student-corner-${id}`}
          >
            <div className="student-corner-folder-content">
              <h2 id={`${id}-title`}>{name}</h2>
              <p>{intro}</p>
              {id === 'knowledge-vault' && <blockquote className="student-vault-quote">"{studentCornerContent.quote}" <cite>— {studentCornerContent.quoteAuthor}</cite></blockquote>}
              <ul>
                {links.map(({ title, label, url }) => {
                  const external = url.startsWith('https://')
                  return (
                    <li key={url}>
                      <a
                        href={url}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                      >
                        <span>
                          <strong>{title}</strong>
                          <small>{label}</small>
                        </span>
                        <span
                          className="student-corner-link-arrow"
                          aria-hidden="true"
                        >
                          {external ? '↗' : '↑'}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
            {id === 'tax-luthor' ? <a className="student-youtube-feature" href={`https://www.youtube.com/watch?v=${studentCornerContent.youtubeVideoId}`} target="_blank" rel="noopener noreferrer" aria-label="Watch a KOSTAF video on YouTube"><img src="/assets/student-corner/kostaf-youtube-preview.jpg" alt="KOSTAF FIA UI video thumbnail" loading="lazy" /><span className="student-youtube-play" aria-hidden="true">▶</span><span className="student-youtube-caption"><strong>ON KOSTAF YOUTUBE</strong><span>Watch a KOSTAF video <span aria-hidden="true">↗</span></span></span></a> : <div className="student-corner-photo"><img src={`${assets}/${photo}`} alt={photoAlt} loading="lazy" /></div>}
          </section>
        ))}
      </div>
      <StudentCornerDetails />
    </div>
  )
}
