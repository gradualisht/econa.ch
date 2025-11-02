# 🔒 Datenschutz & Privacy Policy (revDSG / DSGVO)

## 📌 Verantwortlich
econa.ch (Projekt in Entwicklung)  
Kontakt: [Deine CH-Adresse / E-Mail]

---

## 📋 Erhobene Daten (MVP)
- **Eingaben**: Produkt-URLs der Nutzer:innen
- **Technische Logs**: Request-ID, Domain, Statuscode, Latenzen
- **Shop-Metadaten**: Domain, Abrufzeiten

👉 Keine Accounts, keine optionalen Cookies, kein Marketing-Tracking.

---

## 🎯 Zweck der Verarbeitung
- Bereitstellung des Preisvergleichs
- Stabilität & Sicherheit (Caching, Rate-Limiting, Monitoring)

---

## 🗃️ Speicherorte & Empfänger
- **Datenbank**: **Supabase Postgres (EU-Region)**  
- **Auftragsverarbeiter**: Supabase (Hosting der Datenbank)  
- **Weitere Empfänger (nur falls nötig)**: E-Mail-Provider/Hoster (Support)

Wir schließen mit Auftragsverarbeitern **AV/DPA** ab. Keine Weitergabe an Werbenetzwerke. Kein Profiling.

---

## ⏱️ Speicherdauer
- Logs: 14–30 Tage
- Produkt-/Preis-Daten: laufende Aktualisierung, Speicherung nur solange erforderlich

---

## ⚖️ Rechte der Betroffenen
- Auskunft, Berichtigung, Löschung, Einschränkung
- Beschwerderecht bei der zuständigen CH-Datenschutzstelle

---

## 🍪 Cookies
- Keine optionalen Cookies im MVP
- Session/CSRF nur technisch notwendig (sofern später Login)

---

## 🔒 Sicherheit
- TLS (HTTPS only)
- Security-Header (HSTS, CSP, XFO, XCTO)
- SSRF-Guards & Rate-Limits
- Region **EU** bei Supabase

📅 Letzte Aktualisierung: 18.09.2025
