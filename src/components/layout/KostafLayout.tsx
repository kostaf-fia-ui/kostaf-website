import { useEffect, useRef } from 'react'
import type { KeyboardEvent, MouseEvent } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { assets, publications } from '../../data/home'
import {
  programCatalog,
  programsPath,
  taxcussionPath,
  taxcussionPressPath,
} from '../../data/programs'
import { studentCornerPath, studentResources } from '../../data/studentCorner'
import { programPageArtwork } from '../../data/programPageArtwork'
import { HomeLink } from '../navigation/HomeLink'
import '../../styles/home.css'

const socials = [
  {
    name: 'Instagram',
    icon: 'instagram',
    to: 'https://instagram.com/kostaffiaui',
  },
  { name: 'TikTok', icon: 'tiktok', to: 'https://tiktok.com/@lifeatkostaf' },
  {
    name: 'YouTube',
    icon: 'youtube',
    to: 'https://www.youtube.com/channel/UCl17wux0ejSXhGWX2xYqWBQ',
  },
  { name: 'X', icon: 'x', to: 'https://x.com/kostaffiaui' },
  {
    name: 'Spotify',
    icon: 'spotify',
    to: 'https://open.spotify.com/show/3XKzOKdojJWRZS1mLpmzf6',
  },
]

function SocialLinks() {
  return (
    <ul className="home-social-links">
      {socials.map(({ name, icon, to }) => (
        <li key={name}>
          <a
            href={to}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
          >
            <img src={`${assets}/${icon}.png`} alt="" width="24" height="24" />
          </a>
        </li>
      ))}
    </ul>
  )
}

const programMenu = [
  { name: 'All', to: programsPath },
  ...programCatalog.map(({ name, to }) => ({ name, to })),
]
const navigationGroups = [
  {
    name: 'Student Corner',
    links: [
      { name: 'All', to: studentCornerPath },
      ...studentResources.map(({ name, id }) => ({
        name,
        to: `${studentCornerPath}#${id}`,
      })),
    ],
  },
  { name: 'Programs', links: programMenu },
  {
    name: 'Tax Update',
    links: [{ name: 'All', to: '/tax-update' }, ...publications.map(({ name, to }) => ({ name, to }))],
  },
]

function NavGroup({
  group,
  disclosureName,
  pathname,
}: {
  group: (typeof navigationGroups)[number]
  disclosureName: string
  pathname: string
}) {
  const isCurrent = group.links.some(
    ({ to }) => to.split('#', 1)[0] === pathname,
  ) || (group.name === 'Programs' && pathname === taxcussionPressPath) || (group.name === 'Tax Update' && (pathname.startsWith('/fiscals-lab/') || pathname.startsWith('/rujak/')))
  return (
    <details
      className={
        group.links.length > 7
          ? 'home-nav-group home-nav-group-wide'
          : 'home-nav-group'
      }
      name={disclosureName}
    >
      <summary aria-current={isCurrent ? 'true' : undefined}>
        {group.name}
      </summary>
      <ul>
        {group.links.map((item) => (
          <li key={item.to}>
            <HomeLink item={item} />
          </li>
        ))}
      </ul>
    </details>
  )
}

function HomeNavItems({ disclosureName }: { disclosureName: string }) {
  const { pathname } = useLocation()
  return (
    <>
      <NavLink to="/about-us-2026" end>
        About Us
      </NavLink>
      {navigationGroups.map((group) => (
        <NavGroup
          key={group.name}
          group={group}
          disclosureName={disclosureName}
          pathname={pathname.replace(/\/$/, '')}
        />
      ))}
      <NavLink className="home-nav-cta" to="/recruitment-2026">
        Recruitment
      </NavLink>
    </>
  )
}

function closeNavigation(event: MouseEvent<HTMLElement>) {
  if ((event.target as HTMLElement).closest('a')) {
    event.currentTarget
      .querySelectorAll<HTMLDetailsElement>('details[open]')
      .forEach((menu) => {
        menu.open = false
      })
  }
}

function handleNavEscape(event: KeyboardEvent<HTMLElement>) {
  if (event.key !== 'Escape') return
  const menu = (event.target as HTMLElement).closest<HTMLDetailsElement>(
    'details[open]',
  )
  if (menu) {
    menu.open = false
    menu.querySelector('summary')?.focus()
  }
}

