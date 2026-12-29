import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  FileText,
  ScanLine,
  Shield,
  Clock,
  Sparkles,
  IndianRupee,
  Check,
} from 'lucide-react'
import { DashboardPreview } from '../components/DashboardPreview'
import { SpotlightCard } from '../components/SpotlightCard'

export function LandingPage() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="landing-page">
      {/* Hero with luminous vertical halftone beam */}
      <section className="hero-stage" aria-labelledby="home-title">
        <div className="hero-beam" aria-hidden="true">
          <div className="hero-beam-halo" />
          <div className="hero-beam-dots" />
          <div className="hero-beam-core" />
          <div className="hero-beam-core-sharp" />
        </div>

        <div className="container home-hero">
          <div className="home-hero-copy">
            <h1 id="home-title" className="hero-stagger hero-stagger-1">
              Campus Printing
              <br />
              <span>Without the Wait</span>
            </h1>
            <p className="home-hero-lede hero-stagger hero-stagger-2">
              Your local print shop, in your pocket. Send documents ahead, scan the counter QR, and inspect every page before it hits the queue.
            </p>
            <div className="home-actions hero-stagger hero-stagger-3">
              <Link to="/student" className="btn btn-primary">
                Open student portal
                <ArrowRight size={16} />
              </Link>
              <a href="#print-options" className="btn btn-secondary">
                How it works
                <ChevronDown size={15} />
              </a>
            </div>
          </div>

          <DashboardPreview />
        </div>
      </section>

      {/* Dual-mode printing */}
      <section id="print-options" className="landing-section" aria-labelledby="modes-title">
        <div className="container home-modes">
          <div className="home-section-intro reveal">
            <p className="eyebrow">Two modes</p>
            <h2 id="modes-title">Print on your time.</h2>
            <p>
              Submit remotely between lectures or scan in when you reach the counter. Both flows feed into one organised shop queue.
            </p>
          </div>

          <SpotlightCard
            to="/student/remote-print"
            className="home-mode-card home-mode-remote reveal reveal-delay-1"
          >
            <div className="mode-visual" aria-hidden="true">
              <span className="mode-visual-doc">
                <FileText size={17} />
                <Check size={13} />
              </span>
              <span className="mode-visual-upload">
                <span>REMOTE · R-001</span>
                <b />
              </span>
            </div>
            <span className="home-mode-index">01</span>
            <div className="home-mode-content">
              <strong>Print ahead</strong>
              <span>
                Upload PDFs from anywhere, pick copies and pickup slot, and collect once ready.
              </span>
              <span className="home-mode-link">
                Explore remote printing <ArrowRight size={14} />
              </span>
            </div>
          </SpotlightCard>

          <SpotlightCard
            to="/student/walk-in"
            className="home-mode-card home-mode-walkin reveal reveal-delay-2"
          >
            <div className="mode-visual" aria-hidden="true">
              <span className="mode-scan-frame">
                <ScanLine size={22} />
              </span>
              <span className="mode-token">
                <small>SAMPLE TOKEN</small>
                <b>W-001</b>
              </span>
            </div>
            <span className="home-mode-index">02</span>
            <div className="home-mode-content">
              <strong>Walk-in QR</strong>
              <span>
                Scan the shop QR at the counter to configure settings without waiting on shared PCs.
              </span>
              <span className="home-mode-link">
                Explore walk-in printing <ArrowRight size={14} />
              </span>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Core innovations */}
      <section id="features" className="landing-section" aria-labelledby="features-title">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">Planned platform pillars</p>
            <h2 id="features-title">Built for real campus shops.</h2>
            <p className="section-copy">
              Every module targets an actual bottleneck from the college Xerox counter — designed to ship incrementally.
            </p>
          </div>

          <div className="home-feature-grid">
            <SpotlightCard className="feature-item reveal">
              <span className="feature-icon">
                <Sparkles size={18} />
              </span>
              <h3>SmartPrep</h3>
              <p>
                Checks PDFs for blank pages, duplicates, page sizes, and orientation before printing — you stay in control.
              </p>
            </SpotlightCard>

            <SpotlightCard className="feature-item reveal reveal-delay-1">
              <span className="feature-icon">
                <IndianRupee size={18} />
              </span>
              <h3>SmartCost</h3>
              <p>
                Compares single-sided, duplex, and N-up layouts alongside stationery in one unified cart.
              </p>
            </SpotlightCard>

            <SpotlightCard className="feature-item reveal reveal-delay-2">
              <span className="feature-icon">
                <Clock size={18} />
              </span>
              <h3>SmartQueue</h3>
              <p>
                Simulated virtual printer allocation and estimated wait times so small jobs stop getting stuck.
              </p>
            </SpotlightCard>

            <SpotlightCard className="feature-item reveal reveal-delay-3">
              <span className="feature-icon">
                <Shield size={18} />
              </span>
              <h3>Privacy-first</h3>
              <p>
                Designed to delete uploaded PDFs and temporary previews after collection while keeping order metadata.
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Simple 3-step workflow */}
      <section className="landing-section" aria-labelledby="flow-title">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">How it flows</p>
            <h2 id="flow-title">Three clean steps from file to pickup.</h2>
          </div>

          <div className="workflow-grid">
            <div className="workflow-step reveal">
              <span className="workflow-num">STEP 01</span>
              <h3>Upload or scan</h3>
              <p>
                Bring a PDF remotely, import from Google Classroom (planned), or scan the shop QR on arrival.
              </p>
            </div>
            <div className="workflow-step reveal reveal-delay-1">
              <span className="workflow-num">STEP 02</span>
              <h3>Inspect &amp; configure</h3>
              <p>
                Review document warnings, choose pages, duplex or N-up layout, and add stationery in one cart.
              </p>
            </div>
            <div className="workflow-step reveal reveal-delay-2">
              <span className="workflow-num">STEP 03</span>
              <h3>Track &amp; collect</h3>
              <p>
                Follow shop acceptance, queue estimates, and pickup readiness without hovering at the counter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="landing-section" style={{ borderBottom: 'none' }} aria-label="Get started">
        <div className="container">
          <div className="closing-cta-band reveal">
            <div className="closing-cta-copy">
              <p className="eyebrow">PrintXpress · Campus platform</p>
              <h2>Ready to explore the workspace?</h2>
              <p>
                Preview the student portal, inspect the shopkeeper desk layout, or test card sign-in.
              </p>
            </div>
            <div className="closing-cta-actions">
              <Link to="/student" className="btn btn-primary">
                Open student portal
                <ArrowRight size={16} />
              </Link>
              <Link to="/shop" className="btn btn-secondary">
                Shop dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}