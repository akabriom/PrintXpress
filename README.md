# CampusPrint

CampusPrint is a responsive campus printing website with a React + TypeScript student experience and a separate FastAPI service. This first foundation stage sets up navigation, page shells, a shared design system, environment based backend configuration, and an API health endpoint.

## Project layout

```text
src/                    React website
  components/           Shared shell, brand, and section heading
  pages/                Landing, student, shop, and placeholder route pages
backend/                FastAPI service
  app/config.py         Environment backed settings
  app/main.py           API app and health endpoint
  app/supabase_client.py Server-side Supabase client factory
```

## Run locally

### Website

Install Node.js and npm, then from the project root:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Vite serves the website at `http://localhost:5173`. `VITE_API_BASE_URL` points to the FastAPI origin.

### API

Use Python 3.10+ and from `backend/`:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

The health endpoint is `http://localhost:8000/api/health`; interactive API docs are at `/docs`.

## Supabase configuration

Copy `backend/.env.example` to `backend/.env` and set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` from the Supabase project settings. The service role key is read only by FastAPI and must never be added to a `VITE_*` variable or committed. `CORS_ORIGINS` should list the website origins separated by commas. The client factory is ready for backend use; no database operations are included in this foundation.

## Foundation scope

Included: all requested initial routes, responsive student landing/dashboard and shopkeeper dashboard shells, reusable components and a restrained shared visual system, environment based Supabase configuration, and API health check.

Not included yet: authentication, order creation/management, PDF uploads or processing, payments, printer simulation, and live Supabase Realtime behavior.
