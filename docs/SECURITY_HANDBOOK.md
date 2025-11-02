---

# 🔐 Security (Econa)

## 💰 Cost Breakdown (Free vs Paid)

### Free Options (MVP empfohlen)

- ✅ Let’s Encrypt – kostenlose TLS-Zertifikate
- ✅ Cloudflare (Free) – DNS, CDN, Basis-DDoS
- ✅ FastAPI Middleware – Security-Headers, Schema-Validation
- ✅ argon2id oder bcrypt – Passwort-Hashing (falls später Accounts)
- ✅ JWT oder httpOnly Cookies – Token Management (falls Accounts)
- ✅ Redis (Free Tier) – Rate-Limiting & Cache
- ✅ PostgreSQL (Supabase/Railway Free) – DB
- ✅ OpenTelemetry + Prometheus Exporter – Basis-Metriken
- ✅ Renovate/Dependabot + `pip-audit`/`npm audit` – Dependency Hygiene

### Paid but Cheap (bei Last/Komfort)

- 💰 Redis Cloud – 5–10 CHF/Monat (100–250 MB)
- 💰 Managed Postgres – 5–15 CHF/Monat
- 💰 Hosting (Render/Railway/Vercel/Hetzner) – 5–20 CHF/Monat
- 💰 Sentry Team – 10–30 CHF/Monat (besseres Monitoring)

### Expensive Options (nur bei Bedarf)

- 💸 Cloudflare Pro / AWS WAF – 20+ CHF/Monat
- 💸 Enterprise Monitoring (Datadog/New Relic) – 50+ CHF/Monat
- 💸 Auth0/Clerk – ≥20 CHF/Monat (komplexe Auth-Systeme)

> Econa-MVP: kein Login, kein Tracking → 0 CHF Sicherheitsbasis realistisch.
> 

---

## ⚖️ Legal Compliance (CH – revDSG)

### Data Collection (MVP)

*(keine Accounts, keine optionalen Cookies)*

```jsx
const dataCollected = {
  essential: [
    "Produkt-URL",      // Eingabe
    "Technische Logs",  // request-id, Latenzen, Statuscodes
    "Shop-Domain",      // für Rate-Limits/Health
  ],
  optional: []          // im MVP leer
}

```

**Privacy Policy (offenlegen):**

- Zweck: Preisvergleich / Resolver
- Kategorien: nur technisch notwendige Daten
- Retention: 14–30 Tage Logs
- Rechte: Auskunft, Berichtigung, Löschung (CH-Kontakt)
- Dritte: Hoster, Mail-Provider (AV-Verträge)
- Keine Profilbildung, kein Marketing

**Dokumente (MVP):**

1. Privacy Policy (revDSG)
2. Impressum (Adresse in CH)
3. Disclaimer (keine Gewähr für Preise/Verfügbarkeit)
4. AV-Verträge (Hoster, später Mail/Monitoring)

**Cookie Consent:** nicht nötig, solange keine Analytics/Marketing.

---

## 🚀 Performance & Caching Strategy

### Frontend (Next.js ISR)

```tsx
export const revalidate = 60;
export function generateHeaders() {
  return { "Cache-Control": "public, max-age=60, stale-while-revalidate=86400" };
}

```

Kein Service Worker im MVP.

### Backend (FastAPI + Redis)

```python
key = f"resolve:{sha1(url).hexdigest()}"
if (cached := redis.get(key)):
    return json.loads(cached)
result = resolve_url(url)
redis.setex(key, 600, json.dumps(result))

```

### Database (Postgres Indexe)

```sql
CREATE INDEX IF NOT EXISTS idx_products_gtin ON products (gtin);
CREATE INDEX IF NOT EXISTS idx_products_title_trgm ON products USING GIN (title gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_offers_product ON offers (product_id);
CREATE INDEX IF NOT EXISTS idx_offers_last_seen ON offers (last_seen DESC);
CREATE INDEX IF NOT EXISTS idx_price_history_offer_ts ON price_history (offer_id, ts DESC);

```

