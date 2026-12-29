import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'

export interface PortalNavItem {
  label: string
  to?: string
  icon: LucideIcon
  planned?: boolean
}

export function PortalLayout({
  label,
  items,
  footnote,
  children,
}: {
  label: string
  items: PortalNavItem[]
  footnote: string
  children: ReactNode
}) {
  const { pathname } = useLocation()

  return (
    <div className="container portal-layout">
      <aside className="portal-sidebar" aria-label={label}>
        <span className="portal-side-label">{label}</span>
        <nav className="portal-side-nav">
          {items.map((item) => {
            const Icon = item.icon
            if (item.planned || !item.to) {
              return (
                <div key={item.label} className="portal-side-link is-planned" aria-disabled="true">
                  <span className="portal-side-link-inner">
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </span>
                  <span className="soon-pill">Soon</span>
                </div>
              )
            }
            const active = pathname === item.to
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`portal-side-link${active ? ' is-active' : ''}`}
              >
                <span className="portal-side-link-inner">
                  <Icon size={16} />
                  <span>{item.label}</span>
                </span>
              </Link>
            )
          })}
        </nav>
        <div className="portal-side-foot">
          <span className="eyebrow">Stage 1</span>
          <small>{footnote}</small>
        </div>
      </aside>

      <div className="portal-main">{children}</div>
    </div>
  )
}
