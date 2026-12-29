import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { ArrowRight, Camera, Mail, ScanLine, ImagePlus, AlertCircle, CheckCircle2 } from 'lucide-react'
import './card.css'

const api = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:8000' : '')).replace(/\/$/, '')
async function auth(path: string, data?: object) {
  if (!api) throw Error('College sign-in is awaiting setup. Please contact the print desk.')
  const response = await fetch(api + '/api/auth/' + path, {
    credentials: 'include', cache: 'no-store', signal: AbortSignal.timeout(15000),
    ...(data && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  }).catch(() => { throw Error('Cannot reach PrintXpress. Check your connection and try again.') })
  if (response.status === 401) throw Error('Invalid or expired code. Try again or rescan your card.')
  if (response.status === 429) throw Error('Too many scans. Wait a few minutes and try again.')
  if (!response.ok) throw Error('Card sign-in is unavailable. Contact the print desk.')
  return response.json()
}

export function StudentAccess() {
  const [valid, setValid] = useState<boolean>()
  useEffect(() => {
    let active = true
    const check = () => auth('session').then(() => active && setValid(true)).catch(() => active && setValid(false))
    void check()
    const timer = window.setInterval(check, 60000)
    return () => { active = false; clearInterval(timer) }
  }, [])
  if (valid === undefined) {
    return (
      <div className="session-check">
        <div className="session-check-card">
          <span className="spinner" aria-hidden="true" />
          <span>Checking session…</span>
        </div>
      </div>
    )
  }
  return valid ? <Outlet /> : <Navigate replace to="/login" />
}

export function SignOut() {
  const navigate = useNavigate()
  return (
    <button
      type="button"
      className="header-btn header-btn-ghost"
      onClick={() =>
        auth('logout', {})
          .then(() => navigate('/login', { replace: true }))
          .catch(() => alert('Could not sign out. Please retry.'))
      }
    >
      Sign out
    </button>
  )
}

export function CardLogin() {
  const navigate = useNavigate()
  const video = useRef<HTMLVideoElement>(null)
  const file = useRef<HTMLInputElement>(null)
  const [camera, setCamera] = useState(false)
  const [challenge, setChallenge] = useState('')
  const [pin, setPin] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [code, setCode] = useState('')

  useEffect(() => {
    if (!camera) return
    let closed = false
    let stream: MediaStream | undefined
    let timer = 0
    const stop = () => stream?.getTracks().forEach(track => track.stop())
    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}, audio:false})
        if (closed) return stop()
        const player = video.current!
        player.srcObject = stream
        await player.play()
        const {default: decode} = await import('jsqr')
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('2d', {willReadFrequently:true})!
        function tick() {
          if (closed) return
          if (player.readyState >= 2 && player.videoWidth) {
            const ratio = Math.min(1, 1000 / Math.max(player.videoWidth, player.videoHeight))
            const w = canvas.width = Math.round(player.videoWidth * ratio)
            const h = canvas.height = Math.round(player.videoHeight * ratio)
            context.drawImage(player, 0, 0, w, h)
            const qr = decode(context.getImageData(0,0,w,h).data, w, h)
            if (qr?.data) {
              stop()
              setCamera(false)
              setCode(qr.data)
              return
            }
          }
          timer = window.setTimeout(tick, 180)
        }
        tick()
      } catch {
        stop()
        if (!closed) {
          setCamera(false)
          setError('Camera unavailable. Allow camera access on HTTPS or choose a QR photo.')
        }
      }
    }
    void start()
    return () => { closed = true; clearTimeout(timer); stop() }
  }, [camera])

  async function photo(image: File) {
    setBusy(true)
    setError('')
    try {
      const {default: decode} = await import('jsqr')
      const bitmap = await createImageBitmap(image)
      const canvas = document.createElement('canvas')
      const ratio = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
      const w = canvas.width = Math.round(bitmap.width * ratio)
      const h = canvas.height = Math.round(bitmap.height * ratio)
      const context = canvas.getContext('2d')!
      context.drawImage(bitmap, 0, 0, w, h)
      bitmap.close()
      const qr = decode(context.getImageData(0,0,w,h).data, w, h)
      if (!qr?.data) throw Error()
      setCode(qr.data)
    } catch { setError('No QR found. Try a clear, closer photo of the square code.') }
    finally { setBusy(false) }
  }

  async function submit() {
    setBusy(true)
    setError('')
    try {
      if (!challenge) {
        const result = await auth('scan', {code})
        setChallenge(result.challenge)
        setCode('')
      } else {
        await auth('verify', {challenge,pin})
        await auth('session')
        navigate('/student', {replace:true})
      }
    } catch (e) { setError((e as Error).message) }
    finally { setBusy(false) }
  }

  return (
    <section className="card-entry">
      <form
        className="card-entry-form"
        onSubmit={e => {
          e.preventDefault()
          if (!busy && (code || challenge)) void submit()
        }}
      >
        <div className="card-step-row">
          <p className="eyebrow">Student Sign In · {challenge ? '02' : '01'} / 02</p>
          <span className="card-step-dots" aria-hidden="true">
            <i className="is-active" />
            <i className={challenge ? 'is-active' : ''} />
          </span>
        </div>

        <h1>{challenge ? 'Check your inbox' : code ? 'Card scanned' : 'Scan your library card'}</h1>
        <p className="card-entry-desc">
          {challenge
            ? 'If your card is registered, a six-digit code will arrive at your college email. It expires in 5 minutes.'
            : code
              ? 'Send a one-time verification code to the college email linked to this card.'
              : 'Centre the square QR code in the frame. Your camera image stays on this device.'}
        </p>

        {challenge ? (
          <>
            <div className="card-mail-wrap">
              <Mail size={24} strokeWidth={1.7} />
            </div>
            <input
              className="card-otp-input"
              autoFocus
              aria-label="Email code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              required
              placeholder="000000"
              value={pin}
              onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
            />
          </>
        ) : (
          <div className="card-view">
            {camera ? (
              <video ref={video} muted playsInline />
            ) : code ? (
              <CheckCircle2 size={60} strokeWidth={1.5} color="#34d399" />
            ) : (
              <ScanLine size={64} strokeWidth={1.2} />
            )}
            <span className={`card-reticle${code ? ' is-ready' : ''}`} aria-hidden="true" />
          </div>
        )}

        {error && (
          <p className="card-error" role="alert">
            <AlertCircle size={16} />
            <span>{error}</span>
          </p>
        )}

        <div className="card-actions">
          {challenge || code ? (
            <>
              <button className="btn btn-primary" disabled={busy} type="submit">
                {busy ? 'Please wait…' : challenge ? 'Sign in' : 'Send email code'}
                <ArrowRight size={16} />
              </button>
              <button
                className="btn btn-secondary"
                disabled={busy}
                type="button"
                onClick={() => {
                  setChallenge('')
                  setPin('')
                  setCode('')
                  setError('')
                }}
              >
                Scan again
              </button>
            </>
          ) : (
            <>
              <button
                className="btn btn-primary"
                disabled={busy}
                type="button"
                onClick={() => {
                  setError('')
                  setCamera(!camera)
                }}
              >
                <Camera size={16} />
                {camera ? 'Stop camera' : 'Open camera'}
              </button>
              {!camera && (
                <button
                  className="btn btn-secondary"
                  type="button"
                  disabled={busy}
                  onClick={() => file.current?.click()}
                >
                  <ImagePlus size={16} />
                  Choose QR photo
                </button>
              )}
              <input
                hidden
                ref={file}
                type="file"
                accept="image/*"
                onChange={e => {
                  const image = e.target.files?.[0]
                  if (image) void photo(image)
                  e.target.value = ''
                }}
              />
            </>
          )}
        </div>

        <p className="card-note">
          Operating the print desk? <Link to="/shop">Open shop dashboard preview</Link>
        </p>
      </form>
    </section>
  )
}
