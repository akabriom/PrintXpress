import { ArrowRight, Clock3, FileClock, Printer, ScanLine, PlusCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'

export function StudentDashboard() {
  return <div className="portal-page student-page container">
    {/* Welcome Banner */}
    <section className="portal-hero">
      <div>
        <p className="eyebrow">STUDENT PORTAL</p>
        <h1>Your campus printing,<br /><span>in one place.</span></h1>
        <p>Pick a print option to get started. Your orders and updates will live here.</p>
      </div>
      <div className="portal-mark">
        <Printer size={24} />
        <span>MADE FOR<br />CAMPUS</span>
      </div>
    </section>

    {/* Quick Action Grid */}
    <section className="portal-content">
      <SectionHeading eyebrow="Get started" title="What would you like to do?" />
      <div className="action-grid">
        <Link to="/student/remote-print" className="action-card">
          <span className="action-icon"><FileClock /></span>
          <span className="card-kicker">PRINT AHEAD</span>
          <h3>Remote printing</h3>
          <p>Send your document before you arrive. Configure options and schedule pickup.</p>
          <span className="card-arrow"><ArrowRight size={17} /></span>
        </Link>

        <Link to="/student/walk-in" className="action-card">
          <span className="action-icon"><ScanLine /></span>
          <span className="card-kicker">AT THE SHOP</span>
          <h3>Walk-in printing</h3>
          <p>Start an order when you're at the print shop. Pay and print instantly.</p>
          <span className="card-arrow"><ArrowRight size={17} /></span>
        </Link>

        <Link to="/student/orders" className="action-card action-card-quiet">
          <span className="action-icon"><Clock3 /></span>
          <span className="card-kicker">YOUR ACTIVITY</span>
          <h3>Order history</h3>
          <p>See the status of your campus print orders and reorder easily.</p>
          <span className="card-arrow"><ArrowRight size={17} /></span>
        </Link>
      </div>
    </section>

    {/* Recent Orders Section */}
    <section className="portal-content">
      <SectionHeading eyebrow="YOUR ORDERS" title="Recent orders" />
      <div className="empty-state">
        <div className="empty-icon"><Printer size={21} /></div>
        <h3>No recent orders</h3>
        <p>Your print orders will appear here once you submit your first one.</p>
        <Link to="/student/remote-print" className="empty-note">
          <PlusCircle size={14} /> Start a new print job
        </Link>
      </div>
    </section>

    {/* Quick Stats */}
    <section className="portal-content">
      <div className="shop-metrics">
        <article>
          <span className="metric-icon"><FileClock size={18} /></span>
          <span className="metric-label">TOTAL PRINTED</span>
          <strong>—</strong>
          <small>Since you started using PrintXpress</small>
        </article>
        <article>
          <span className="metric-icon"><Clock3 size={18} /></span>
          <span className="metric-label">SAVINGS</span>
          <strong>—</strong>
          <small>Estimated time saved vs in-person</small>
        </article>
        <article>
          <span className="metric-icon"><Printer size={18} /></span>
          <span className="metric-label">FAVORITE</span>
          <strong>—</strong>
          <small>Most used print settings</small>
        </article>
      </div>
    </section>
  </div>
}