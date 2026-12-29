import type { LucideIcon } from 'lucide-react'

export function StatCard({
  icon: Icon,
  label,
  value,
  subtitle,
}: {
  icon: LucideIcon
  label: string
  value: string | number
  subtitle?: string
}) {
  return (
    <article className="metric-card">
      <div className="metric-card-top">
        <span className="metric-label">{label}</span>
        <span className="metric-icon">
          <Icon size={16} />
        </span>
      </div>
      <strong className="metric-value">{value}</strong>
      {subtitle && <small className="metric-sub">{subtitle}</small>}
    </article>
  )
}