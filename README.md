## 🌾 REDDY FARM — Intro

**REDDY FARM** — *Rooted in Tradition. Growing with Technology.*

A family-owned agricultural and livestock enterprise based in **Satala, Ahmedpur, Latur, Maharashtra 413523**, uniting five divisions under one brand: **Reddy Goat Farm, Reddy Sugarcane Farm, Reddy Tomato Farm, Seasonal Crops, and Reddy Agro Services**.

This website serves as a single, mobile-friendly digital storefront where buyers and neighboring farmers can explore offerings, verify training certificates and awards, view the live farm location, and send structured enquiries directly on WhatsApp.

---

## 👥 Target Users

- **🐐 Livestock Buyers:** Customers looking for healthy goats, breeding stock, or scheduled farm visits.
- **🌾 Produce Buyers & Wholesalers:** Traders and households enquiring about seasonal sugarcane, vine-ripened tomatoes, watermelon, or marigold harvests.
- **🚜 Local Farmers:** Neighbors in Satala, Ahmedpur, and Latur looking to book tractor, rotavator tillage, and land preparation services.
- **👨‍🌾 Farm Owners (Internal Operators):** Easily update contact numbers, seasonal availability, gallery photos, and product details from a single typed data file (`src/data/farmData.ts`).

---

## 🏗️ System Architecture

REDDY FARM is a **static, client-side Single Page Application (SPA)** hosted on Vercel's CDN. It requires no custom backend server or database runtime; form validation runs in the browser and hands off structured messages directly to WhatsApp.

### 🗺️ Architecture Diagram

```mermaid
flowchart TD
    User["User Browser (Mobile / Desktop)"] -->|"HTTPS GET"| CDN["Vercel Edge CDN + Security Headers"]
    CDN -->|"Serves static bundle"| HTML["index.html (SEO + Schema.org JSON-LD)"]
    CDN -->|"Serves assets"| Assets["Split JS/CSS Chunks + public/images/*"]
    HTML --> App["React 19 SPA (App.tsx)"]

    subgraph SPA["Client-Side Application Layers"]
        App --> UI["UI Sections (Hero, About, Founders, Divisions, Tech, Gallery, Products, Contact)"]
        UI --> Data["Static Typed Data (src/data/farmData.ts)"]
        UI --> Form["Enquiry Form (react-hook-form + Zod)"]
        UI --> Toast["Notifications (Sonner) + Dialogs (Radix UI)"]
        App --> Sentry["Optional Lazy Sentry Init (src/lib/sentry.ts)"]
    end

    Form -->|"Validates & builds wa.me URL"| WA["WhatsApp (wa.me)"]
    UI -->|"Iframe Embed & Directions"| Maps["Google Maps"]
    UI -->|"Direct Links"| Telecom["Phone (tel:) & Email (mailto:)"]
    HTML -->|"Webfonts"| Fonts["Google Fonts (Zilla Slab, Work Sans)"]
    Sentry -.->|"Only if VITE_SENTRY_DSN set"| SentryCloud["Sentry Ingest"]
```

---

## ⚙️ Technology Choices

| Technology | Role | Why Chosen |
| :--- | :--- | :--- |
| **React 19 + TypeScript 7** | UI & type safety | Component-driven architecture with compile-time safety across all farm content and UI props. |
| **Vite 8 (Rolldown)** | Build tool & dev server | Fast builds (`945ms`), native ESM dev server, and explicit manual vendor chunking. |
| **Tailwind CSS v4** | Styling | Zero-runtime utility CSS with custom earth/forest theme tokens and responsive layouts. |
| **Radix UI + CVA** | Accessible primitives | Keyboard- and screen-reader-friendly dialogs, accessible button/badge variants without heavy UI kits. |
| **Motion (Framer Motion)** | Animations | Smooth scroll parallax, sliding filter pills, and reduced-motion support (`MotionConfig reducedMotion="user"`). |
| **React Hook Form + Zod v4** | Form & validation | Lightweight, declarative schema validation before generating WhatsApp enquiry links. |
| **TanStack Query v5** | Query provider | Pre-wired caching client ready if dynamic APIs or live inventory feeds are added later. |
| **Sonner + Lucide React** | Feedback & icons | Crisp toast notifications and tree-shakable vector icons. |
| **Sentry (lazy-loaded)** | Optional monitoring | Zero bundle overhead when `VITE_SENTRY_DSN` is unset; loaded asynchronously only when configured. |
| **Vitest + Testing Library + Playwright** | Testing | Fast jsdom unit/component tests and E2E browser testing capability. |
| **Oxlint + ESLint + Prettier** | Code quality | Extremely fast linting (`87ms` across 26 files) and consistent formatting. |

