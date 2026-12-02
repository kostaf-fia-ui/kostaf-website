type ProgramPageHeaderProps = {
  title: string
  category: string
  description: string
  logo: string
  logoAlt?: string
}

export function ProgramPageHeader({
  title,
  category,
  description,
  logo,
  logoAlt = '',
}: ProgramPageHeaderProps) {
  return (
    <header className="program-page-header">
      <div className="program-page-header-copy">
        <p className="program-page-header-kicker">
          <span>Program</span>
          <span aria-hidden="true">/</span>
          <span>{category}</span>
        </p>
        <h1>{title}</h1>
        <p className="program-page-header-description">{description}</p>
      </div>
      <div className="program-page-header-art">
        <img src={logo} alt={logoAlt} fetchPriority="high" />
      </div>
    </header>
  )
}
