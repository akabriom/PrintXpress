# AGENTS.md — PrintXpress

Shared instructions and engineering conventions for Google Antigravity, OpenAI Codex, and all developer/AI coding tools working in this repository.

## Project Summary

**PrintXpress** (`campusprint-web` / `CampusPrint API`) is a smart campus printing platform for college students and campus Xerox/printing shop operators. It supports remote PDF ordering and QR-based walk-in orders, with planned modules for SmartPrep (document inspection), SmartCost (layout/cost optimization), SmartQueue (virtual printer scheduling across 5–6 simulated machines), unified printing + stationery cart, and ClassroomSync (Google Classroom import).

## Detected Tech Stack

### Frontend (`/`)
- **Framework:** React `19.1.0` + TypeScript `5.8.3`
- **Build tool:** Vite `6.3.0` (`@vitejs/plugin-react`)
- **Routing:** `react-router-dom` `7.6.0`
- **Styling:** Tailwind CSS `3.4.17` + PostCSS + custom design tokens and component CSS in `src/styles.css` and `src/pages/card.css`
- **Icons:** `lucide-react` `0.468.0`
- **QR decoding:** `jsqr` `1.4.0` (loaded dynamically in `CardLogin.tsx`)
- **Package manager:** `npm` (`package-lock.json`; CI uses Node 22 + `npm ci`)
- **Deployment config:** Vercel SPA rewrites (`vercel.json`)

### Backend (`backend/`)
- **Framework:** Python 3.10+ + FastAPI (`fastapi>=0.115,<1`)
- **Server:** Uvicorn (`uvicorn[standard]>=0.30,<1`)
- **Settings:** `pydantic-settings>=2.5,<3` (loads `backend/.env`)
- **Database / Storage SDK:** `supabase>=2.10,<3` (`backend/app/supabase_client.py` client factory; not yet connected to order endpoints)
- **Testing:** Python `unittest` (`backend/test_cards.py`)
- **Current persistence note:** Auth challenges, sessions, and `orders_db` in `backend/app/main.py` are currently **in-process memory only** (single worker). Do not claim Supabase persistence or physical Xerox hardware integration until implemented.

## Commands

### Frontend (run from repo root)
```bash
npm install        # install dependencies (or `npm ci` for clean CI match)
npm run dev        # start Vite dev server on http://localhost:5173
npm run build      # type-check + production bundle (`tsc -b && vite build`)
npm run preview    # preview production dist/ locally
```
- **Lint:** No lint script is currently configured in `package.json`. Use `npm run build` (`tsc -b && vite build`) as the required verification check.

### Backend (run from `backend/`)
```bash
python3 -m venv .venv
source .venv/bin/activate          # Windows PowerShell: .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload      # API on http://localhost:8000, docs at /docs
python3 -m unittest test_cards     # offline unit tests for card login (mirrors CI)
```

### CI
- `.github/workflows/card-build.yml` runs on pushes to `student-card-login`: `npm ci`, `npm run build`, and `python3 -m unittest test_cards` inside `backend/`.

## Folder Structure

```text
PrintXpress/
├── AGENTS.md                        # Shared AI agent rules & repo reference
├── STATE.md                         # Live project status, decisions, ownership & next steps
├── .agents/skills/handoff/SKILL.md  # Cross-tool / teammate handoff workflow skill
├── .github/workflows/card-build.yml # CI build + card login unit tests
├── index.html                       # Document title, fonts, favicon, dark meta
├── package.json                     # Frontend scripts & dependencies
├── tailwind.config.js               # Tailwind theme tokens
├── vercel.json                      # SPA rewrite config
├── public/                          # Static public assets (favicons / logo mark)
├── src/
│   ├── main.tsx                     # React entry point
│   ├── App.tsx                      # Route declarations & StudentAccess guard
│   ├── styles.css                   # Unified dark design system, layout, motion
│   ├── lib/
│   │   └── api.ts                   # Typed FastAPI client helpers
│   ├── components/
│   │   ├── AppShell.tsx             # Header, mobile drawer, ambient backdrop, footer
│   │   ├── Brand.tsx                # PrintXpress logo mark component
│   │   ├── PortalLayout.tsx         # Shared sidebar workspace for student/shop pages
│   │   ├── DashboardPreview.tsx     # Interactive landing hero preview (sample data)
│   │   ├── ActionButton.tsx         # Spotlight action card component
│   │   ├── StatCard.tsx             # KPI metric card component
│   │   ├── SectionHeading.tsx       # Reusable eyebrow + heading + copy block
│   │   └── SpotlightCard.tsx        # Cursor-tracking radial spotlight surface
│   └── pages/
│       ├── LandingPage.tsx          # Public marketing/overview landing page
│       ├── StudentDashboard.tsx     # Student workspace shell (/student)
│       ├── ShopDashboard.tsx        # Shopkeeper operational preview (/shop)
│       ├── CardLogin.tsx            # Library-card QR + email OTP auth & StudentAccess
│       ├── card.css                 # CardLogin styles aligned to main design system
│       └── PlaceholderPage.tsx      # Preview screen for upcoming student routes
└── backend/
    ├── requirements.txt             # FastAPI / Uvicorn / Pydantic / Supabase deps
    ├── test_cards.py                # Offline unit tests for card lookup/auth
    └── app/
        ├── main.py                  # FastAPI app, CORS, health, demo order endpoints
        ├── config.py                # Environment-backed Settings (`backend/.env`)
        ├── supabase_client.py       # Server-side Supabase client factory
        ├── cards.py                 # Private CSV card roster loader/matcher
        └── login.py                 # Card QR scan, email OTP, cookie session router
```

## Architectural & Product Conventions

1. **Dual-mode printing workflow:** Keep remote (`R-*`) and walk-in (`W-*`) flows distinct. Remote orders require confirmed payment before printing; walk-in counter orders remain `pending` until explicitly confirmed by staff.
2. **Backend is authoritative:** Pricing, state transitions, payment status, token generation, and role checks belong on FastAPI. Never trust prices or privileged flags sent by the browser.
3. **Secrets stay server-side:** Never expose `SUPABASE_SERVICE_ROLE_KEY`, `CARD_CSV`, SMTP credentials, or Google OAuth secrets to `VITE_*` variables or committed files.
4. **Honesty over fake functionality:** Clearly label sample/illustrative UI previews and simulated virtual printers. Never pass hardcoded demo numbers off as live backend data.
5. **Motion & accessibility:** Keep animations restrained and wrapped with `prefers-reduced-motion` support. Use semantic HTML, visible focus rings, and crisp contrast on dark surfaces.
6. **Card login separation:** Preserve `StudentAccess`, `SignOut`, `CardLogin` camera/photo QR decoding, and `auth()` semantics unless explicitly tasked with changing auth.

## Collaboration Rules (Strict)

- **Always read `STATE.md` before starting any task.**
- **Never edit `main` directly;** work on feature branches (`feat/<name>`) and only modify files within the assigned task scope. (Exception: only commit directly to `main` if the repository owner explicitly instructs it.)
- **Never overwrite or revert existing architectural decisions logged in `STATE.md` without asking.**
- **Run the build/lint check before marking a task complete** (`npm run build` for frontend changes; `python3 -m unittest test_cards` in `backend/` for backend changes).
- **Always update `STATE.md` before ending a session or switching models** (use `.agents/skills/handoff/SKILL.md` for handoffs).
- **Keep steps small and scoped:** Complete, verify, and document one meaningful stage at a time instead of mixing unrelated refactors.
