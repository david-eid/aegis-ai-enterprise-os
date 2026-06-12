# Aegis AI

Aegis AI is an enterprise AI operating system MVP for companies that need executive intelligence across finance, risk, documents, and board reporting. The platform combines a FastAPI agent backend with a premium Next.js dashboard so teams can upload files, run financial analysis, score enterprise risk, generate executive reports, and monitor AI workflow activity from one command center.

## What The Platform Does

- Validates backend service health from the dashboard.
- Uploads enterprise documents through a FastAPI file endpoint.
- Runs financial intelligence on revenue, margin, cash, debt, and growth inputs.
- Runs risk intelligence across market, regulatory, cyber, and supplier exposure.
- Generates board-ready executive report summaries and decision requests.
- Shows loading, success, and error states for every workflow.
- Presents backend responses as polished enterprise cards instead of raw JSON.
- Ships with demo data so the dashboard looks useful before files are uploaded.

## Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS, lucide-react
- **Backend:** FastAPI, Python, Pydantic, Uvicorn
- **Architecture:** Monorepo with agent, service, schema, and dashboard layers
- **Design:** Dark enterprise UI with emerald/cyan accents, glassmorphism panels, stat cards, workflow cards, and an AI activity timeline

## Project Structure

```text
aegis-ai/
  backend/
    agents/       Agent orchestration classes
    services/     Financial, risk, report, and upload services
    schemas/      Pydantic API contracts
    uploads/      Local development upload storage
    main.py       FastAPI app and endpoint wiring
    config.py     Runtime settings and CORS config
  frontend/
    app/          Next.js App Router dashboard
    components/   Starter reusable UI components
    lib/          API client and demo data
    public/       Static assets
  docs/           Architecture notes
```

## Run Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8001
```

Backend health:

```text
http://127.0.0.1:8001/health
```

## Run Frontend

```bash
cd frontend
npm install
npm run dev -- --hostname 127.0.0.1 --port 3000
```

Open:

```text
http://127.0.0.1:3000
```

The frontend reads `NEXT_PUBLIC_API_BASE_URL` and defaults to:

```text
http://127.0.0.1:8001
```

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Service health and environment check |
| `POST` | `/api/uploads` | Upload a file with multipart form data |
| `POST` | `/api/analyze/financial` | Analyze company financial posture |
| `POST` | `/api/analyze/risk` | Score enterprise risk exposure |
| `POST` | `/api/reports/executive` | Generate an executive report brief |

## Screenshots

Add product screenshots here as the UI evolves:

- Dashboard command center
- Upload Center workflow
- Financial Intelligence response
- Risk Intelligence response
- Executive Report response

## Environment

Copy `.env.example` to `.env` and adjust values as needed.

```env
APP_NAME=Aegis AI
APP_ENV=development
API_CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
UPLOAD_DIR=uploads
MAX_UPLOAD_MB=25
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8001
```