---

## ✨ Main Features

- **🌿 Branded Hero & Parallax:** Inset golden-hour panoramic banner with scroll-linked depth, core pillars, and dual CTAs.
- **📖 Story, Heritage & Founders:** Farm origin journey (`Foundation → Future Vision`), core values, and founder profiles with quotes.
- **🗂️ Filterable 5-Division Bento Grid:** Animated tab pills filtering **Livestock, Crops, Fresh Produce, and Agro Services**, each with direct WhatsApp enquiry buttons.
- **🚜 Modern Farming & Technology:** Highlights fleet tractors, rotavator tillage, drip irrigation, precision sprayers, and elevated goat housing.
- **🖼️ Gallery, Awards & Lightbox:** Filterable grid (`All`, `Awards`, `Farm Photos`, `Certificates`) with keyboard-navigable (`ArrowLeft` / `ArrowRight`) Radix dialog lightbox and auto-collapsing pagination (`Show More` / `Show Less`).
- **📋 Live Farm Board & Seasonal Snapshot:** Status cards (`Active`, `Ongoing`, `Upcoming`) paired with an at-a-glance availability strip.
- **💬 Validated WhatsApp Enquiry Form:** Client-side Zod validation that prepares a pre-filled WhatsApp message, triggers a toast with an action button, and displays an inline launch banner.
- **📍 Contact & Interactive Google Map:** Click-to-call numbers, WhatsApp shortcut, email link, embedded Google Map, and directions link.
- **🔎 SEO & Rich Previews:** Open Graph / Twitter Card metadata, canonical link, `sitemap.xml`, `robots.txt`, Google Search Console verification, and Schema.org `@graph` (`WebSite`, `LocalBusiness`/`Organization`, `ItemList`).
- **♿ Accessibility:** Skip-to-content link, semantic landmarks, `role="tablist"` / `aria-selected`, `role="alert"` form errors, and `reducedMotion="user"`.

---

## 🗄️ Database & Data Layer

This project intentionally uses **no SQL or NoSQL database**. All content is stored as typed, immutable TypeScript constants in [`src/data/farmData.ts`](src/data/farmData.ts) and bundled at build time. Updates are version-controlled in Git and automatically deployed via Vercel.

### 🧩 Data Model ER Diagram

```mermaid
erDiagram
    FARM_CONFIG {
        string brandName
        string tagline
        string whatsappNumber
        string phoneDisplay
        string secondaryPhoneDisplay
        string email
        string locationLabel
        string googleMapsEmbedUrl
    }

    FOUNDER {
        string id PK
        string name
        string alsoKnownAs
        string role
        string shortBio
        string_list focusAreas
        string image
        string quote
    }

    FARM_DIVISION {
        string id PK
        string number
        string name
        string category "livestock, crops, produce, services"
        string availability
        string_list offerings
        string image
        string whatsappMessage
    }

    EQUIPMENT_ITEM {
        string id PK
        string name
        string category "Machinery, Cultivation, Irrigation, Livestock"
        string status
        string_list uses
        string iconName
    }

    GALLERY_ITEM {
        string id PK
        string title
        string category "Certificates, Awards, Farm Photos"
        string image
        string yearOrTag
    }

    PRODUCT_SERVICE {
        string id PK
        string category
        string title
        string availability "Available, Seasonal, Enquire"
        string_list items
        string whatsappMessage
    }

    FARM_UPDATE {
        string id PK
        string tag
        string status "Active, Ongoing, Upcoming"
        string window
        string actionLabel
        string whatsappMessage
    }

    SEASONAL_SNAPSHOT_ITEM {
        string id PK
        string name
        string state
        string tone "leaf, beige, cream"
    }

    ENQUIRY_FORM_INPUT {
        string fullName "min 2 chars"
        string phone "8 to 20 chars"
        string category "enum"
        string message "min 10 chars"
    }

    FARM_CONFIG ||--o{ FOUNDER : "led by"
    FARM_CONFIG ||--o{ FARM_DIVISION : "operates"
    FARM_CONFIG ||--o{ PRODUCT_SERVICE : "offers"
    FARM_CONFIG ||--o{ FARM_UPDATE : "announces"
    FARM_CONFIG ||--o{ SEASONAL_SNAPSHOT_ITEM : "tracks"
    FARM_DIVISION ||--o{ EQUIPMENT_ITEM : "supported by"
    FARM_CONFIG ||--o{ GALLERY_ITEM : "showcases"
    ENQUIRY_FORM_INPUT }o--|| FARM_CONFIG : "formats WhatsApp URL via buildWhatsAppUrl"
```

