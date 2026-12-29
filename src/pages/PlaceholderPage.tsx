import { ArrowLeft, ArrowRight, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PortalLayout } from '../components/PortalLayout'
import { STUDENT_NAV } from './StudentDashboard'

export function PlaceholderPage({
  title,
  eyebrow,
  description,
}: {
  title: string
  eyebrow: string
  description: string
}) {
  return (
    <PortalLayout
      label="Student Portal"
      items={STUDENT_NAV}
      footnote="UI foundation. Upload, SmartPrep, cart, and live tracking connect in the next stages."
    >
      <Link to="/student" className="back-link">
        <ArrowLeft size={15} /> Back to student overview
      </Link>

      <section className="portal-auth">
        <span className="placeholder-icon">
          <FileText size={22} />
        </span>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="placeholder-copy">{description}</p>
        <div className="coming-soon">
          <span className="coming-dot" />
          Foundation preview
          <ArrowRight size={13} />
        </div>
        <p className="placeholder-footnote">
          This screen is styled and ready to connect as we implement backend storage and SmartPrep.
        </p>
      </section>
    </PortalLayout>
  )
}
