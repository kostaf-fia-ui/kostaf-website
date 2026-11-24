import { Link } from 'react-router'

export function ArticleCard({
  slug,
  title,
  summary,
}: {
  slug: string
  title: string
  summary?: string
}) {
  return (
    <article className="rounded border border-slate-200 bg-white p-4">
      <h2 className="font-semibold">
        <Link
          className="underline"
          to={`/articles/${encodeURIComponent(slug)}`}
        >
          {title}
        </Link>
      </h2>
      {summary && <p className="mt-2 text-slate-600">{summary}</p>}
    </article>
  )
}
