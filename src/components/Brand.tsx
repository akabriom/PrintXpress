import { Printer } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Brand({ compact = false }: { compact?: boolean }) {
  return <Link to="/" className="brand" aria-label="PrintXpress home"><span className="brand-mark"><Printer size={19} strokeWidth={2.1} /></span>{!compact && <span>Print<span className="brand-light">Xpress</span></span>}</Link>
}