---

## 🛡️ Complete Security Plan (Econa)

### Phase 1 – Foundation (gratis, Woche 1)

**Transport & Header**

- TLS (Let’s Encrypt), HSTS: `max-age=15552000; includeSubDomains; preload`
- Header:
    - X-Frame-Options: DENY
    - X-Content-Type-Options: nosniff
    - Referrer-Policy: strict-origin-when-cross-origin
    - Permissions-Policy: camera=(), microphone=(), geolocation=()
- CSP (Next.js-kompatibel, Nonce/strict-dynamic)

**SSRF-Guards**

```python
ALLOWED_HOSTS = {"galaxus.ch","digitec.ch","brack.ch","interdiscount.ch","microspot.ch","melectronics.ch"}
def validate_target(raw_url: str):
    u = urlparse(raw_url)
    assert u.scheme == "https"
    host = public_suffix_plus_one(u.hostname)
    assert host in ALLOWED_HOSTS
    ip = dns_resolve(u.hostname)
    assert is_public_ip(ip)
    return u

```

- Redirect-Ketten ≤3
- MIME-Filter: html/json
- Limits: TTFB ≤5s, Total ≤15s, Body ≤4MB

**API Rate-Limits**

```python
@limiter.limit("10/minute")
@app.post("/resolve")
async def resolve(req: ResolveIn): ...

```

- Payload ≤2 KB
- Origin-Check

**Logging (revDSG-konform)**

- Minimal: request-id, Domain, Latenzen
- Keine Voll-IP, Retention 14–30 Tage

---

### Phase 2 – Protection (gratis, Woche 2)

- Playwright Hardening (block 3rd-party reqs, disable SW/WebRTC)
- Per-Shop Token-Bucket (8 req/min), Backoff
- Circuit-Breaker bei Error-Spikes
- CORS: nur econa.ch
- CSRF: Origin-Check
- DB: Least-Privilege, parametrisierte Queries

---

### Phase 3 – Advanced (Woche 3–4, teils Kosten)

- Prometheus/Grafana Monitoring
- Sentry Alerts
- Tägliche Postgres-Dumps, monatlicher Restore-Test
- Redis ohne Backup
- Supply-Chain Security (audit, Renovate, SBOM optional)
- Secrets via Docker Secrets/CI-Vault

---

### Phase 4 – Compliance (laufend)

- Privacy/Impressum live
- AV-Verträge hinterlegt
- Kein Cookie-Banner solange keine optionalen Cookies

---

## 📊 Timeline & Costs

- Monat 1 (0 CHF): TLS/HSTS, SSRF-Guards, Rate-Limits, Playwright-Hardening, DB-Hygiene
- Monat 2 (~10–20 CHF): Redis stabil, Monitoring, Sentry (Free)
- Monat 3 (~20–50 CHF): WAF/Cloudflare Pro, Backups automatisiert

---

## 🎯 Quick Start Priority

1. SSRF-Guards + Allowlist
2. API & Shop-Rate-Limits (Token-Bucket)
3. Security-Header (HSTS, CSP Nonces)
4. Redis-Cache (TTL 10 Min)
5. Privacy/Impressum live

---

### Bonus: Next.js Security Headers

```jsx
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=15552000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];
export default { async headers() { return [{ source: '/(.*)', headers: securityHeaders }]; } };

```

### Bonus: Token-Bucket

```python
class TokenBucket:
    def __init__(self, capacity, refill_per_sec):
        self.capacity = capacity
        self.tokens = capacity
        self.refill_per_sec = refill_per_sec
        self.updated = time.time()
    def allow(self):
        now = time.time()
        self.tokens = min(self.capacity, self.tokens + (now - self.updated) * self.refill_per_sec)
        self.updated = now
        if self.tokens >= 1:
            self.tokens -= 1
            return True
        return False

```

---

Willst du, dass ich dir diesen Security-Plan gleich als **eigene `SECURITY.md`** generiere, damit er im Repo neben `README.md` liegt?