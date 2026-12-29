import {
  LayoutDashboard,
  ClipboardList,
  Clock3,
  Printer,
  CreditCard,
  SlidersHorizontal,
  UserCheck,
  ArrowUpRight,
} from 'lucide-react'
import { PortalLayout, type PortalNavItem } from '../components/PortalLayout'
import { SectionHeading } from '../components/SectionHeading'
import { StatCard } from '../components/StatCard'
import { ActionButton } from '../components/ActionButton'

const SHOP_NAV: PortalNavItem[] = [
  { label: 'Overview', to: '/shop', icon: LayoutDashboard },
  { label: 'Order queue', icon: ClipboardList, planned: true },
  { label: 'Virtual printers', icon: Printer, planned: true },
  { label: 'Pricing rules', icon: SlidersHorizontal, planned: true },
  { label: 'Payments', icon: CreditCard, planned: true },
  { label: 'Student access', icon: UserCheck, planned: true },
]

const VIRTUAL_SLOTS = [
  { id: 'PX-01', role: 'A4 B&W / Duplex', status: 'idle', label: 'Simulated · Idle' },
  { id: 'PX-02', role: 'A4 B&W / Duplex', status: 'idle', label: 'Simulated · Idle' },
  { id: 'PX-03', role: 'A4 B&W / High-vol', status: 'idle', label: 'Simulated · Idle' },
  { id: 'PX-04', role: 'A4 Colour', status: 'idle', label: 'Simulated · Idle' },
  { id: 'PX-05', role: 'A3 / Mixed', status: 'idle', label: 'Simulated · Idle' },
  { id: 'PX-06', role: 'Backup slot', status: 'offline', label: 'Simulated · Standby' },
] as const

export function ShopDashboard() {
  return (
    <PortalLayout
      label="Shopkeeper Desk"
      items={SHOP_NAV}
      footnote="Operational preview. Virtual printer simulation and real order management are planned for later stages."
    >
      <section className="portal-hero">
        <div className="portal-hero-copy">
          <p className="eyebrow">PrintXpress · Shop Desk</p>
          <h1>
            Print counter,
            <br />
            <span>at a glance.</span>
          </h1>
          <p>
            Manage incoming remote and walk-in orders, confirm counter payments, and balance jobs across virtual printers.
          </p>
        </div>
        <span className="portal-status-pill">
          <span className="live-dot live-dot-violet" />
          Shop UI preview
        </span>
      </section>

      <section className="metrics-grid" aria-label="Shop metrics">
        <StatCard
          icon={ClipboardList}
          label="Orders today"
          value="—"
          subtitle="Awaiting backend connection"
        />
        <StatCard
          icon={Clock3}
          label="Pending acceptance"
          value="—"
          subtitle="Incoming orders will queue here"
        />
        <StatCard
          icon={Printer}
          label="Ready for pickup"
          value="—"
          subtitle="Separate from collected state"
        />
      </section>

      <section className="panel-card">
        <div className="panel-head">
          <SectionHeading eyebrow="Workspace" title="Order queue" />
          <span className="preview-tag">Preview · No live feed</span>
        </div>
        <div className="empty-state">
          <div className="empty-icon">
            <ClipboardList size={20} />
          </div>
          <h3>Queue workspace ready</h3>
          <p>
            Incoming remote (R-001) and walk-in (W-001) orders will appear here with PDF inspection, payment status, and accept/reject controls.
          </p>
          <span className="empty-note">
            <ArrowUpRight size={14} /> Counter-payment orders stay pending until confirmed
          </span>
        </div>
      </section>

      <section className="panel-card">
        <div className="panel-head">
          <SectionHeading
            eyebrow="SmartQueue · Hardware simulation"
            title="Virtual printer fleet"
          >
            Physical Xerox hardware isn’t connected for the hackathon prototype; these 6 slots preview simulated scheduling.
          </SectionHeading>
          <span className="preview-tag">Simulation preview</span>
        </div>
        <div className="printer-grid">
          {VIRTUAL_SLOTS.map((slot) => (
            <div key={slot.id} className="printer-slot">
              <div className="printer-slot-info">
                <span className="printer-slot-name">{slot.id}</span>
                <span className="printer-slot-sub">{slot.role}</span>
              </div>
              <span
                className={`printer-badge ${
                  slot.status === 'idle' ? 'is-idle' : 'is-offline'
                }`}
              >
                {slot.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Planned controls" title="Desk operations" />
        <div className="action-grid">
          <ActionButton
            icon={Printer}
            kicker="Manage"
            title="Printer states"
            description="Toggle simulated availability and reassign jobs when a virtual printer goes offline."
            quiet
          />
          <ActionButton
            icon={CreditCard}
            kicker="Pricing"
            title="Rates & payments"
            description="Configure A4/A3 print rates, stationery items, and confirm walk-in counter payments."
            quiet
          />
          <ActionButton
            icon={UserCheck}
            kicker="Access"
            title="Walk-in QR desk"
            description="Display the permanent shop QR code and manage counter handover tokens."
            quiet
          />
        </div>
      </section>
    </PortalLayout>
  )
}