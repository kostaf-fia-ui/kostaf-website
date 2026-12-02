import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { assets } from '../data/home'
import articleArchive from '../data/publicationArticles.json'
import '../styles/publication-series.css'

export type ArchiveArticle = { volume: number; title: string; authors: string; date: string; body: string[]; image?: string; headerImage?: string; fullDocument?: string }
export type SeriesKind = 'fiscal' | 'rujak'

export function getSeriesArticles(kind: SeriesKind): ArchiveArticle[] {
  return articleArchive[kind]
}

function category(title: string) {
  if (/PPN|Pajak Pertambahan Nilai/i.test(title)) return 'VAT'
  if (/digital|PMSE|Core Tax|endorsement/i.test(title)) return 'Digital'
  if (/lingkungan|emission|rokok|cukai|menstruasi/i.test(title)) return 'Society'
  return 'Policy'
}

export function PublicationSeriesPage({ kind }: { kind: SeriesKind }) {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(6)
  const isFiscal = kind === 'fiscal'
  const articles = getSeriesArticles(kind)
  const categories = ['All', 'VAT', 'Digital', 'Society', 'Policy']
  const visible = useMemo(() => articles.filter((article) =>
    (filter === 'All' || category(article.title) === filter) &&
    `${article.title} ${article.authors}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())
  ), [articles, filter, query])
  const shown = isFiscal ? visible : visible.slice(0, visibleCount)
  const seriesName = isFiscal ? 'Fiscal’s Lab' : 'RUJAK'

  return <div className={`pub-page pub-${kind}`}>
    <section className="pub-hero">
      <div className="home-wrap pub-hero-inner">
        <div className="pub-hero-copy">
          <Link to="/tax-update" className="pub-back">← All Tax Updates</Link>
          <div className="pub-hero-heading">
            <h1>{isFiscal ? <>Fiscal’s <em>Lab.</em></> : <>RU<em>JAK.</em></>}</h1>
            <p>{isFiscal ? 'Student writing on fiscal policy, taxation, and the ideas behind the numbers.' : 'Rilis Isu Pajak: thoughtful takes on the tax issues behind everyday life.'}</p>
            <a className="pub-hero-jump" href="#issues">Browse articles <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="pub-hero-visual">
          <div className="pub-hero-frame"><img src={`${assets}/${isFiscal ? 'fiscals' : 'rujak'}.webp`} alt={`${seriesName} publication cover`} fetchPriority="high" /></div>
          <img className="pub-hero-flower" src={`${assets}/flower.png`} alt="" />
        </div>
      </div>
    </section>

    <section id="issues" className="pub-archive">
      <div className="home-wrap">
        <div className="pub-archive-heading">
          <div><h2>{isFiscal ? <>Explore the <em>lab.</em></> : <>Inside <em>RUJAK.</em></>}</h2><p>{articles.length} articles from the KOSTAF archive. Select one to read it here.</p></div>
          <label className="pub-search"><span className="sr-only">Search articles</span><input value={query} onChange={(event) => { setQuery(event.target.value); setVisibleCount(6) }} placeholder="Search by title or author" type="search" /></label>
        </div>
        <div className="pub-filters" role="group" aria-label="Filter articles by topic">
          {categories.map((item) => <button key={item} type="button" className={filter === item ? 'is-active' : ''} onClick={() => { setFilter(item); setVisibleCount(6) }} aria-pressed={filter === item}>{item}</button>)}
        </div>
        <div className="pub-results" aria-live="polite">Showing {shown.length} of {visible.length} {visible.length === 1 ? 'article' : 'articles'}</div>
        <div className="pub-issues">
          {shown.map((article, index) => <article className={`pub-issue ${filter === 'All' && !query && index === 0 ? 'pub-issue-featured' : ''}`} key={article.volume}>
            {article.image && <img className="pub-issue-image" src={article.image} alt={isFiscal ? '' : `RUJAK volume ${article.volume} cover`} loading="lazy" />}
            <span className="pub-issue-top"><span>VOL. {article.volume}</span><span>{category(article.title)}</span></span>
            <Link className="pub-issue-title" to={`/${isFiscal ? 'fiscals-lab' : 'rujak'}/vol-${article.volume}`}>{article.title}</Link>
            <span className="pub-issue-author">{article.authors}</span>
            <span className="pub-issue-bottom"><span>{article.date}</span><span className="pub-issue-actions"><Link to={`/${isFiscal ? 'fiscals-lab' : 'rujak'}/vol-${article.volume}`}>Read more ↗</Link>{article.fullDocument && <a href={article.fullDocument} target="_blank" rel="noopener noreferrer">Full document ↗</a>}</span></span>
          </article>)}
        </div>
        {!isFiscal && visibleCount < visible.length && <button className="pub-load-more" type="button" onClick={() => setVisibleCount((count) => count + 6)}>Load more <span aria-hidden="true">↓</span></button>}
        {visible.length === 0 && <p className="pub-empty">No articles match your search. Try another topic or keyword.</p>}
      </div>
    </section>
  </div>
}
