export function PagePlaceholder({
  title,
  description = 'Page placeholder. Content and design are pending.',
}: {
  title: string
  description?: string
}) {
  return (
    <section aria-labelledby="page-title">
      <h1
        id="page-title"
        className="text-3xl font-semibold tracking-tight sm:text-5xl"
      >
        {title}
      </h1>
      <p className="mt-4 text-slate-600">{description}</p>
    </section>
  )
}
