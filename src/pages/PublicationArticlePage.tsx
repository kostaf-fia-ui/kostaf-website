import { Link, useParams } from 'react-router'
import { getSeriesArticles, type SeriesKind } from './PublicationSeriesPage'
import '../styles/publication-article.css'

export function PublicationArticlePage({ kind }: { kind: SeriesKind }) {
  const { volume } = useParams()
  const articles = getSeriesArticles(kind)
  const index = articles.findIndex((item) => `vol-${item.volume}` === volume)
  const article = articles[index]
  const base = kind === 'fiscal' ? '/fiscals-lab' : '/rujak'
  const series = kind === 'fiscal' ? 'Fiscal’s Lab' : 'RUJAK'

  if (!article) return <main className="pub-article pub-article-missing"><div className="home-wrap"><h1>Article not found</h1><Link to={base}>← Back to {series}</Link></div></main>

  return <article className={`pub-article pub-article-${kind}`}>
    <header className="pub-article-header">
      <div className="home-wrap">
        <Link className="pub-article-back" to={base}>← {series}</Link>
        <div className="pub-article-meta"><span>VOL. {article.volume}</span><span>{article.date}</span></div>
        <h1>{article.title}</h1>
        <p className="pub-article-byline">By {article.authors}</p>
        {kind === 'fiscal' && article.image && <img className="pub-article-header-image" src={article.image} alt="" aria-hidden="true" />}
      </div>
    </header>
    <div className="home-wrap pub-article-layout">
      <aside className="pub-article-rail"><span>{series}</span><strong>Vol. {article.volume}</strong><Link to={base}>All articles ↗</Link></aside>
      <div className="pub-article-body">
        {kind === 'rujak' && article.image && <figure className="pub-article-cover"><img src={article.image} alt={`RUJAK volume ${article.volume} cover`} /><figcaption>RUJAK · Volume {article.volume}</figcaption>{article.fullDocument && <a className="pub-full-document" href={article.fullDocument} target="_blank" rel="noopener noreferrer">Full document <span aria-hidden="true">↗</span></a>}</figure>}
        {kind === 'rujak' && <p className="pub-article-note">Article overview from the KOSTAF RUJAK archive.</p>}
        {article.body.map((paragraph, paragraphIndex) => paragraph === 'REFERENSI' ? <h2 key={paragraphIndex}>References</h2> : <p key={paragraphIndex}>{paragraph}</p>)}
      </div>
    </div>
    <nav className="home-wrap pub-article-next" aria-label="More articles">
      {articles[index + 1] ? <Link to={`${base}/vol-${articles[index + 1].volume}`}><small>Previous issue</small><strong>Vol. {articles[index + 1].volume} ↗</strong></Link> : <span />}
      {articles[index - 1] ? <Link to={`${base}/vol-${articles[index - 1].volume}`}><small>Next issue</small><strong>Vol. {articles[index - 1].volume} ↗</strong></Link> : <span />}
    </nav>
  </article>
}
