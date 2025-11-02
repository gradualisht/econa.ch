# 🛣️ Roadmap (Detailliert) – econa.ch

Diese Roadmap beschreibt alle Schritte von A → Z, die nötig sind, um econa.ch zu einem vollständigen Projekt zu machen.  
Sie ist bewusst sehr **detailliert** geschrieben, damit auch Copilot & andere LLMs klare Orientierung haben.

---

## 1. 🎯 Zieldefinition & Scope

- **Projektidee**: Schweizer Preisvergleich per Produktlink.
- **MVP Fokus**:
  - Nutzer:innen geben einen Link von einem CH-Shop ein.
  - System erkennt das Produkt (GTIN/EAN bevorzugt).
  - Preise, Versandkosten, Lieferzeiten aus 5 Shops anzeigen.
  - Shops im MVP: Galaxus, Brack, Interdiscount, Microspot, Melectronics.
- **Nicht im MVP**:
  - Keine Accounts.
  - Kein Affiliate.
  - Kein Tracking / Analytics.
- **Dokumentation**:
  - README.md, ARCHITECTURE.md, PRIVACY.md, IMPRESSUM.md, REQUIREMENTS.md.
  - Status-Logs im Ordner `docs/status/`.

✅ Output: Alle Beteiligten & LLMs kennen den Scope und wissen, was ins MVP gehört und was nicht.

---

## 2. 📐 Architektur-Design

- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Framer Motion.
- **Backend**: FastAPI (Python), Redis (Cache + Rate-Limiting).
- **Datenbank**: Supabase (Postgres, EU-Region).
- **Parser**: Playwright (Shopspezifische Adapter).
- **Worker**: Python Worker für CronJobs & Queue-Verarbeitung.
- **Infra**:
  - Docker Compose für lokale Entwicklung (Redis, Caddy Proxy).
  - Supabase für Datenhaltung (Cloud).
  - Vercel oder Server für Frontend/Backend.
- **Monitoring**:
  - Logging (strukturiert, JSON).
  - Später: Prometheus + Grafana + Sentry.

✅ Output: Dokumentierte ARCHITECTURE.md mit Diagramm und Datenfluss.

---

## 3. ⚙️ Dev-Setup

- **Monorepo-Struktur**:


frontend/   → Next.js App
backend/    → FastAPI API
parsers/    → Playwright Shop-Adapter
worker/     → Scheduler + Tasks
infra/      → docker-compose.yml, Caddyfile
docs/       → Projekt- und Status-Dokumentation

- **Git Hygiene**:
- `.gitignore` mit node_modules, __pycache__, .next, dist, supabase/.temp, dumps.
- Keine Secrets ins Repo.
- **ENV Setup**:
- `.env.example` pflegen (SUPABASE_URL, REDIS_URL, API_BASE_URL).
- `.env` lokal nutzen (immer gitignored).
- **CI/CD**:
- GitHub Actions:
  - Lint (ESLint, Ruff).
  - Tests (Jest, pytest).
  - Build (Next.js, FastAPI).
  - Optional: Deploy auf Vercel / Server.

✅ Output: Sauberes Repo, klare Setup-Anleitung in REQUIREMENTS.md.

---

## 4. 🖥️ Frontend (MVP)

- **Pages**:
- `/` → Startseite mit HeroForm (Link-Eingabe, aria-live, Error-States).
- `/r/[...u]` → Passthrough, leitet Link um zu `/p/[id]`.
- `/p/[id]` → Produktseite:
  - Bestpreis-Angebot mit Preis, Versand, Lieferzeit.
  - Alternativen als Liste mit Shops.
  - Zeitstempel „Stand: …“.
- `/impressum`, `/privacy`, `/shops` → statische Seiten.
- **UI**:
- Tailwind Design System (hell, blau/türkis).
- Framer Motion Animationen für Hero und StepCards.
- Responsive Layout (Mobile + Desktop).
- **Integration**:
- API Call an `POST /resolve` und `GET /product/:id`.
- Loading Spinner + Fehleranzeige.
- Status-Anzeige „letztes Update“.

✅ Output: Funktionale Next.js App mit allen MVP-Seiten.

---

## 5. 🔌 Backend (MVP)

- **Core API Endpoints**:
- `POST /resolve`:
  - Input: URL.
  - Output: Produkt-ID oder Produkt-Daten.
- `GET /product/:id`:
  - Liefert Produkt + alle aktuellen Angebote.
- `GET /shops`:
  - Liste aller Shops mit Status (aktiv / inaktiv).
- **Services**:
- Matching-Service (URL → GTIN → Produkt).
- Offers-Service (Preisnormalisierung, Währung CHF).
- Ranking-Service (Bestpreis bestimmen).
- **Security**:
- SSRF-Guards:
  - Domain-Whitelist.
  - DNS & IP Check.
  - HTTPS only.
- API Rate-Limits via Redis (z. B. 10 req/min pro IP).
- Security-Header:
  - HSTS, CSP, XFO, XCTO.

✅ Output: FastAPI API läuft mit allen MVP-Endpunkten.

---

## 6. 🐍 Parser / Shop-Adapter

