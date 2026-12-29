import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  FileUp,
  ScanLine,
  Sparkles,
  IndianRupee,
  ShoppingBag,
  Clock3,
  BookOpen,
  Search,
  Printer,
} from 'lucide-react'

type PreviewMode = 'queue' | 'savings'

const DATASETS: Record<
  PreviewMode,
  {
    heading: string
    sub: string
    metricLabel: string
    metricValue: string
    metricUnit: string
    bars: { label: string; height: number; tip: string }[]
    sideTitle: string
    sideValue: string
    leftStat: { val: string; label: string; pct: number }
    rightStat: { val: string; label: string; pct: number }
  }
> = {
  queue: {
    heading: 'Campus print desk',
    sub: 'Illustrative SmartQueue view · 6 virtual printers',
    metricLabel: 'Estimated queue load',
    metricValue: '142',
    metricUnit: 'pages active',
    bars: [
      { label: '09h', height: 46, tip: '32 pgs' },
      { label: '10h', height: 78, tip: '68 pgs' },
      { label: '11h', height: 60, tip: '49 pgs' },
      { label: '12h', height: 92, tip: '84 pgs' },
      { label: '13h', height: 52, tip: '41 pgs' },
      { label: '14h', height: 84, tip: '76 pgs' },
      { label: '15h', height: 64, tip: '55 pgs' },
      { label: '16h', height: 72, tip: '62 pgs' },
      { label: '17h', height: 44, tip: '30 pgs' },
      { label: '18h', height: 56, tip: '44 pgs' },
    ],
    sideTitle: 'Virtual printers',
    sideValue: '5 / 6 ready',
    leftStat: { val: '94 pages', label: 'Remote orders', pct: 66 },
    rightStat: { val: '48 pages', label: 'Walk-in QR', pct: 34 },
  },
  savings: {
    heading: 'SmartCost estimate',
    sub: 'Illustrative comparison for a 40-page PDF',
    metricLabel: '2-up double-sided',
    metricValue: '10',
    metricUnit: 'physical sheets',
    bars: [
      { label: '1-up', height: 100, tip: '40 sheets' },
      { label: 'Dup', height: 58, tip: '20 sheets' },
      { label: '2-up', height: 58, tip: '20 sheets' },
      { label: '2+D', height: 34, tip: '10 sheets' },
      { label: '4-up', height: 34, tip: '10 sheets' },
      { label: '4+D', height: 22, tip: '5 sheets' },
      { label: 'Sel', height: 48, tip: '16 sheets' },
      { label: 'B&W', height: 70, tip: 'Std rate' },
      { label: 'Clr', height: 86, tip: 'Color rate' },
      { label: 'A3', height: 62, tip: 'Large sheet' },
    ],
    sideTitle: 'Paper reduction',
    sideValue: '−75% sheets',
    leftStat: { val: '40 sheets', label: 'Single-sided 1-up', pct: 100 },
    rightStat: { val: '10 sheets', label: 'Double-sided 2-up', pct: 25 },
  },
}

const SIDE_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Remote Print', icon: FileUp },
  { label: 'Walk-in QR', icon: ScanLine },
  { label: 'SmartPrep', icon: Sparkles },
  { label: 'SmartCost', icon: IndianRupee },
  { label: 'Cart', icon: ShoppingBag },
  { label: 'Orders', icon: Clock3 },
  { label: 'ClassroomSync', icon: BookOpen },
]

