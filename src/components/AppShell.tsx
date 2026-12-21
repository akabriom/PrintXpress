import { SignOut } from '../pages/CardLogin'
import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Brand } from './Brand'

export function AppShell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleTouch = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' || !('vibrate' in navigator)) return
      if ((event.target as HTMLElement).closest('a, button')) navigator.vibrate(8)
    }
    document.addEventListener('pointerup', handleTouch)
    return () => document.removeEventListener('pointerup', handleTouch)
  }, [])

  return <div className={`site-shell min-h-screen${isHome ? ' is-home' : ''}`}><header className="site-header"><div className="container header-inner"><Brand /><nav className="header-nav" aria-label="Main navigation"><Link to="/student">Student portal</Link><Link to="/shop">Shop portal</Link>{pathname.startsWith('/student') ? <SignOut /> : <Link className="header-login" to="/login">Sign in</Link>}</nav></div></header><main key={pathname} className="route-transition"><Outlet /></main></div>
}

