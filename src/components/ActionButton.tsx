import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

export function ActionButton({
  href,
  icon: Icon,
  title,
  description,
  kicker,
  arrow = false,
  quiet = false
}: {
  href: string
  icon: (props: any) => JSX.Element
  title: string
  description: string
  kicker?: string
  arrow?: boolean
  quiet?: boolean
}) {
  return (
    <Link to={href} className={`action-card ${quiet ? 'action-card-quiet' : ''}`}>
      <span className="action-icon"><Icon size={18} /></span>
      {kicker && <span className="card-kicker">{kicker}</span>}
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      {arrow && <span className="card-arrow"><ArrowRight size={17} /></span>}
    </Link>
  )
}

function ArrowRight({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}