export function DashboardPreview() {
  const [mode, setMode] = useState<PreviewMode>('queue')
  const [selectedIndex, setSelectedIndex] = useState<number>(5)
  const data = DATASETS[mode]

  return (
    <div className="preview-frame-wrap hero-stagger hero-stagger-4">
      <div className="preview-window" role="region" aria-label="PrintXpress interface preview">
        <aside className="preview-sidebar" aria-hidden="true">
          <div className="preview-sidebar-head">
            <span className="preview-mini-brand">
              <span className="preview-mini-mark">
                <Printer size={12} />
              </span>
              PrintXpress
            </span>
            <span className="preview-avatar">PX</span>
          </div>

          <div className="preview-search">
            <span className="preview-search-left">
              <Search size={12} />
              Search
            </span>
            <span className="preview-kbd">/</span>
          </div>

          <div className="preview-nav">
            {SIDE_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className={`preview-nav-item${item.active ? ' is-active' : ''}`}
                >
                  <Icon size={13} />
                  <span>{item.label}</span>
                </div>
              )
            })}
          </div>

          <div className="preview-sidebar-foot">UI Preview · Sample</div>
        </aside>

        <div className="preview-main">
          <div className="preview-topbar">
            <div className="preview-greeting">
              <h3>{data.heading}</h3>
              <p>{data.sub}</p>
            </div>
            <div className="preview-controls">
              <div className="preview-seg" role="tablist" aria-label="Preview view mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'queue'}
                  className={mode === 'queue' ? 'is-active' : ''}
                  onClick={() => {
                    setMode('queue')
                    setSelectedIndex(5)
                  }}
                >
                  SmartQueue
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'savings'}
                  className={mode === 'savings' ? 'is-active' : ''}
                  onClick={() => {
                    setMode('savings')
                    setSelectedIndex(3)
                  }}
                >
                  SmartCost
                </button>
              </div>
              <span className="preview-tag">
                <span className="live-dot live-dot-violet" />
                Demo preview
              </span>
            </div>
          </div>

          <div className="preview-grid">
            <div className="preview-panel">
              <div className="preview-panel-head">
                <div>
                  <span className="preview-panel-label">{data.metricLabel}</span>
                  <div className="preview-big-num">
                    {data.metricValue}
                    <span>{data.metricUnit}</span>
                  </div>
                </div>
                <Link to="/shop" className="preview-pill-white">
                  View shop desk
                </Link>
              </div>

              <div className="preview-chart" aria-label="Illustrative bar chart">
                {data.bars.map((bar, index) => (
                  <button
                    key={`${mode}-${bar.label}`}
                    type="button"
                    className={`chart-col${selectedIndex === index ? ' is-selected' : ''}`}
                    onClick={() => setSelectedIndex(index)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    aria-label={`${bar.label}: ${bar.tip}`}
                  >
                    <span className="chart-tooltip">{bar.tip}</span>
                    <span className="chart-bar-track">
                      <span className="chart-bar" style={{ height: `${bar.height}%` }} />
                    </span>
                    <span className="chart-label">{bar.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="preview-panel">
              <div className="preview-panel-head">
                <div>
                  <span className="preview-panel-label">{data.sideTitle}</span>
                  <div className="preview-big-num">{data.sideValue}</div>
                </div>
                <Link to="/student" className="preview-tag">
                  Portal
                </Link>
              </div>

              <div className="cost-split">
                <div className="cost-metric">
                  <strong>{data.leftStat.val}</strong>
                  <small>{data.leftStat.label}</small>
                  <div className="cost-bar-wrap">
                    <div
                      className="cost-bar-fill"
                      style={{ width: `${data.leftStat.pct}%` }}
                    />
                  </div>
                </div>
                <div className="cost-metric">
                  <strong>{data.rightStat.val}</strong>
                  <small>{data.rightStat.label}</small>
                  <div className="cost-bar-wrap">
                    <div
                      className="cost-bar-fill is-muted"
                      style={{ width: `${data.rightStat.pct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="preview-foot-strip">
            <span>
              <strong>Sample layout only</strong> — real orders, SmartPrep checks, and virtual printer scheduling connect in upcoming stages.
            </span>
            <div className="preview-legend">
              <span>
                <i style={{ background: '#7c5aff' }} />
                Active load
              </span>
              <span>
                <i style={{ background: '#ffffff' }} />
                Selected
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
