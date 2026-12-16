import { ArrowLeft, ArrowRight, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'

export function PlaceholderPage({ title, eyebrow, description }: { title: string; eyebrow: string; description: string }) {
  return <div className="portal-page account-page container"><Link to="/student" className="back-link"><ArrowLeft size={15} /> Student portal</Link><section className="portal-auth"><span className="placeholder-icon"><FileText size={22} /></span><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="placeholder-copy">{description}</p><div className="coming-soon"><span className="coming-dot" /> Foundation preview <ArrowRight size={14} /></div><p className="placeholder-footnote">This part of PrintXpress is a starting point for the next stage.</p></section></div>
}
