import { ArrowRight, Check, Clock3, FileText, Printer, ScanLine, Settings2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const steps = [
  { number: '01', title: 'Choose how to print', text: 'Send a file ahead of time, or start an order when you reach the shop.' },
  { number: '02', title: 'Make it yours', text: 'Set up your pages and preferences in a few clear steps.' },
  { number: '03', title: 'Pick up on campus', text: 'Your local print shop takes it from there. Collect when it suits you.' },
]

export function LandingPage() {
  return <div className="landing-page">
    <section className="home-hero container" aria-labelledby="home-title">
      <div className="home-hero-copy">
        <p className="home-brandline"><span className="home-brand-dot" /> PrintXpress <span className="home-brand-divider">/</span> Campus printing, made simple</p>
        <h1 id="home-title">Your next<br />print job starts<br /><span>here.</span></h1>
        <p className="home-hero-lede">Send it ahead or scan in at the shop. Your campus print shop, ready when you are.</p>
        <div className="home-hero-actions">
          <Link to="/student" className="button button-primary home-primary-cta">Open student portal <ArrowRight size={16} /></Link>
          <span className="home-availability"><span /> Built around campus life</span>
        </div>
      </div>

      <div className="home-preview-wrap" role="img" aria-label="Illustrative PrintXpress order preview showing a document and print settings">
        <div className="home-orbit home-orbit-one" /><div className="home-orbit home-orbit-two" />
        <div className="home-preview-window">
          <div className="preview-window-head"><span className="preview-brand-mark"><Printer size={14} /></span><span className="preview-window-title">New print order</span><span className="preview-window-dots"><i /><i /><i /></span></div>
          <div className="preview-content">
            <div className="preview-label-row"><span>DOCUMENT</span><span className="preview-step">01 <i /> 02</span></div>
            <div className="preview-file"><span className="preview-file-icon"><FileText size={19} /></span><span className="preview-file-name"><strong>lecture-notes.pdf</strong><small>PDF document · 2.4 MB</small></span><span className="preview-check"><Check size={14} /></span></div>
            <div className="preview-progress"><span /></div>
            <div className="preview-setting-heading"><span>PRINT SETTINGS</span><Settings2 size={14} /></div>
            <div className="preview-setting-grid"><div><small>LAYOUT</small><b>Double-sided</b></div><div><small>COLOUR</small><b>Black &amp; white</b></div></div>
            <div className="preview-bottom"><span><Clock3 size={13} /> Ready for pickup</span><span className="preview-sample">SAMPLE</span></div>
          </div>
        </div>
        <div className="preview-float"><span className="preview-float-icon"><Check size={14} /></span><span><b>File in place</b><small>One less thing to carry</small></span></div>
        <div className="home-preview-caption"><span>YOUR PRINT, YOUR WAY</span><span>01 / 02</span></div>
      </div>
    </section>

    <section className="home-modes container" aria-labelledby="modes-title">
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
        <div className="mode-visual mode-visual-walkin" aria-hidden="true"><span className="mode-scan-frame"><i /><i /><i /><i /><ScanLine size={24} /></span><span className="mode-token"><small>WALK-IN TOKEN</small><b>PX · 042</b></span></div>
        <span className="home-mode-index">02</span>
        <span className="home-mode-content"><strong>Print in person</strong><span>Scan the shop QR and get your order underway.</span><span className="home-mode-link">Explore walk-in printing <ArrowRight size={14} /></span></span>
      </Link>
    </section>

    <section className="home-how container" aria-labelledby="how-title">
      <div className="home-section-intro home-how-intro">
        <p className="eyebrow">How it works</p>
        <h2 id="how-title">The print shop, on your terms.</h2>
        <p>Whether you plan ahead or are already at the counter, getting your documents ready feels refreshingly straightforward.</p>
      </div>
      <div className="home-steps">
        {steps.map((step) => <article className="home-step" key={step.number}>
          <span className="home-step-number">{step.number}</span>
          <span className="home-step-line" />
          <div><h3>{step.title}</h3><p>{step.text}</p></div>
        </article>)}
      </div>
    </section>

    <section className="home-brand-statement container" aria-label="PrintXpress promise">
      <div className="home-brand-message"><p>YOUR LOCAL PRINT SHOP, IN YOUR POCKET</p><h2>A better way to print.</h2></div>
      <div className="home-brand-points"><span><b>01</b> No more queue guesswork</span><span><b>02</b> One place for every order</span><span><b>03</b> Designed for campus</span></div>
      <Link to="/student" className="home-closing-cta" aria-label="Open the student portal"><ArrowRight size={18} /></Link>
    </section>
  </div>
}
