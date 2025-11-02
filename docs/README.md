# 🌐 econa.ch – Swiss Price Link Resolver

![econa.ch Logo](../econa.ch_logo.png)

## 🚀 Idee
Schweizer Preisvergleich: Produkt-Link eingeben → **Bestpreis & Alternativen** aus CH-Shops.

## 🎯 Features
- URL-Resolver (Galaxus, Brack, Interdiscount, Microspot, Melectronics)
- Preise in **CHF**, Versand & Lieferzeiten
- Zeitstempel & Shop-Quelle
- revDSG/DSGVO-freundlich (keine optionalen Cookies)

## ⚙️ Tech-Stack
- **Frontend**: Next.js 14, Tailwind, Framer Motion
- **Backend**: FastAPI, Redis, Playwright
- **Daten**: **Supabase Postgres (managed, EU)**  
  - optional: Supabase **Auth** (später), **Storage**, **Edge Functions**
- **Infra**: Vercel/Server (Web), Docker (Redis/Caddy), CI/CD

## 🛠️ Dev Setup
- `.env` befüllen:
  ```bash
  SUPABASE_URL=...
  SUPABASE_ANON_KEY=...
  SUPABASE_SERVICE_ROLE=...
  REDIS_URL=redis://localhost:6379
