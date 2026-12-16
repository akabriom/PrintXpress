import { ArrowUpRight, ClipboardList, Clock3, Printer } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'

export function ShopDashboard() {
  return <div className="portal-page shop-page container">
    <section className="portal-hero"><div><p className="eyebrow">PRINTXPRESS · SHOP</p><h1>Good morning.</h1><p>Your print desk at a glance.</p></div><span className="shop-status"><i /> Shop portal preview</span></section>
    <section className="portal-content"><div className="shop-metrics">
      <article><span className="metric-icon"><ClipboardList size={18} /></span><span className="metric-label">ORDERS TODAY</span><strong>—</strong><small>Order tracking is coming soon</small></article>
      <article><span className="metric-icon"><Clock3 size={18} /></span><span className="metric-label">IN PROGRESS</span><strong>—</strong><small>Live status will appear here</small></article>
      <article><span className="metric-icon"><Printer size={18} /></span><span className="metric-label">READY TO PRINT</span><strong>—</strong><small>Your print queue will appear here</small></article>
    </div><section className="queue-panel"><div className="queue-heading"><SectionHeading eyebrow="WORKSPACE" title="Order queue" /><span className="queue-pill">Preview</span></div><div className="empty-state"><div className="empty-icon"><ClipboardList size={21} /></div><h3>Your workspace is ready</h3><p>Incoming campus orders will show up here once order management is connected.</p><span className="empty-note"><ArrowUpRight size={14} /> Orders from both student print options will be brought together here.</span></div></section></section>
  </div>
}
