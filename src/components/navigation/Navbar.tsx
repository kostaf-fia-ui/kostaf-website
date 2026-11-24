import { NavLink } from 'react-router'
import { pageGroups } from '../../data/pages'

export function Navbar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Main navigation" className="grid gap-4">
      {pageGroups.map(({ label, pages }) => (
        <div key={label}>
          <p className="mb-1 text-sm font-semibold">{label}</p>
          <ul className="flex flex-col flex-wrap gap-x-4 lg:flex-row">
            {pages.map(({ path, title }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end
                  onClick={onNavigate}
                  className="inline-block py-1 text-sm hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline"
                >
                  {title}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
