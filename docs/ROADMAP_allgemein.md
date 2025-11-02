# 🛣️ Roadmap (Allgemein) – econa.ch

Diese Roadmap beschreibt die allgemeinen Schritte, um econa.ch von der Idee bis zum fertigen Produkt aufzubauen.  
Sie ist **nicht tagesspezifisch**, sondern als Leitfaden von A → Z gedacht.

---

## 1. 🎯 Zieldefinition & Scope
- MVP: Produktlink eingeben → Bestpreis & Alternativen anzeigen
- Fokus: 5 Shops (Galaxus, Brack, Interdiscount, Microspot, Melectronics)
- Keine Accounts, kein Affiliate im MVP

---

## 2. 📐 Architektur-Design
- **Frontend:** Next.js 14 (App Router, Tailwind, Framer Motion)
- **Backend:** FastAPI (Python), Redis (Cache)
- **DB:** Supabase (Postgres, EU-Region)
- **Parser:** Playwright (shop-spezifische Adapter)
- **Infra:** Docker Compose (lokal), Caddy Proxy (TLS)

---

## 3. ⚙️ Dev-Setup
- Monorepo-Struktur mit `frontend/`, `backend/`, `parsers/`, `worker/`, `docs/`
- `.gitignore` pflegen (keine Secrets oder Artefakte im Repo)
- ENV-Setup: `.env.example` mit Supabase/Redis Keys
- CI/CD Pipeline mit Linting, Tests, Build

---

## 4. 🖥️ Frontend (MVP)
- Startseite `/` mit HeroForm (Link-Eingabe)
- Redirect `/r/[...u]`
- Produktseite `/p/[id]` mit Bestpreis + Alternativen
- Rechtliche Seiten: `/impressum`, `/privacy`, `/shops`

---

## 5. 🔌 Backend (MVP)
- Endpunkte:
  - `POST /resolve` (Link → Produkt-Identität)
  - `GET /product/:id` (Produkt + Angebote)
  - `GET /shops` (Liste Shops)
- Services: Matching, Offers, Ranking
- Redis Cache für schnelle Antworten
- Security: SSRF-Guards, Rate-Limits, Security-Header

---

## 6. 🐍 Parser / Shop-Adapter
- Parser für Galaxus, Brack, Interdiscount, Microspot, Melectronics
- Einheitliches Output-Schema: Preis, Versand, Lieferzeit, URL
- Stabilisierung mit Playwright (Timeouts, MIME-Filter)

---

## 7. 🔄 Worker / Scheduler
- CronJobs für Re-Crawl (z. B. alle 6h)
- Token-Bucket für Shop-Rate-Limits
- Fehler-Handling & Logging

---

## 8. 🛢️ Datenbank
- Tabellen: `products`, `shops`, `offers`, `price_history`
- Indexe (GTIN, product_id, last_seen)
- Supabase Policies (für spätere User-Features)
- Backups: Supabase automatisiert + manuelle Dumps

---

## 9. 🛡️ Security & Privacy
- SSRF-Guards (Allowlist CH-Shops, DNS/IP Checks)
- API-Rate-Limits
- DSG/DSGVO-konforme Logs (minimal, 14–30 Tage)
- Privacy Policy & Impressum live

---

## 10. 📊 Monitoring
- Basis-Logging mit Request-ID
- Health Checks für Redis & Supabase
- Optional: Prometheus, Grafana, Sentry

---

## 11. 🚀 Deployment
- Frontend: Vercel oder Docker
- Backend: FastAPI + Redis auf Server/Docker
- DB: Supabase (EU)
- Proxy: Caddy (TLS, Security-Header)

---

## 12. 🧪 Testing
- Unit Tests (Backend Services)
- Integration Tests (Parser + DB)
- E2E Tests (Flow: Link → Produktseite)
- Load Tests (Cache vs. Fresh Requests)

---

## 13. 📦 Finalisierung MVP
- Alle Docs prüfen: README, ARCHITECTURE, PRIVACY, IMPRESSUM, REQUIREMENTS, GUIDANCE
- Status-Logs täglich pflegen (`docs/status/`)
- Bugfixes & Review

---

## 14. 🌱 Erweiterungen (Post-MVP)
- Preisalarme (E-Mail/WebPush)
- Filter (Lieferzeit, Zahlungsmethoden)
- Preisverlauf-Charts
- Affiliate-Links (pro Shop)
- Stationäre Händler (Location-basiert)
- PWA + Browser-Extension

---
    