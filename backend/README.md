# CampusPrint API

Run from this directory:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

Health check: `http://localhost:8000/api/health`; interactive API docs: `/docs`.
