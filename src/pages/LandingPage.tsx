import { ArrowRight, Check, ChevronDown, FileText, Printer, ScanLine } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export function LandingPage() {
  useEffect(() => {
    const tiles = document.querySelectorAll<HTMLElement>('.home-mode-card')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' })
    tiles.forEach((tile) => observer.observe(tile))
    return () => observer.disconnect()
  }, [])

  return <div className="landing-page">
    <section className="home-hero container" aria-labelledby="home-title">
      <div className="home-hero-copy">
        <span className="home-hero-badge"><span className="home-badge-icon"><Printer size={13} /></span> Your campus print shop, in one place</span>
        <h1 id="home-title">Your next print job<br /><span>starts here.</span></h1>
        <p className="home-hero-lede">Send a document ahead or scan in at the shop. Printing on campus, made easy.</p>
        <Link to="/student" className="button button-primary home-primary-cta">Open student portal <ArrowRight size={16} /></Link>
        <a href="#print-options" className="home-scroll-link">Explore print options <ChevronDown size={15} /></a>
        <div className="home-feature-rail" aria-label="PrintXpress features">
          <span><FileText size={15} /> Print ahead</span><i />
          <span><ScanLine size={15} /> Walk-in QR</span><i />
          <span><Check size={15} /> Campus pickup</span>
        </div>
      </div>
      <div className="home-hero-glow" aria-hidden="true" />
    </section>

    <section id="print-options" className="home-modes container" aria-labelledby="modes-title">
      <div className="home-section-intro">
        <p className="eyebrow">Two ways to get it done</p>
        <h2 id="modes-title">Print on your time.</h2>
        <p>Start from wherever you are, or scan in when you arrive. Either way, your campus shop is ready.</p>
      </div>
      <Link to="/student/remote-print" className="home-mode-card home-mode-remote">
        <div className="mode-visual mode-visual-remote" aria-hidden="true"><span className="mode-visual-doc"><FileText size={17} /><span><i /><i /><i /></span><Check size={12} /></span><span className="mode-visual-upload"><span>PDF READY</span><b /></span></div>
        <span className="home-mode-index">01</span>
        <span className="home-mode-content"><strong>Print ahead</strong><span>Send your document before you head to campus.</span><span className="home-mode-link">Explore remote printing <ArrowRight size={14} /></span></span>
      </Link>
      <Link to="/student/walk-in" className="home-mode-card home-mode-walkin">
        <div className="mode-visual mode-visual-walkin" aria-hidden="true"><span className="mode-scan-frame"><i /><i /><i /><i /><ScanLine size={24} /></span><span className="mode-token"><small>SAMPLE TOKEN</small><b>PX · 042</b></span></div>
        <span className="home-mode-index">02</span>
        <span className="home-mode-content"><strong>Print in person</strong><span>Scan the shop QR and get your order underway.</span><span className="home-mode-link">Explore walk-in printing <ArrowRight size={14} /></span></span>
      </Link>
    </section>

    <section className="home-brand-statement container" aria-label="PrintXpress promise">
      <div className="home-brand-message"><p>YOUR LOCAL PRINT SHOP, IN YOUR POCKET</p><h2>A better way to print.</h2></div>
      <div className="home-brand-points"><span><b>01</b> No more queue guesswork</span><span><b>02</b> One place for every order</span><span><b>03</b> Designed for campus</span></div>
      <Link to="/student" className="home-closing-cta" aria-label="Open the student portal"><ArrowRight size={18} /></Link>
    </section>
  </div>
}
