# 📘 Handbook

🧠 **Projektidee: Econa – Swiss Price Link Resolver**

Eine moderne Web-App für die Schweiz: Nutzer:innen geben einen **Produkt-Link** (z. B. Galaxus, Brack, Interdiscount, Microspot, Melectronics) ein oder rufen eine **Passthrough-Route** auf (`econa.ch/r/<url>`).

Das Backend erkennt das Produkt (GTIN/EAN bevorzugt), sammelt Angebote, normalisiert **Preis in CHF**, Versand und Lieferzeit und zeigt den **Bestpreis + Alternativen**.

---

## 🎯 Zielsetzung

- Schweiz-fokussierter Preisvergleich, schnell & transparent
- Minimaler Flow: *Link rein → Bestpreis raus*
- Neutral (kein Affiliate im MVP), später Affiliate konfigurierbar
- Transparenz: Alternativen, Zeitstempel, Shop-Trust

---

## 👨‍💻 Team-Rollenverteilung (4 Personen)

| Rolle | Aufgabe |
| --- | --- |
| 🔧 Backend Dev | FastAPI API, Parser-Adapter, Matching, Ranking |
| 💅 Frontend Dev | Next.js SSR UI, Pages, Passthrough, SEO |
| 🛢️ DB Manager | Postgres/Redis Setup, Migrations, Caching |
| 🔄 DevOps & Legal | Docker, Proxy, Monitoring, revDSG/Impressum |

---

## 🧰 Technologien & Tools

| Bereich | Tool / Technologie |
| --- | --- |
| Frontend | Next.js, Tailwind CSS |
| Backend | FastAPI (Python), Playwright (Parser) |
| Datenbank | PostgreSQL, Redis (Cache & Rate-Limit) |
| Hosting | Docker Compose (Server), Caddy/Nginx Proxy |
| Monitoring | Prometheus, Grafana, Sentry |
| Recht | Privacy (revDSG), Impressum CH |

---

## 🧱 Backend-Architektur (FastAPI)

**API-Endpunkte:**

- `POST /resolve` – nimmt URL, liefert Produkt-ID + Angebote
- `GET /product/:id` – Produktdetails mit Angeboten
- `GET /shops` – unterstützte Shops + Status

---

## 🗄️ Datenbankmodell (PostgreSQL)

**products**: id, gtin, brand, title, attrs, created_at

**shops**: id, name, domain, trust_score, active, rate_limit_per_min

**offers**: id, product_id, shop_id, price_cents, shipping_cents, currency=CHF, availability, delivery_eta, url, last_seen

**price_history**: offer_id, ts, price_cents

---

## 🧩 Frontend Seitenstruktur

| Seite | Beschreibung |
| --- | --- |
| `/` | Startseite: Eingabefeld für Link |
| `/r/[...u]` | Passthrough, decode URL → Redirect zu Produktseite |
| `/p/:id` | Produktseite: Bestpreis, Alternativen, Lieferzeiten |
| `/impressum` & `/privacy` | Recht/Compliance (CH) |
| `/shops` | Liste unterstützter Shops mit Status |

---

## 🔒 Sicherheitskonzept (MVP)

- Allowlist-Domains (nur CH-Shops)
- SSRF-Schutz (DNS-Check, IP-Range-Block, HTTPS only)
- API-Rate-Limits (z. B. 10 req/min/IP)
- Security-Header (HSTS, CSP, XFO, XCTO)
- revDSG Privacy/Impressum, keine optionalen Cookies im MVP

---

## 📈 Erweiterungsideen (später möglich)

- Preisalarme (Email/WebPush)
- Preisverlauf-Charts
- Affiliate-Links (pro Shop konfigurierbar)
- PWA + Share-Target
- Bookmarklet / Browser-Extension

---

## 📦 Deployment Setup

| Bereich | Plattform |
| --- | --- |
| Frontend | Vercel oder Server mit Docker |
| Backend | Docker Compose auf Server |
| Datenbank | Postgres (Docker oder Managed) |
| Proxy | Caddy/Nginx, TLS via Let’s Encrypt |

---

## ✅ Warum dieses Projekt sinnvoll ist

- Einfache, klare Value Proposition für CH
- Skalierbar: MVP ohne Affiliate → später Einnahmen möglich
- Sauberes Fundament (API, Parser, Ranking, DB, Security)
- Stärkt Portfolio als Applikationsentwickler mit echtem Mehrwert

---

---

[Security](https://www.notion.so/Security-2722ad0382a381a4ba7ee4da551a0f26?pvs=21)

[Projectstructure](https://www.notion.so/Projectstructure-2722ad0382a38105a935fa5da2607293?pvs=21)