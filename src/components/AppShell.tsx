import { Link, Outlet, useLocation } from 'react-router-dom'
import { Brand } from './Brand'

export function AppShell() {
  const isHome = useLocation().pathname === '/'

  return <div className={`site-shell min-h-screen${isHome ? ' is-home' : ''}`}><header className="site-header"><div className="container header-inner"><Brand /><nav className="header-nav" aria-label="Main navigation"><Link to="/student">Student portal</Link><Link to="/shop">Shop portal</Link><Link className="header-login" to="/login">Sign in</Link></nav></div></header><main><Outlet /></main><footer className="site-footer"><div className="container footer-inner"><Brand /><span>Thoughtfully printed, right on campus.</span><span>© {new Date().getFullYear()} PrintXpress</span></div></footer></div>
}
