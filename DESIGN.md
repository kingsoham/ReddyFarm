# REDDY FARM — Design System (`DESIGN.md`)

> *Rooted in Tradition. Growing with Technology.*

This guide records the locked brand identity, layout rules, motion principles, and quality guardrails for the **REDDY FARM** website so every future edit stays cohesive.

---

## 1. Locked Brand Color Palette

All surfaces, text, accents, and borders stay strictly inside these 5 earthy brand families:

| Token | Name | Hex | Primary Usage |
|---|---|---|---|
| `--color-forest` | **Forest Green** | `#1B4332` | Primary brand color, dark sections, primary buttons, nav accents |
| `--color-forest-deep` | Deep Forest | `#122D21` | Body headings on light canvas, hero scrim, footer canvas |
| `--color-forest-mid` | Mid Forest | `#24533F` | Button hover states, subtle dark borders |
| `--color-leaf` | **Leaf Green** | `#40916C` | Interactive accents, active indicators, WhatsApp highlights |
| `--color-leaf-soft` | Soft Leaf | `#52B788` | Tagline & icons on dark Forest Green surfaces |
| `--color-leaf-dark` | Dark Leaf | `#2D6A4F` | Accessible green text & check icons on Cream |
| `--color-beige` | **Earth Beige** | `#E6D5B8` | Secondary band fills, chips, hairline borders, accents on dark |
| `--color-beige-soft` | Soft Beige | `#EFE4D0` | Subtle tinted card highlights |
| `--color-beige-deep` | Deep Beige | `#D4BC96` | Crisp hairline dividers and subtle card borders |
| `--color-cream` | **Cream** | `#FAF6EE` | Primary light canvas background |
| `--color-cream-warm` | Warm Cream | `#F3ECDE` | Alternating subtle section background |
| `--color-cream-pure` | Pure Cream | `#FFFCF7` | Elevated cards, form inputs |
| `--color-harvest` | **Harvest Brown** | `#6F4E37` | Eyebrow labels, italic display accents, seasonal tags |
| `--color-harvest-deep` | Deep Harvest | `#4E3422` | High-contrast brown label text |
| `--color-harvest-warm` | Warm Harvest | `#8C6345` | Subtle hover accents |

*Exception:* Validation error states use accessible red (`#B91C1C` / `text-red-700`) so errors remain unmistakable against cream.

---

## 2. Typography

- **Display / Headings:** `Zilla Slab` (weights 500, 600, 700) — bold architectural heritage slab-serif matched to the two-tone `REDDY` (Cream/Forest) + `FARM` (Earth Beige/Harvest) lockup.
- **Body / UI:** `Work Sans` (weights 400, 500, 600, 700) — crisp, grounded humanist grotesk paired with `text-wrap: pretty` and generous `leading-relaxed`.
- **Numerals:** Use `tabular-nums` for division markers (`01`–`05`) and journey steps (`01`–`04`).
- **Eyebrows:** `11px`, uppercase, `tracking-[0.18em–0.24em]`, `font-semibold`.

---

## 3. Section Rhythm & Layout

Alternating light/warm/dark bands give clear editorial pacing without heavy box clutter:

1. **Hero (`#home`)** — **Grounded Frame**: deep Forest Green outer frame with an inset rounded panoramic golden-hour field card and subtle scroll parallax
2. **About (`#about`)** — Cream canvas, editorial hairline timeline (no nested cards)
3. **Founders (`#founders`)** — **LOCKED / DO NOT ALTER** Earth Beige band
4. **Divisions (`#divisions`)** — **Bento Grid**: Cream canvas, featured `REDDY GOAT FARM` card + photo grid with single-line sliding pill tabs
5. **Technology (`#technology`)** — Dark Forest Green showcase, balanced 2-row bento grid (5 items: 2-col featured + 1 + 1 + 1 + 1)
6. **Gallery & Updates (`#gallery`)** — Warm Cream canvas, balanced 4×2 desktop grid (7 photos, hero spans 2 cols) + hairline-divided Farm Updates
7. **Products & Services (`#products`)** — Cream canvas, structured 4-row direct enquiry table (`Livestock`, `Agriculture`, `Machinery`, `Other Crops`)
8. **Contact (`#contact`)** — Soft Earth Beige canvas, direct contact info + map card + Zod-validated WhatsApp enquiry form
9. **Footer** — Deep Forest Green canvas, semantic `<h3>` columns that link & pre-filter Divisions

---

## 4. Motion Principles

- Wrapped globally in `<MotionConfig reducedMotion="user">`.
- Scroll progress bar (`ScrollProgress.tsx`): subtle `2.5px` spring-smoothed Leaf Green → Beige line.
- Hero parallax (`useScroll` + `useTransform`): smooth subtle depth on the backdrop image only.
- Filter tabs use `layoutId` spring pills (`divisionsActivePill`, `techActivePill`, `galleryActivePill`).
- Avoid noisy `animate-bounce` loops or generic blurred gradient blobs behind dark sections.

---

## 5. Content & Asset Rules

- **Founders section:** Do **not** alter `src/components/FoundersSection.tsx` or `FOUNDERS` in `src/data/farmData.ts` unless explicitly requested.
- **Offerings accuracy:** Do **not** list mechanical sugarcane harvesting services — REDDY FARM does not provide them.
- **Single source of truth:** All editable copy, contact info, WhatsApp messages, and seasonal availability live in `src/data/farmData.ts`.
- **Images:** Keep assets inside `public/images/` compressed (target `< 300 KB` each, `loading="lazy"` below the fold, explicit `width`/`height`).

---

## 6. Locked Final Layouts

- **Hero:** Grounded Frame (inset panoramic frame with parallax)
- **Divisions:** Bento Grid (featured card + photo grid)
- **Design Lab:** Removed after locking the winning layouts.
