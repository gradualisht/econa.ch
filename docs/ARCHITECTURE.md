# 🏗️ Architektur – econa.ch

## 🔎 Überblick
econa.ch: Schweizer Preisvergleich per **Produktlink** → Produkt-Identität → **Bestpreis + Alternativen**.

---

## 🧩 Komponenten

### Frontend (Next.js 14+)
- Pages: `/`, `/r/[...u]`, `/p/[id]`, `/impressum`, `/privacy`, `/shops`
- Tailwind + Framer Motion
- Deployment: Vercel oder eigener Server (Docker)

### Backend (FastAPI)
- Endpunkte:
  - `POST /resolve` → URL → Produkt/Angebote
  - `GET /product/:id` → Produkt + Angebote
  - `GET /shops` → Shop-Liste + Status
- Services: **matching**, **offers**, **ranking**
- Cache & Limits: **Redis** (Token-Bucket, TTL-Cache)

### Daten & Plattform
- **Supabase Postgres (Managed, EU)** – *Primary DB*
  - Tabellen: `products`, `shops`, `offers`, `price_history`
  - Policies/Views möglich (später)
- **Supabase (optional)**:
  - **Auth** (wenn Login kommt)
  - **Storage** (z. B. Parser-Screenshots/Exports)
  - **Edge Functions** (leichte Aggregation)
- **Backups**: Supabase Automated Backups + manuelle Dumps (lokal ignorieren)

### Parser
- Shop-Adapter: Galaxus, Brack, Interdiscount, Microspot, Melectronics
- Playwright-Härtung: Request-Interception, Timeouts, MIME-Filter

### Worker
- Scheduled Tasks: Re-Crawl, Preis-Refresh, Datenhygiene
- Token-Bucket pro Shop (z. B. 8 req/min)

### Infra
- Redis + Caddy via Docker (falls eigener Server)
- CI/CD: PR-Checks, Lint/Typecheck, Tests

---

## 📊 Datenfluss
1) Link → Frontend → API `/resolve`  
2) Resolver/Matching → **Supabase** (Produkt finden/speichern)  
3) Preise: Cache → Parser (bei Bedarf) → **Supabase** persistieren  
4) Antwort: Bestpreis + Alternativen, Zeitstempel, Quellen

---

## 🛡️ Qualität & Sicherheit
- P95 Latenz: < 800ms (Cache), < 2.5s (Fresh)
- Korrektheit: Preis + Quelle + Zeitstempel
- Security: SSRF-Guards, Rate-Limits, Security-Header
- Privacy: revDSG/DSGVO (EU-Region, Minimalprinzip)

---

## 🗺️ Roadmap
- MVP: URL → Produkt → Preisvergleich (Supabase Postgres)
- + Alarme, Filter, Affiliate
- + Stationäre Händler, PWA, Extension