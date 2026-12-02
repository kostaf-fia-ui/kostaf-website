import { useEffect, useRef, useState } from 'react'
import { taxcussionAssets, taxcussionGallery } from '../../data/taxcussion'

export function TaxcussionGallery() {
  const [selected, setSelected] = useState(0)
  const strip = useRef<HTMLUListElement>(null)
  const currentThumbnail = useRef<HTMLLIElement>(null)
  const touchStart = useRef<number | null>(null)
  const [name, alt] = taxcussionGallery[selected]
  const total = taxcussionGallery.length
  const photo = `${taxcussionAssets}/${name}.webp`

  useEffect(() => {
    const rail = strip.current
    const thumbnail = currentThumbnail.current
    if (!rail || !thumbnail) return
    if (
      thumbnail.offsetLeft < rail.scrollLeft ||
      thumbnail.offsetLeft + thumbnail.offsetWidth >
        rail.scrollLeft + rail.clientWidth
    ) {
      rail.scrollLeft =
        thumbnail.offsetLeft - (rail.clientWidth - thumbnail.offsetWidth) / 2
    }
  }, [selected])

  function advance(step: number) {
    setSelected((index) => (index + step + total) % total)
  }

  return (
    <section
      className="home-wrap taxcussion-gallery"
      aria-labelledby="taxcussion-gallery-heading"
    >
      <div className="taxcussion-gallery-heading">
        <div>
          <span>Taxcussion 2026</span>
          <h2 id="taxcussion-gallery-heading">Event gallery</h2>
        </div>
        <span className="taxcussion-gallery-heading-count">
          {String(selected + 1).padStart(2, '0')}
          <span>/</span>
          {String(total).padStart(2, '0')}
        </span>
      </div>
      <div
        className="taxcussion-spotlight"
        role="group"
        aria-roledescription="carousel"
        aria-label="Taxcussion event photos"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0]?.clientX ?? null
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current
          const end = event.changedTouches[0]?.clientX
          if (
            start !== null &&
            end !== undefined &&
            Math.abs(start - end) > 45
          ) {
            advance(start > end ? 1 : -1)
          }
          touchStart.current = null
        }}
      >
        <img
          className="taxcussion-spotlight-photo"
          key={name}
          src={photo}
          alt={alt}
          loading="lazy"
          decoding="async"
        />
        <span className="taxcussion-gallery-live" aria-live="polite">
          Photo {selected + 1} of {total}
        </span>
        <div className="taxcussion-gallery-controls">
          <button
            type="button"
            onClick={() => advance(-1)}
            aria-label="Previous photo"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => advance(1)}
            aria-label="Next photo"
          >
            →
          </button>
        </div>
      </div>
      <ul
        className="taxcussion-filmstrip"
        ref={strip}
        aria-label="Choose an event photo"
      >
        {taxcussionGallery.map(([file], index) => (
          <li
            key={file}
            ref={selected === index ? currentThumbnail : undefined}
          >
            <button
              type="button"
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <img
                src={`${taxcussionAssets}/thumbnails/${file}.webp`}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
