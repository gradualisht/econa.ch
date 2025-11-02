# econa.ch Frontend

## 🚀 Übersicht

Dies ist das Frontend für econa.ch - den Schweizer Preisvergleich. Die Anwendung ist mit **Next.js 14**, **Tailwind CSS** und **shadcn/ui** gebaut.

## 🎨 Design

- **Brand-Farben:**
  - Blau: `#5B5BD6` (Buttons, Header)
  - Grün: `#10B981` (Bestpreis-Highlights)
  - Neutrale Grautöne für Text und Hintergründe

- **Style:** Modern, hell, freundlich, approachable

## 📁 Projektstruktur

```
frontend/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root Layout
│   ├── page.tsx           # Homepage
│   ├── api/resolve/       # API Route für URL-Resolution
│   ├── p/[id]/           # Produktseiten
│   ├── impressum/        # Impressum
│   ├── privacy/          # Datenschutz
│   └── shops/            # Shop-Übersicht
├── components/           # React Komponenten
│   ├── ui/              # shadcn/ui Basis-Komponenten
│   ├── header.tsx       # Header mit Navigation
│   ├── footer.tsx       # Footer
│   ├── hero.tsx         # Hero Section
│   ├── url-form.tsx     # URL-Eingabefeld
│   ├── steps.tsx        # 3-Schritte-Ablauf
│   └── faq.tsx          # FAQ Accordion
└── lib/                 # Utilities
    ├── utils.ts         # Tailwind Utilities
    └── validators.ts    # Zod Schemas
```

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **UI Komponenten:** shadcn/ui + Radix UI
- **Animationen:** Framer Motion
- **Icons:** Lucide React
- **Validation:** Zod
- **HTTP:** Axios
- **TypeScript:** Vollständig typisiert

## 🔧 Development

```bash
# Dependencies installieren
pnpm install

# Development Server starten
pnpm run dev

# Build für Production
pnpm run build

# Production Server starten
pnpm run start

# Linting
pnpm run lint
```

## 🌐 Unterstützte Shops

- Galaxus.ch
- Digitec.ch
- Brack.ch
- Interdiscount.ch
- Microspot.ch
- melectronics.ch

## 📱 Features

### ✅ Implementiert

- **Landing Page** mit Hero, Steps, FAQ
- **Responsive Design** (Mobile-First)
- **URL-Validation** für Schweizer Shops
- **Mock Produktseite** mit Preisvergleich
- **Legal Pages** (Impressum, Datenschutz)
- **Shop-Übersicht**
- **Accessibility** (ARIA, Fokus-Management)

### 🚧 TODO (Backend-Integration)

- API-Integration für Produktauflösung
- Echte Preisdaten von Shops
- Caching und Performance-Optimierung
- Error-Handling und Toast-Notifications
- SEO-Optimierung für Produktseiten

## 🎯 API Endpunkte

### `POST /api/resolve`

Löst eine Produkt-URL auf und gibt eine Produkt-ID zurück.

**Request:**
```json
{
  "url": "https://www.galaxus.ch/de/s1/product/..."
}
```

**Response:**
```json
{
  "success": true,
  "productId": "abc123",
  "message": "Produkt erfolgreich analysiert"
}
```

## 🔒 Datenschutz & Sicherheit

- **revDSG/DSGVO konform**
- **Keine Tracking-Cookies**
- **EU-Hosting** (Supabase EU)
- **HTTPS-Only**
- **SSRF-Protection** für URL-Validation

## 🚀 Deployment

Das Frontend kann auf **Vercel**, **Netlify** oder einem eigenen Server deployed werden:

```bash
# Build
pnpm run build

# Output im .next/ Ordner
```

## 📞 Kontakt

- **E-Mail:** tbd
- **Website:** tbd