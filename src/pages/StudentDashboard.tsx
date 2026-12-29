import {
  LayoutDashboard,
  FileUp,
  ScanLine,
  Clock3,
  BookOpen,
  ShoppingBag,
  Sparkles,
  Printer,
  FileClock,
  PlusCircle,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PortalLayout, type PortalNavItem } from '../components/PortalLayout'
import { SectionHeading } from '../components/SectionHeading'
import { ActionButton } from '../components/ActionButton'
import { StatCard } from '../components/StatCard'

export const STUDENT_NAV: PortalNavItem[] = [
  { label: 'Overview', to: '/student', icon: LayoutDashboard },
  { label: 'Remote print', to: '/student/remote-print', icon: FileUp },
  { label: 'Walk-in QR', to: '/student/walk-in', icon: ScanLine },
  { label: 'Orders', to: '/student/orders', icon: Clock3 },
  { label: 'SmartPrep', icon: Sparkles, planned: true },
  { label: 'Unified cart', icon: ShoppingBag, planned: true },
  { label: 'ClassroomSync', icon: BookOpen, planned: true },
]

export function StudentDashboard() {
  return (
    <PortalLayout
      label="Student Portal"
      items={STUDENT_NAV}
      footnote="UI foundation. Upload, SmartPrep, cart, and live tracking connect in the next stages."
    >
      <section className="portal-hero">
        <div className="portal-hero-copy">
          <p className="eyebrow">Student Workspace</p>
          <h1>
            Your campus printing,
            <br />
            <span>in one place.</span>
          </h1>
          <p>
            Choose remote or walk-in printing to prepare an order. Your live status and history will appear here.
          </p>
        </div>
        <span className="portal-status-pill">
          <span className="live-dot live-dot-violet" />
          Foundation preview
        </span>
      </section>

      <section className="metrics-grid" aria-label="Printing summary">
        <StatCard
          icon={FileClock}
          label="Pages printed"
          value="—"
          subtitle="Appears once orders connect"
        />
        <StatCard
          icon={Clock3}
          label="Active order"
          value="—"
          subtitle="Live ETA tracking coming soon"
        />
        <StatCard
          icon={Printer}
          label="Default setup"
          value="—"
          subtitle="Most-used print preference"
        />
      </section>

      <section>
        <SectionHeading eyebrow="Quick actions" title="What would you like to do?" />
        <div className="action-grid">
          <ActionButton
            href="/student/remote-print"
            icon={FileUp}
            kicker="Print ahead"
            title="Remote printing"
            description="Upload a PDF before reaching the shop, configure options, and pick a pickup slot."
            arrow
          />
          <ActionButton
            href="/student/walk-in"
            icon={ScanLine}
            kicker="At the counter"
            title="Walk-in QR"
            description="Start an order when you arrive at the Xerox shop. Pay online or at the counter."
            arrow
            tone="emerald"
          />
          <ActionButton
            href="/student/orders"
            icon={Clock3}
            kicker="Activity"
            title="Order history"
            description="Check past print settings, order tokens, statuses, and pickup readiness."
            arrow
            quiet
          />
        </div>
      </section>

      <section className="panel-card">
        <div className="panel-head">
          <SectionHeading eyebrow="Your orders" title="Recent orders" />
          <span className="preview-tag">Not connected</span>
        </div>
        <div className="empty-state">
          <div className="empty-icon">
            <Printer size={20} />
          </div>
          <h3>No orders yet</h3>
          <p>
            Once order submission and database storage are wired up, your active jobs and tokens will appear here in real time.
          </p>
          <Link to="/student/remote-print" className="empty-note">
            <PlusCircle size={14} /> Preview remote print flow
          </Link>
        </div>
      </section>
    </PortalLayout>
  )
}