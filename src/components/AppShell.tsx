import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'
import { SignOut } from '../pages/CardLogin'
import { Brand } from './Brand'

export function AppShell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isStudent = pathname.startsWith('/student')
  const isShop = pathname.startsWith('/shop')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  useEffect(() => {
    const handleTouch = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' || !('vibrate' in navigator)) return
      if ((event.target as HTMLElement).closest('a, button')) navigator.vibrate(8)
    }
    document.addEventListener('pointerup', handleTouch)
    return () => document.removeEventListener('pointerup', handleTouch)
  }, [])

  return (
    <div className={`site-shell${isHome ? ' is-home' : ''}`}>
      <div className="ambient-backdrop" aria-hidden="true" />

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Brand />

          <nav className="header-nav" aria-label="Main navigation">
            <Link to="/" className={`nav-link${isHome ? ' is-active' : ''}`}>
              Overview
            </Link>
            <Link to="/student" className={`nav-link${isStudent ? ' is-active' : ''}`}>
              Student
            </Link>
            <Link to="/shop" className={`nav-link${isShop ? ' is-active' : ''}`}>
              Shop desk
            </Link>
            {isHome && (
              <a href="#features" className="nav-link">
                Features
              </a>
            )}
          </nav>

          <div className="header-actions">
            {isStudent ? (
              <SignOut />
            ) : (
              <>
                <Link className="header-btn header-btn-ghost" to="/login">
                  Log In
                </Link>
                <Link className="header-btn header-btn-primary" to="/student">
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="header-mobile-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <div className={`mobile-drawer${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <Link to="/" className={isHome ? 'is-active' : ''}>
          Overview <ArrowRight size={15} />
        </Link>
        <Link to="/student" className={isStudent ? 'is-active' : ''}>
          Student portal <ArrowRight size={15} />
        </Link>
        <Link to="/shop" className={isShop ? 'is-active' : ''}>
          Shop dashboard <ArrowRight size={15} />
        </Link>
        {isStudent ? (
          <SignOut />
        ) : (
          <>
            <Link to="/login">Log In</Link>
            <Link to="/student" className="drawer-cta">
              Get Started <ArrowRight size={15} />
            </Link>
          </>
        )}
      </div>

      <main key={pathname} className="route-transition">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-meta">
            <Brand />
            <p>Your local campus print shop, in your pocket.</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/">Overview</Link>
            <Link to="/student">Student portal</Link>
            <Link to="/shop">Shop dashboard</Link>
            <Link to="/login">Card sign-in</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
