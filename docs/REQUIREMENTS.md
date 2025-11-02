# ⚙️ Requirements & Dev-Setup

## 🖥️ Development Environment
- **Editor**: Visual Studio Code (mit Vibecode Setup)
- **Extensions**:
  - GitHub Copilot
  - Claude (Sonnet 3.5 / 3.7 / 4)
  - GPT (4.1, 5, 5 mini, o4-mini Preview)
  - Gemini 2.5 Pro

---

## 🧠 LLM Usage Strategy
- **Claude (Sonnet)** → primär für **Frontend-Entwicklung** (Next.js, Tailwind, React)
- **GPT-4.1 / GPT-5** → für **Backend-Logik, Security & Architektur** (FastAPI, DB, SSRF-Guards)
- **ChatGPT (du)** → für **Prompt-Design, Reviews & Überprüfung**
  - Code-Qualität, Sicherheitskonzepte, Projektstruktur

👉 Bedeutet:
- Code-Generierung passiert in **VS Code** (Copilot/Claude/GPT).
- **ChatGPT hier**: Prompts ausarbeiten, Konzepte schärfen, Reviews.

---

## 🟩 Supabase Setup (Primary DB)
- **Produkt**: Supabase Postgres (managed), Region: **EU** (Datenschutz)
- **Projektvariablen (ENV)**:
  - `SUPABASE_URL=...`
  - `SUPABASE_ANON_KEY=...` (Public)
  - `SUPABASE_SERVICE_ROLE=...` (Server-seitig, **geheim**)
- **Verwendung**:
  - **Primary**: Produkt-/Shop-/Offer-Daten
  - **Optional**: Supabase **Auth** (später), **Storage** (z. B. Parser-Reports, Screenshots)
  - **Edge Functions**: optional für leichte Aggregations-Tasks
- **Lokal**:
  - Entweder **gegen Supabase Remote** entwickeln  
  - oder **Docker Postgres** lokal (nur optional für Offline-Workflows)

> Wichtig: Keys niemals committen. Nur via `.env` / Secret Manager.

---

## 📦 Project Dependencies

### Frontend
- Next.js (14+), React 18+, Tailwind CSS, Framer Motion

### Backend
- FastAPI, Uvicorn, Pydantic
- **Supabase Python Client** *oder* `asyncpg`/`psycopg` (direkte DB-Verbindung über Connection String)
- Redis (Rate-Limiting/Cache)
- Playwright (Parser für Shops)

### Infra
- **Supabase (managed Postgres)** als Standard
- Docker Compose **nur optional**: Redis, lokales Postgres
- Caddy (TLS Proxy, Let’s Encrypt) – falls eigener Server

---

## 📝 Repo Hygiene & .gitignore
- Das LLM muss **bei jeder neuen Abhängigkeit/Dateiart** prüfen, ob `.gitignore` aktualisiert werden soll (Repo sauber halten).
- Typische Einträge:
  - `.env`, `.env.local`, `.env.*`
  - `node_modules/`, `__pycache__/`, `*.pyc`
  - `.next/`, `dist/`, `out/`, `build/`
  - `logs/`, `*.log`, `playwright-report/`, `test-results/`
  - `.DS_Store`, `Thumbs.db`, `.vscode/` (falls nicht bewusst geteilt)
  - **Supabase**:
    - `supabase/.branches/`
    - `supabase/.temp/`
    - `supabase/seed.sql` *(falls sensible Testdaten)*
    - `db_dumps/`, `*.dump`, `*.sql` *(lokale Backups)*

👉 **LLM-Regel**: Bei neuen Services/Ordnern (z. B. Playwright Reports, Alembic Cache, Docker Volumes, Supabase Dumps) **immer `.gitignore` prüfen & erweitern**.

---

## ✅ Workflow
1. **Planung & Prompting** → hier in ChatGPT
2. **Code-Generierung** → VS Code (Copilot + Claude/GPT)
3. **Review & Security-Check** → hier (SSRF-Guards, Ratenlimits)
4. **Deployment** → Supabase (DB), Vercel/Server (Web/API)

---

## 🔐 Environment (.env Beispiel)
```bash
# Supabase
SUPABASE_URL=https://YOUR-PROJECT.supabase.co
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE=...

# Redis
REDIS_URL=redis://localhost:6379

# API
API_BASE_URL=http://localhost:8000