- **Struktur**:
- `common.py` → Helper (Timeouts, Normalisierung).
- `shop_galaxus.py`, `shop_brack.py`, `shop_interdiscount.py`, `shop_microspot.py`, `shop_melectronics.py`.
- **Funktion**:
- Input: Produkt-ID oder URL.
- Output: JSON mit Preis, Versand, Lieferzeit, URL.
- **Normiertes Schema**:
```json
{
  "shop": "galaxus",
  "price_cents": 19900,
  "shipping_cents": 990,
  "currency": "CHF",
  "availability": "in stock",
  "delivery_eta": "2-3 Tage",
  "url": "https://..."
}
````

* **Testen**:

  * Jeder Parser bekommt Unit Tests mit Beispiel-URLs.
  * Fehlerhandling bei Timeouts, Redirects, falschen Selectors.

✅ Output: Alle 5 Parser liefern sauberes JSON an das Backend.

---

## 7. 🔄 Worker / Scheduler

* **Tasks**:

  * `tasks.py` → definierte Jobs (z. B. Crawl Product, Update Offers).
  * `rate_limit.py` → Token-Bucket pro Shop (8 req/min).
  * `worker.py` → Main Loop + Queue-Verarbeitung.
* **CRON**:

  * Re-Crawl alle 6 Stunden.
  * Preisverlauf in `price_history` aktualisieren.
* **Fehler-Handling**:

  * Backoff bei zu vielen Timeouts.
  * Circuit Breaker für fehlerhafte Shops.

✅ Output: Automatisierte Preis-Updates für Produkte.

---

## 8. 🛢️ Datenbank (Supabase)

* **Tabellen**:

  * `products`: id, gtin, title, brand.
  * `shops`: id, name, domain, rate\_limit.
  * `offers`: id, product\_id, shop\_id, price\_cents, shipping\_cents, last\_seen.
  * `price_history`: offer\_id, ts, price\_cents.
* **Indexe**:

  * GTIN → schnellere Suche.
  * product\_id → effizienter Join.
  * last\_seen → schnellste aktuelle Preise.
* **Backups**:

  * Supabase automatisierte Backups.
  * Manuelle Dumps (`db_dumps/` → gitignored).

✅ Output: Vollwertiges DB-Schema mit Historie.

---

## 9. 🛡️ Security & Privacy

* **Security**:

  * SSRF-Guards (nur erlaubte Domains).
  * API Rate-Limits.
  * Security Header in Backend & Frontend.
* **Privacy (revDSG/DSGVO)**:

  * Minimal Logging (Request-ID, Domain, Statuscode, Dauer).
  * Keine IP-Adressen speichern.
  * Privacy Policy + Impressum live auf `/privacy` & `/impressum`.
  * AV-Vertrag mit Supabase.

✅ Output: DSG/DSGVO-konformes System.

---

## 10. 📊 Monitoring

* **Health Checks**:

  * `/health` Endpoint im Backend.
  * Redis & DB Status prüfen.
* **Logging**:

  * JSON-Format.
  * Level: info, error, warn.
* **Alerts**:

  * Redis down.
  * Supabase nicht erreichbar.
  * Parser-Timeouts > 10 %.
* **Optional**:

  * Prometheus + Grafana.
  * Sentry für Error Monitoring.

✅ Output: Basis-Monitoring aktiv.

---

## 11. 🚀 Deployment

* **Frontend**:

  * Vercel Deployment (einfach) oder Docker Container.
* **Backend**:

  * FastAPI + Redis via Docker Compose.
  * Caddy Proxy (TLS mit Let’s Encrypt).
* **DB**:

  * Supabase (EU).
* **CI/CD**:

  * GitHub Actions:

    * Lint.
    * Tests.
    * Build.
    * Deploy.

✅ Output: Live-Version mit HTTPS + Monitoring.

---

## 12. 🧪 Testing

* **Unit Tests**:

  * Services im Backend.
  * Parser-Funktionalität.
* **Integration Tests**:

  * Backend ↔ DB.
  * Parser ↔ API.
* **E2E Tests**:

  * Link → Produktseite → Bestpreis.
* **Load Tests**:

  * Ziel: P95 < 2.5s.
  * Cache vs. Fresh Request vergleichen.

✅ Output: Stabile & getestete Anwendung.

---

## 13. 📦 Finalisierung MVP

* Alle Docs updaten:

  * `README.md`.
  * `ARCHITECTURE.md`.
  * `PRIVACY.md`.
  * `IMPRESSUM.md`.
  * `REQUIREMENTS.md`.
  * `GUIDANCE.md`.
* Status-Logs täglich pflegen (`docs/status/YYYY-MM-DD.txt`).
* End-to-End Tests durchspielen.
* MVP Release vorbereiten.

✅ Output: Produktionsreifes MVP.

---

## 14. 🌱 Erweiterungen (Post-MVP)

* **Features**:

  * Preisalarme (E-Mail, WebPush).
  * Filter (Lieferzeit, Zahlungsarten, Abholung).
  * Preisverlauf-Charts.
  * Affiliate-Integration pro Shop.
  * Stationäre Händler (Geo-Location).
  * PWA + Browser-Extension.
* **Technisch**:

  * Supabase Auth für User-Accounts.
  * Supabase Storage für Screenshots/Reports.
  * Edge Functions für Aggregationen.

✅ Output: Erweiterte Features & Monetarisierung.