import type { MouseEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'

function handleSpotlightMove(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  event.currentTarget.style.setProperty('--mx', `${x}px`)
  event.currentTarget.style.setProperty('--my', `${y}px`)
}

export function SpotlightCard({
  to,
  className = '',
  children,
}: {
  to?: string
  className?: string
  children: ReactNode
}) {
  if (to) {
    return (
      <Link
        to={to}
        onMouseMove={handleSpotlightMove}
        className={`spotlight-card ${className}`.trim()}
      >
        {children}
      </Link>
    )
  }

  return (
    <div
      onMouseMove={handleSpotlightMove}
      className={`spotlight-card ${className}`.trim()}
    >
      {children}
    </div>
  )
}