export function KostafLayout() {
  const { pathname, hash } = useLocation()
  const isStudentCorner = pathname.replace(/\/$/, '') === studentCornerPath
  const isTaxcussionPage = [taxcussionPath, taxcussionPressPath].includes(
    pathname.replace(/\/$/, ''),
  )
  const isTaxplorePage = pathname.replace(/\/$/, '') === '/taxplore'
  const isTaxploreEventPage =
    isTaxplorePage || Boolean(programPageArtwork[pathname.replace(/\/$/, '')])
  const home = useRef<HTMLDivElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      const navigation = header.current
      if (!navigation || navigation.contains(event.target as Node)) return
      navigation
        .querySelectorAll<HTMLDetailsElement>('details[open]')
        .forEach((menu) => {
          menu.open = false
        })
    }

    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [])

  useEffect(() => {
    if (
      !home.current ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('home-revealed')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 },
    )

    home.current
      .querySelectorAll('[data-reveal]')
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  useEffect(() => {
    const currentPath = pathname.replace(/\/$/, '')
    const program = programCatalog.find(({ to }) => to === currentPath)
    document.title =
      pathname === '/about-us-2026'
        ? 'About Us | KOSTAF FIA UI'
        : isStudentCorner
          ? 'Student Corner | KOSTAF FIA UI'
          : currentPath === programsPath
            ? 'Our Programs | KOSTAF FIA UI'
            : program
              ? `${program.name} | KOSTAF FIA UI`
              : 'KOSTAF FIA UI'
    return () => {
      document.title = 'KOSTAF FIA UI'
    }
  }, [pathname, isStudentCorner])

  return (
    <div className="kostaf-home" ref={home} lang="en">
      <a href="#home-main" className="home-skip">
        Skip to content
      </a>
      <header className="home-header" ref={header}>
        <div className="home-header-inner">
          <Link className="home-brand" to="/">
            <img src={`${assets}/logo.png`} width="42" height="42" alt="" />{' '}
            KOSTAF FIA UI
          </Link>
          <nav
            className="home-nav"
            aria-label="Main navigation"
            onClick={closeNavigation}
            onKeyDown={handleNavEscape}
          >
            <HomeNavItems disclosureName="kostaf-main-menu" />
          </nav>
          <div className="home-header-social">
            <SocialLinks />
          </div>
          <details className="home-mobile" onKeyDown={handleNavEscape}>
            <summary>
              <span>Menu</span>
              <span className="home-menu-icon" aria-hidden="true" />
            </summary>
            <nav
              aria-label="Mobile navigation"
              onClick={(event) => {
                closeNavigation(event)
                if ((event.target as HTMLElement).closest('a')) {
                  const menu = event.currentTarget.closest('details')
                  if (menu) menu.open = false
                }
              }}
            >
              <HomeNavItems disclosureName="kostaf-mobile-menu" />
            </nav>
          </details>
        </div>
      </header>

      <main id="home-main" tabIndex={-1}>
        <Outlet />
      </main>

      {pathname === '/about-us-2026' || isStudentCorner ? (
        <footer
          className={
            isStudentCorner ? 'student-corner-footer' : 'about-page-footer'
          }
        >
          © 2026 KOSTAF FIA UI | #UnifyProgressive
        </footer>
      ) : (
        <footer className="home-footer">
          {!isTaxcussionPage && !isTaxploreEventPage && !pathname.startsWith('/fiscals-lab') && !pathname.startsWith('/rujak') && !['/tax-seminar', '/press-release-tax-seminar', '/tax-update', '/recruitment-2026'].includes(pathname.replace(/\/$/, '')) && (
            <div className="home-follow">
              <div className="home-follow-inner" data-reveal>
                <h2>Follow us on</h2>
                <SocialLinks />
              </div>
            </div>
          )}
          <div className="home-footer-about home-wrap">
            <img src={`${assets}/logo.png`} alt="" width="52" height="52" />
            <h2>KOSTAF FIA UI</h2>
            <p>
              KOSTAF stands for Kelompok Studi Ilmu Administrasi Fiskal FIA UI.
              Founded in 1983, it is a student organisation run by and for
              Fiscal Administration students.
            </p>
            <p className="home-copyright">
              © 2026 KOSTAF FIA UI | #UnifyProgressive
            </p>
          </div>
        </footer>
      )}
    </div>
  )
}
