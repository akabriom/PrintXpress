import { ArrowRight, FileClock, ScanLine } from 'lucide-react'
import { Link } from 'react-router-dom'

const steps = [
  { number: '01', title: 'Choose how to print', text: 'Send a file ahead of time, or start an order when you reach the shop.' },
  { number: '02', title: 'Make it yours', text: 'Set up your pages and preferences in a few clear steps.' },
  { number: '03', title: 'Pick up on campus', text: 'Your local print shop takes it from there. Collect when it suits you.' },
]

export function LandingPage() {
  return <div className="landing-page container">
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-copy">
        <p className="home-brandline">PrintXpress <span>·</span> Campus printing, made simple</p>
        <h1 id="home-title">Your next print job starts here.</h1>
      </div>
      <Link to="/student" className="button button-primary home-primary-cta">Open student portal <ArrowRight size={17} /></Link>
    </section>

    <section className="home-modes" aria-labelledby="modes-title">
      <div className="home-section-intro">
        <p className="eyebrow">Two ways to get it done</p>
        <h2 id="modes-title">Print on your time.</h2>
        <p>Start from wherever you are, or scan in when you arrive. Either way, your campus shop is ready.</p>
      </div>
      <Link to="/student/remote-print" className="home-mode-card home-mode-remote">
        <span className="home-mode-index">01</span>
        <span className="home-mode-icon"><FileClock size={19} /></span>
        <span className="home-mode-content"><strong>Print ahead</strong><span>Send your document before you head to campus.</span><span className="home-mode-link">Explore remote printing <ArrowRight size={14} /></span></span>
      </Link>
      <Link to="/student/walk-in" className="home-mode-card home-mode-walkin">
        <span className="home-mode-index">02</span>
        <span className="home-mode-icon"><ScanLine size={19} /></span>
        <span className="home-mode-content"><strong>Print in person</strong><span>Scan the shop QR and get your order underway.</span><span className="home-mode-link">Explore walk-in printing <ArrowRight size={14} /></span></span>
      </Link>
    </section>

    <section className="home-how" aria-labelledby="how-title">
      <div className="home-section-intro home-how-intro">
        <p className="eyebrow">How PrintXpress works</p>
        <h2 id="how-title">The print shop, on your terms.</h2>
        <p>Whether you plan ahead or are already at the counter, getting your documents ready feels refreshingly straightforward.</p>
      </div>
      <div className="home-steps">
        {steps.map((step) => <article className="home-step" key={step.number}>
          <span className="home-step-number">{step.number}</span>
          <div><h3>{step.title}</h3><p>{step.text}</p></div>
        </article>)}
      </div>
    </section>

    <section className="home-brand-statement" aria-label="PrintXpress promise">
      <div className="home-brand-message"><p>YOUR LOCAL PRINT SHOP, IN YOUR POCKET</p><h2>A better way to print.</h2></div>
      <div className="home-brand-points"><span><b>01</b> No more queue guesswork</span><span><b>02</b> One place for every order</span><span><b>03</b> Designed for campus</span></div>
    </section>
  </div>
}