---

## 🔒 Security Measures

- **🛡️ HTTP Security Headers** (configured identically in [`vercel.json`](vercel.json) and [`public/_headers`](public/_headers)):
  - `Content-Security-Policy`: Restricts `default-src 'self'`, allows only Google Fonts, Google Maps frames, Sentry ingest (`connect-src https://*.ingest.sentry.io`), blocks `object-src 'none'`, restricts `form-action 'self' https://wa.me`, and sets `frame-ancestors 'none'`.
  - `Strict-Transport-Security`: `max-age=31536000; includeSubDomains`
  - `X-Frame-Options`: `DENY` (clickjacking protection)
  - `X-Content-Type-Options`: `nosniff`
  - `Referrer-Policy`: `strict-origin-when-cross-origin`
  - `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), payment=()`
- **🧹 Input Validation & Safe External Links:**
  - All enquiry form inputs are trimmed and validated with **Zod** (`enquirySchema`) before generating URLs.
  - Messages are safely encoded with `encodeURIComponent()` inside `buildWhatsAppUrl()`.
  - Every external link uses `rel="noopener noreferrer"`.
- **🔑 Zero Secrets in Client Bundle:**
  - No database credentials or API keys exist in the codebase. Only the optional public `VITE_SENTRY_DSN` is referenced via `.env.example`.
- **🪪 Privacy Redaction:**
  - Personal Aadhaar details on the 2022 Animal Husbandry training certificate image are redacted before publishing.
- **🧪 Static Analysis Note:**
  - `script-src` and `style-src` currently include `'unsafe-inline'` to support inline JSON-LD schema and Tailwind/Motion styles.

---

## 💻 Running Locally

Requires **Node.js 18+** and **npm**.

```bash
git clone https://github.com/kingsoham/ReddyFarm.git
cd ReddyFarm
npm install
npm run dev
```

```bash
npm run dev         # Start Vite dev server
npm run build       # Type-check (tsc -b) + build to dist/
npm run preview     # Preview production build
npm run test        # Run Vitest tests
npm run lint        # Run Oxlint
npm run format      # Format src/ with Prettier
```

---

## ☁️ Deployment

- **Platform:** **Vercel** (static CDN hosting connected to GitHub `main` branch)
- **Live URL:** https://reddyfarm.vercel.app/
- **Repository:** https://github.com/kingsoham/ReddyFarm
- **Region Observed:** `bom1` (Mumbai edge POP)
- **Caching Strategy:**
  - `index.html`: `public, max-age=0, must-revalidate`
  - `/images/*`: `public, max-age=2592000, stale-while-revalidate=86400` (30 days + 1 day stale-while-revalidate)

---

## 📊 Measured Performance & Limitations

### 🔌 API / Integrations

No custom backend endpoints exist; external actions use typed client-side helpers and URL contracts:

| Interface / Integration | Signature / Endpoint | Parameters / Schema | Purpose |
| :--- | :--- | :--- | :--- |
| `buildWhatsAppUrl(message)` | `https://wa.me/{whatsappNumber}?text={encoded}` | `message: string` (URI-encoded) | Opens pre-filled WhatsApp chat across divisions, updates, products, and enquiry form. |
| `enquirySchema` (Zod) | Client-side validation (`ContactSection.tsx`) | `fullName` (trim, min 2), `phone` (trim, 8–20 chars), `category` (6-value enum), `message` (trim, min 10) | Validates business enquiries before building the WhatsApp URL. |
| Google Maps Embed | `FARM_CONFIG.googleMapsEmbedUrl` | Lazy-loaded `<iframe>` (`q=...&z=15&output=embed`) | Displays live farm location pin in Satala, Maharashtra. |
| Google Maps Directions | `FARM_CONFIG.googleMapsDirectionsUrl` | `https://www.google.com/maps/search/?api=1&query=...` | Opens turn-by-turn navigation link externally. |
| Direct Telecom Links | `tel:` / `mailto:` | Phone numbers & email from `FARM_CONFIG` | One-tap calling and email enquiry. |
| Sentry (Optional) | `initSentry()` → `https://*.ingest.sentry.io` | `VITE_SENTRY_DSN` (env var); `tracesSampleRate: 0.2` in prod | Lazy-loaded client error and browser tracing telemetry. |

---

### 📸 Preview Images

| Live Share Preview (`og-reddy-farm.jpg`) | Hero Banner (`hero-farm.jpg`) |
| :---: | :---: |
| ![REDDY FARM Open Graph Preview](public/images/og-reddy-farm.jpg) | ![REDDY FARM Hero Banner](public/images/hero-farm.jpg) |

