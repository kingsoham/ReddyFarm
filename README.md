# REDDY FARM — Enterprise Website

*Rooted in Tradition. Growing with Technology.*

**Live Website:** https://reddyfarm.vercel.app/

A responsive, modern single-page website built with **React + Vite + TypeScript + Tailwind CSS v4** and the **Soham Vibe Coding Toolkit** stack (`shadcn/ui` patterns + Radix primitives, `motion`, `lucide-react`, `@tanstack/react-query`, `react-hook-form`, `zod`, `sonner`, `@sentry/react`, `vitest`, `playwright`, `eslint`, `prettier`).

## Brand Color Palette
- **Forest Green:** `#1B4332` (`#122D21` deep, `#24533F` mid)
- **Leaf Green:** `#40916C` (`#52B788` soft, `#2D6A4F` dark)
- **Earth Beige:** `#E6D5B8` (`#EFE4D0` soft, `#D4BC96` deep)
- **Cream:** `#FAF6EE` (`#F3ECDE` warm, `#FFFCF7` pure)
- **Harvest Brown:** `#6F4E37` (`#4E3422` deep, `#8C6345` warm)

## How to Add Your Real Farm Details (1 file)
Open [`src/data/farmData.ts`](src/data/farmData.ts) and update:
- `FARM_CONFIG.whatsappNumber` — digits with country code (e.g., `'9198XXXXXXXX'`)
- `FARM_CONFIG.phoneDisplay`, `email`, `locationLabel`, `locationNote`
- `FARM_CONFIG.googleMapsEmbedUrl` — paste your Google Maps embed URL to show the live pin
- `FARM_CONFIG.socials.instagram` & `facebook`
- `FOUNDERS` — Father's & Uncle's full names, bios, and quotes
- `FARM_UPDATES` & `PRODUCTS_SERVICES` — current seasonal availability

## How to Swap in Real Farm Photographs
Replace any image inside `public/images/` keeping the exact same filename:
- `hero-farm.jpg` (16:9 wide aerial/field hero)
- `farm-landscape.jpg` (About section)
- `founder-1.jpg` & `founder-2.jpg` (3:4 portraits of founders)
- `goat-farm.jpg`, `sugarcane-field.jpg`, `tomato-farm.jpg`, `seasonal-crops.jpg`, `agro-tractor.jpg` (Divisions & Gallery)
- `drip-irrigation.jpg` (Technology & Gallery)

## Scripts
```bash
npm run dev      # Start local dev server
npm run build    # Type-check + production build
npm run preview  # Preview production build
npm run test     # Run Vitest unit/component tests
npm run lint     # Run linter
```

## Optional Production Monitoring (Sentry)
Copy `.env.example` to `.env` and add your `VITE_SENTRY_DSN` key.
