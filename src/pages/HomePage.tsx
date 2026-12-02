import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { HomeLink } from '../components/navigation/HomeLink'
import { assets, programs, publications } from '../data/home'
import {
  studentCornerPath,
  studentResources as students,
} from '../data/studentCorner'

function StudentIcon({ icon }: { icon: (typeof students)[number]['icon'] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icon === 'library' && (
        <path d="M16 8.5C12.7 5.8 8.5 5.1 4 6.7v18c4.5-1.6 8.7-.9 12 1.8 3.3-2.7 7.5-3.4 12-1.8v-18c-4.5-1.6-8.7-.9-12 1.8Zm0 0v18M8 12h4m-4 5h4m8-5h4m-4 5h4" />
      )}
      {icon === 'brief' && (
        <path d="M8 4h11l6 6v18H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm11 0v7h6M11 16h9m-9 5h6m-6 4h3" />
      )}
      {icon === 'trophy' && (
        <path d="M10 5h12v9a6 6 0 0 1-12 0V5Zm0 3H5v3a6 6 0 0 0 5 6m12-9h5v3a6 6 0 0 1-5 6m-6 3v7m-6 0h12" />
      )}
    </svg>
  )
}

function StudentCarousel() {
  const [selection, setSelection] = useState<{
    index: number
    direction: number
  }>({
    index: 0,
    direction: 0,
  })
  const touch = useRef<{ x: number; y: number } | null>(null)
  const indexAt = (index: number, step: number) =>
    (index + step + students.length) % students.length
  const current = students[selection.index]

  function move(step: -1 | 1) {
    setSelection(({ index }) => ({
      index: indexAt(index, step),
      direction: step,
    }))
  }

  function selectionButton(step: -1 | 1) {
    const student = students[indexAt(selection.index, step)]
    return (
      <button
        type="button"
        className={`home-student-preview home-student-${student.icon}`}
        onClick={() => move(step)}
      >
        <span className="home-student-icon">
          <StudentIcon icon={student.icon} />
        </span>
        <span>{student.name}</span>
      </button>
    )
  }

  return (
    <div
      className="home-student-carousel"
      role="group"
      aria-label="Student Corner resources"
      onKeyDown={(event) => {
        if (!(event.target instanceof HTMLButtonElement)) return
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
      onTouchStart={(event) => {
        const point = event.touches[0]
        touch.current =
          event.touches.length === 1
            ? { x: point.clientX, y: point.clientY }
            : null
      }}
      onTouchCancel={() => {
        touch.current = null
      }}
      onTouchEnd={(event) => {
        const start = touch.current
        touch.current = null
        const end = event.changedTouches[0]
        if (!start || !end) return
        const dx = end.clientX - start.x
        if (
          Math.abs(dx) >= 45 &&
          Math.abs(dx) > Math.abs(end.clientY - start.y)
        )
          move(dx < 0 ? 1 : -1)
      }}
    >
      <div className="home-student-track">
        {selectionButton(-1)}
        <div className="home-student-stage">
          <div
            className={`home-student-selected home-student-${current.icon}`}
            key={current.icon}
            data-direction={selection.direction}
          >
            <div className="home-student-content">
              <h3>{current.name}</h3>
              <p>{current.description}</p>
              <HomeLink
                item={{
                  name: `Open ${current.name}`,
                  to: `${studentCornerPath}#${current.id}`,
                }}
                className="home-student-open"
              >
                Open<span className="sr-only"> {current.name}</span>
              </HomeLink>
            </div>
            <div className="home-student-photo">
              <img
                src={`${assets}/${current.photo}`}
                alt={current.photoAlt}
                loading="lazy"
              />
            </div>
          </div>
        </div>
        {selectionButton(1)}
      </div>
      <div className="home-student-controls">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous resource"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <p aria-live="polite" className="home-student-position">
          <span className="sr-only">{current.name}, resource </span>
          {selection.index + 1} / {students.length}
        </p>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next resource"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </div>
  )
}

export function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <img
          className="home-hero-backdrop"
          src={`${assets}/hero-campus.jpg`}
          alt=""
          fetchPriority="high"
          width="1920"
          height="1080"
        />
        <svg
          className="home-hero-ribbon"
          viewBox="0 0 1440 680"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient
              id="kostaf-hero-ribbon-color"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="515"
              x2="1440"
              y2="240"
            >
              <stop stopColor="#ed76ac" stopOpacity=".2" />
              <stop offset=".22" stopColor="#f495b8" />
              <stop offset=".48" stopColor="#78e3ee" />
              <stop offset=".71" stopColor="#b1eaa3" />
              <stop offset=".9" stopColor="#9ca5ff" />
              <stop offset="1" stopColor="#f495b8" stopOpacity=".25" />
            </linearGradient>
            <path
              id="kostaf-hero-ribbon-path"
              d="M -36 441 C 93 412 170 515 367 542 C 633 578 1038 566 1222 452 C 1358 368 1249 244 1172 191 C 1118 154 1185 109 1288 124 C 1350 133 1411 157 1478 121"
              pathLength="100"
            />
          </defs>
          <use
            href="#kostaf-hero-ribbon-path"
            className="home-hero-ribbon-base"
            vectorEffect="non-scaling-stroke"
          />
          <use
            href="#kostaf-hero-ribbon-path"
            className="home-hero-ribbon-glint"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="home-hero-content">
          <h1 id="home-title">
            <img
              src={`${assets}/hero-title.png`}
              srcSet={`${assets}/hero-title.png 1060w, ${assets}/hero-title-hd.png 2560w`}
              sizes="(max-width: 538px) 91vw, (max-width: 700px) 490px, (max-width: 1295px) 65vw, 842px"
              alt="KOSTAF FIA UI, Kelompok Studi Ilmu Administrasi Fiskal, Universitas Indonesia"
              width="1060"
              height="264"
            />
          </h1>
          <Link to="/about-us-2026" className="home-about-button">
            <img
              src={`${assets}/about-button.png`}
              alt="About Us"
              width="444"
              height="86"
            />
          </Link>
        </div>
      </section>

      <section
        id="tax-update"
        className="home-tax"
        aria-labelledby="tax-title"
        data-reveal
      >
        <div className="home-wrap">
          <div className="home-section-heading">
            <h2 id="tax-title">Tax Update</h2>
            <p>Explore KOSTAF’s publications and tax content.</p>
            <Link to="/tax-update" className="home-tax-all-link">View all Tax Updates →</Link>
          </div>
          <div className="home-tax-grid">
            {publications.map((item) => (
              <HomeLink key={item.to} item={item} className="home-tax-card">
                <span className="home-tax-cover">
                  <img
                    src={`${assets}/${item.image}.webp`}
                    alt={item.name}
                    loading="lazy"
                  />
                </span>
              </HomeLink>
            ))}
          </div>
        </div>
      </section>

      <section
        id="student-corner"
        className="home-student"
        aria-labelledby="student-title"
      >
        <div className="home-student-panel home-wrap">
          <div className="home-student-heading">
            <h2 id="student-title">
              Student <em>Corner</em>
            </h2>
            <p className="home-student-intro">
              Resources for learning, exploring tax, and getting competition
              support.
            </p>
          </div>
          <StudentCarousel />
        </div>
      </section>

      <section
        id="program"
        className="home-program home-wrap"
        aria-labelledby="program-title"
        data-reveal
      >
        <div className="home-section-heading">
          <h2 id="program-title">Our Programs</h2>
        </div>
        <ul className="home-program-gallery">
          {programs.map((item) => (
            <li key={item.to}>
              <HomeLink
                item={item}
                className={`home-program-card home-program-${item.image}`}
              >
                <span className="home-program-art">
                  <img
                    src={`${assets}/${item.image}.webp`}
                    alt=""
                    loading="lazy"
                  />
                </span>
                <strong>{item.name}</strong>
              </HomeLink>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="home-life home-wrap"
        aria-labelledby="life-title"
        data-reveal
      >
        <div className="home-life-copy">
          <h2 id="life-title">
            lifeat <strong>KOSTAF</strong>
          </h2>
          <p>
            Life at KOSTAF is an e-magazine about life inside Fiscal
            Administration. Find out what we’re up to!
          </p>
          <div className="home-life-links">
            <a
              href="https://instagram.com/lifeatkostaf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${assets}/instagram.png`}
                width="25"
                height="25"
                alt="Instagram"
              />{' '}
              /lifeatkostaf
            </a>
            <a
              href="https://tiktok.com/@lifeatkostaf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${assets}/tiktok.png`}
                width="25"
                height="25"
                alt="TikTok"
              />{' '}
              /@lifeatkostaf
            </a>
          </div>
        </div>
        <img
          className="home-life-visual"
          src="/assets/images/life-at-kostaf.png"
          alt="Life at KOSTAF social media pages on a laptop and phone"
          loading="lazy"
          width="944"
          height="627"
        />
      </section>
    </>
  )
}
