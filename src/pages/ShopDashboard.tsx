import { ArrowUpRight, ArrowRight, ClipboardList, Clock3, Printer, User, CheckCircle, CreditCard } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

export function ShopDashboard() {
  return <div className="portal-page shop-page container">
    {/* Welcome Header */}
    <section className="portal-hero">
      <div>
        <p className="eyebrow">PRINTXPRESS · SHOP</p>
        <h1>Good morning.</h1>
        <p>Your print desk at a glance.</p>
      </div>
      <span className="shop-status"><Printer size={16} /><i /> Shop portal preview</span>
    </section>

    {/* Metrics Grid */}
    <section className="portal-content">
      <div className="shop-metrics">
        <article>
          <span className="metric-icon"><ClipboardList size={18} /></span>
          <span className="metric-label">ORDERS TODAY</span>
          <strong>—</strong>
          <small>Order tracking is coming soon</small>
        </article>
        <article>
          <span className="metric-icon"><Clock3 size={18} /></span>
          <span className="metric-label">IN PROGRESS</span>
          <strong>—</strong>
          <small>Live status will appear here</small>
        </article>
        <article>
          <span className="metric-icon"><Printer size={18} /></span>
          <span className="metric-label">READY TO PRINT</span>
          <strong>—</strong>
          <small>Your print queue will appear here</small>
        </article>
      </div>

      {/* Order Queue Panel */}
      <section className="queue-panel">
        <div className="queue-heading">
          <SectionHeading eyebrow="WORKSPACE" title="Order queue" />
          <span className="queue-pill">Preview</span>
        </div>
        <div className="empty-state">
          <div className="empty-icon"><ClipboardList size={21} /></div>
          <h3>Your workspace is ready</h3>
          <p>Incoming campus orders will show up here once order management is connected.</p>
          <span className="empty-note">
            <ArrowUpRight size={14} /> Orders from both student print options will be brought together here.
          </span>
        </div>
      </section>

      {/* Shop Controls */}
      <section className="portal-content">
        <SectionHeading eyebrow="CONTROLS" title="Quick actions" />
        <div className="action-grid">
          <div className="action-card action-card-quiet">
            <span className="action-icon"><Printer size={18} /></span>
            <span className="card-kicker">MANAGE</span>
            <h3>Printer status</h3>
            <p>Check machine availability and maintenance schedules.</p>
            <span className="card-arrow"><ArrowRight size={17} /></span>
          </div>
          <div className="action-card action-card-quiet">
            <span className="action-icon"><CreditCard size={18} /></span>
            <span className="card-kicker">PAYMENTS</span>
            <h3>Payment dashboard</span>
            <p>Track payments and manage pricing updates.</p>
            <span className="card-arrow"><ArrowRight size={17} /></span>
          </div>
          <div className="action-card action-card-quiet">
            <span className="action-icon"><User size={18} /></span>
            <span className="card-kicker">STUDENTS</span>
            <h3>Student access</h3>
            <p>Manage QR codes and verification settings.</p>
            <span className="card-arrow"><ArrowRight size={17} /></span>
          </div>
        </div>
      </section>

      {/* System Status */}
      <section className="portal-content">
        <SectionHeading eyebrow="SYSTEM STATUS" title="Current conditions" />
        <div className="action-grid">
          <div className="action-card">
            <span className="action-icon"><CheckCircle size={18} /></span>
            <span className="card-kicker">ALL SYSTEMS</span>
            <h3>Online & Ready</h3>
            <p>Printers and payment systems are operational.</p>
          </div>
          <div className="action-card">
            <span className="action-icon"><Clock3 size={18} /></span>
            <span className="card-kicker">CURRENT TIME</span>
            <h3>9:15 AM</h3>
            <p>Shop opens at 8:00 AM. Peak hours: 10-12 PM.</p>
          </div>
          <div className="action-card">
            <span className="action-icon"><Printer size={18} /></span>
            <span className="card-kicker">QUEUE</span>
            <h3>4 jobs waiting</h3>
            <p>Estimated wait: 8 minutes</p>
          </div>
        </div>
      </section>
    </section>
  </div>
}
