# STATE.md — PrintXpress Live Project Tracker

Last updated: `2026-12-29`

> Read this file before starting any task. Update it before ending a session, opening a PR, or switching AI tools/models.

## Architecture & Locked Decisions

- **Frontend:** React 19 + TypeScript + Vite 6 + Tailwind CSS 3 + `src/styles.css` custom design tokens, deployed via Vercel (`vercel.json` SPA rewrites).
- **Backend:** FastAPI (`backend/app/main.py`) with `pydantic-settings` config (`backend/app/config.py`) and server-side Supabase client factory (`backend/app/supabase_client.py`).
- **Authentication:** Library-card QR scan + 6-digit email OTP with cookie sessions (`backend/app/cards.py`, `backend/app/login.py`, `src/pages/CardLogin.tsx`). `StudentAccess` guards `/student/*`. Staff actions require `SHOP_EMAILS` allowlist membership plus a registered card.
- **Hardware constraint:** No physical Xerox machine integration for the hackathon prototype; SmartQueue uses a **6-slot simulated virtual printer fleet** (`PX-01`–`PX-06`).
- **Visual direction:** Deep obsidian dark UI with crisp typography (`Inter` + `JetBrains Mono`), shared `PortalLayout` sidebar workspace across student/shop portals, `SpotlightCard` micro-interactions, and `prefers-reduced-motion` support. Sample/preview widgets must stay clearly labeled.
- **Planned Google Classroom integration (ClassroomSync):** Keep separate from PID/card PrintXpress authentication; OAuth tokens stay server-side only.
- **Privacy policy target:** Delete original uploaded PDFs and temporary processed artifacts from storage after collection/termination while preserving order metadata.

## Completed Features

- [x] Unified responsive UI across Landing, Student portal shell, Shop dashboard preview, Placeholder routes, and CardLogin (`src/styles.css`, `src/pages/card.css`, `src/components/AppShell.tsx`, `src/components/PortalLayout.tsx`, `src/components/SpotlightCard.tsx`).
- [x] Interactive hero `DashboardPreview` component with SmartQueue / SmartCost segmented toggle and capsule bar chart (labeled illustrative preview).
- [x] Shared header with scroll-aware backdrop blur, active route states, mobile slide-down drawer, and unified footer.
- [x] Library-card QR login backend + offline unit tests (`backend/app/cards.py`, `backend/app/login.py`, `backend/test_cards.py`, PR #1 merged in `0c08243`).
- [x] Frontend QR camera / photo upload scanner and two-step OTP UI (`src/pages/CardLogin.tsx`, dynamic `jsqr` import).
- [x] FastAPI health endpoint (`/api/health`), CORS middleware, and demo in-memory order CRUD endpoints (`/api/orders`, `/api/payments/confirm`, `/api/stats`).
- [x] Multi-agent context system initialized (`AGENTS.md`, `STATE.md`, `.agents/skills/handoff/SKILL.md`).

## Active Work / Ownership

| Owner / Tool | Branch | Area / Files | Status | Notes |
| --- | --- | --- | --- | --- |
| *(unassigned)* | `feat/<task-name>` | — | Idle | Claim a row here before editing shared files |

## Known Issues / Next Steps

### Immediate UI / Brand Follow-ups (Queued)
- [ ] Replace placeholder logo icon with the clean PrintXpress mark (text removed) across the site and all favicons.
- [ ] Upgrade hero beam dots to a cursor-responsive interactive canvas/effect that subtly pulsates and reacts on hover.
- [ ] Replace the indigo/violet accent palette with a refined, non-cliché professional dark palette that complements pure obsidian black.

### Backend / API Gaps
- [ ] `src/lib/api.ts` does not yet include `credentials: 'include'` on order/payment/stats requests (needed to send session cookies to `backend/app/main.py`).
- [ ] `src/lib/api.ts` sends JSON bodies for `rejectOrder` and `confirmPayment`, whereas `backend/app/main.py` currently declares `reason` and `order_id` as plain query parameters — align request contracts before connecting order UI.
- [ ] `orders_db`, card auth challenges, and sessions are currently in-process memory only (not persisted in Supabase).
- [ ] `src/lib/api.ts` falls back to `'http://localhost:8000'` even outside dev (unlike `CardLogin.tsx`, which restricts the localhost fallback to `import.meta.env.DEV`).
- [ ] No ESLint/lint script is configured in `package.json`; rely on `npm run build` (`tsc -b && vite build`) until linting is added.

### Roadmap Next Steps (Stage 2+)
1. Configure Supabase environment variables and create normalized schema (`users`, `orders`, `order_items`, `print_jobs`, `printers`, `pricing`, `payments`, `order_status_history`).
2. Align `src/lib/api.ts` with backend auth/request contracts and connect student/shop dashboards to real API endpoints.
3. Implement PDF upload, Supabase Storage, SmartPrep (`PyMuPDF`), SmartCost authoritative pricing, unified cart, SmartQueue virtual printer simulation, file deletion policy, and ClassroomSync.

## Recent Build & Test Status

- Frontend build (`npm run build`): **Passing** (Vite v6 + `tsc -b`)
- Backend tests (`python3 -m unittest test_cards` in `backend/`): Not yet re-run in this session (last configured in `.github/workflows/card-build.yml`)
