import { ArrowRight, Clock3, FileClock, Printer, ScanLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'

export function StudentDashboard() {
  return <div className="portal-page student-page container">
    <section className="portal-hero"><div><p className="eyebrow">STUDENT PORTAL</p><h1>Your campus printing,<br /><span>in one place.</span></h1><p>Pick a print option to get started. Your orders and updates will live here.</p></div><div className="portal-mark"><Printer size={24} /><span>MADE FOR<br />CAMPUS</span></div></section>
    <section className="portal-content"><SectionHeading eyebrow="Get started" title="What would you like to do?" /><div className="action-grid">
      <Link to="/student/remote-print" className="action-card"><span className="action-icon"><FileClock /></span><span className="card-kicker">PRINT AHEAD</span><h3>Remote printing</h3><p>Send your document to the campus shop before you arrive.</p><span className="card-arrow"><ArrowRight size={17} /></span></Link>
      <Link to="/student/walk-in" className="action-card"><span className="action-icon"><ScanLine /></span><span className="card-kicker">AT THE SHOP</span><h3>Walk-in printing</h3><p>Start an order when you’re at the print shop.</p><span className="card-arrow"><ArrowRight size={17} /></span></Link>
      <Link to="/student/orders" className="action-card action-card-quiet"><span className="action-icon"><Clock3 /></span><span className="card-kicker">YOUR ACTIVITY</span><h3>Order history</h3><p>See the status of your campus print orders.</p><span className="card-arrow"><ArrowRight size={17} /></span></Link>
    </div></section>
  </div>
}
