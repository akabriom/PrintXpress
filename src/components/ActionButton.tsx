import { ArrowRight, type LucideIcon } from 'lucide-react'
import { SpotlightCard } from './SpotlightCard'

export function ActionButton({
  href,
  icon: Icon,
  title,
  description,
  kicker,
  arrow = false,
  quiet = false,
  tone = 'violet',
}: {
  href?: string
  icon: LucideIcon
  title: string
  description: string
  kicker?: string
  arrow?: boolean
  quiet?: boolean
  tone?: 'violet' | 'emerald'
}) {
  const toneClass = tone === 'emerald' ? 'action-card-emerald' : ''
  const quietClass = quiet ? 'action-card-quiet' : ''

  return (
    <SpotlightCard to={href} className={`action-card ${toneClass} ${quietClass}`}>
      <div className="action-card-top">
        <span className="action-icon">
          <Icon size={18} />
        </span>
        {arrow && (
          <span className="card-arrow">
            <ArrowRight size={15} />
          </span>
        )}
      </div>
      {kicker && <span className="card-kicker">{kicker}</span>}
      <h3>{title}</h3>
      <p>{description}</p>
    </SpotlightCard>
  )
}