import { Printer } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Brand({ compact = false }: { compact?: boolean }) {
  return <Link to="/" className="brand" aria-label="CampusPrint home"><span className="brand-mark"><Printer size={19} strokeWidth={2.1} /></span>{!compact && <span>campus<span className="brand-light">print</span></span>}</Link>
}
