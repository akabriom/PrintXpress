import type { ReactNode } from 'react'

export function StatCard({
  icon: Icon,
  label,
  value,
  subtitle
}: {
  icon: (props: any) => JSX.Element
  label: string
  value: string | number
  subtitle?: string
}) {
  return (
    <article className="shop-metrics-article">
      <span className="metric-icon"><Icon size={18} /></span>
      <span className="metric-label">{label}</span>
      <strong className="metric-value">{value}</strong>
      {subtitle && <small className="metric-sub">{subtitle}</small>}
    </article>
  )
}