import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { assets } from '../../data/home'

type HomeItem = { name: string; to: string; image?: string }

export function HomeLink({
  item,
  className,
  children,
  newTab = false,
}: {
  item: HomeItem
  className?: string
  children?: ReactNode
  newTab?: boolean
}) {
  const { pathname, hash } = useLocation()
  const target = item.to.startsWith('/') ? new URL(item.to, 'https://kostaf.local') : null
  const isCurrent = target
    ? pathname.replace(/\/$/, '') === target.pathname && hash === target.hash
    : false
  const label =
    children ??
    (item.image ? (
      <img
        src={`${assets}/${item.image}.webp`}
        alt={item.name}
        loading="lazy"
      />
    ) : (
      item.name
    ))

  const tabProps = newTab
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : undefined

  return item.to.startsWith('/') ? (
    <Link
      className={className}
      to={item.to}
      aria-current={isCurrent ? 'page' : undefined}
      {...tabProps}
    >
      {label}
    </Link>
  ) : (
    <a className={className} href={item.to} {...tabProps}>
      {label}
    </a>
  )
}