| Livestock (`goat-farm.jpg`) | Sugarcane (`sugarcane-field.jpg`) | Tomatoes (`tomato-farm.jpg`) |
| :---: | :---: | :---: |
| ![Reddy Goat Farm](public/images/goat-farm.jpg) | ![Reddy Sugarcane Farm](public/images/sugarcane-field.jpg) | ![Reddy Tomato Farm](public/images/tomato-farm.jpg) |

---

### ✅ Test Results

| Check | Command | Result | Details |
| :--- | :--- | :--- | :--- |
| **Unit Tests** | `npm test` (Vitest v5.1.2) | **PASS** | `4/4` passed in `src/App.test.tsx` (`7.42s` total; `1239ms` tests) — covers hero/sections, 5 divisions, enquiry submit button, and absence of harvester claims. |
| **Linting** | `npm run lint` (Oxlint) | **PASS** | `0` errors, `2` warnings (`react(only-export-components)` in `button.tsx` and `badge.tsx`), `87ms`. |
| **Build** | `npm run build` (`tsc -b && vite build`) | **PASS** | `2910` modules transformed in `945ms`. |

---

### ⚡ Performance Benchmarks

Measured directly from the local Vite 8 production build (`dist/`):

| Asset | Raw Size | Gzipped Size |
| :--- | ---: | ---: |
| `dist/index.html` | `11.32 kB` | `2.67 kB` |
| `dist/assets/react-vendor-BXoRX574.js` | `209.66 kB` | `65.30 kB` |
| `dist/assets/index-Ck2RIfB3.js` | `170.03 kB` | `45.01 kB` |
| `dist/assets/motion-vendor-BGvUPSM9.js` | `162.87 kB` | `57.07 kB` |
| `dist/assets/form-vendor-BXF1h2HP.js` | `125.66 kB` | `38.55 kB` |
| `dist/assets/ui-vendor-FHkkat-i.js` | `61.61 kB` | `21.34 kB` |
| `dist/assets/rolldown-runtime-BLXQ4ufn.js` | `0.77 kB` | `0.44 kB` |
| `dist/assets/index-BwIIibYX.css` | `67.59 kB` | `10.89 kB` |
| **Total JS** | **`730.60 kB`** | **`227.71 kB`** |
| **Total Dist (HTML + CSS + JS)** | **`809.51 kB`** | **`241.27 kB`** |
| **Static Images (`public/images/`, 22 files)** | **`3.73 MB`** | *(binary JPEG/PNG, lazy-loaded below the fold)* |

- **Build Duration:** `945ms`

---

### ⚖️ Engineering Trade-offs

| Decision | Benefit | Trade-off |
| :--- | :--- | :--- |
| **Static SPA (No Backend/DB)** | Zero hosting cost, instant CDN caching, no server maintenance or DB failure surface. | Content updates require editing `src/data/farmData.ts`, committing, and redeploying. |
| **WhatsApp Handoff (No Server Email/CRM)** | Matches local rural buyer habits; zero spam storage or backend costs. | Relies on visitors having WhatsApp installed; no server-side enquiry audit log. |
| **Shared `*.vercel.app` Subdomain** | Free, immediate HTTPS deployment. | Google Search may display `Vercel` instead of `REDDY FARM` as the site name until a custom domain is attached. |
| **Manual Vendor Chunking** | Better browser cache hits across app updates. | Larger initial JS payload (`227.71 kB` gzip) largely due to Motion + React Hook Form + Zod. |
| **Client-side Images in `public/images/`** | Simple filename-based photo swaps without CMS setup. | Images are unoptimized static files (`3.73 MB` total) rather than responsive WebP/AVIF sets from an image CDN. |
| **Inline CSP Exception (`'unsafe-inline'`)** | Compatible with inline JSON-LD schema and Tailwind/Motion styles. | Slightly weaker XSS defense than strict nonce-based CSP headers. |

---

### ⚠️ Known Limitations

- **No Custom Domain Yet:** Hosted on `reddyfarm.vercel.app`, so Google Search may show `Vercel` as the site name.
- **No CMS / Live Inventory:** Updates require editing `src/data/farmData.ts` and redeploying.
- **Partial Test Coverage:** Only 4 smoke/structure unit tests exist; form errors, lightbox navigation, and Playwright E2E flows are uncovered.
- **No Lighthouse / CWV Audit or Full UI Demo Yet:** Only build bundle metrics and source farm photos are included.
- **English-Only UI:** Visible interface copy is in English (Marathi appears in SEO metadata only).
