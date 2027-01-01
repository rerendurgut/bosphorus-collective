# 02 — Design System (Visual Rules & Specs)

> **What this file is (in plain English):** This is the visual rulebook for Bosphorus Collective. Whether someone is designing a website, a Canva sponsorship deck, or a printed conference handbook, following these exact fonts, colors, spacing, and logo rules keeps everything looking like one cohesive, premium institution.

---

## 1. Design Principles (Adapted from Apple HIG)

We borrow the *design discipline* from Apple's Human Interface Guidelines (`dickwu/apple-design-skill` principles) and tailor it to an international diplomatic and event institution:

1. **Purpose:** Every section, photo, and button must help a school, sponsor, or delegate take a clear decision. Remove decorative noise, blank sections, and duplicate links.
2. **Simplicity:** Keep 90–95% of every screen calm and neutral. One main idea per section, generous breathing room, and at most one primary button per view.
3. **Craft:** Optical typography hierarchy, crisp 1px hairlines instead of heavy drop shadows, consistent corner radii, aligned edges, and zero spelling or copy-paste errors.
4. **Flexibility:** True responsive layout across desktop (`1440px`), tablet (`768–1024px`), and mobile (`390px`), plus clean support for both **English (`EN`)** and **Turkish (`TR`)** text lengths.
5. **Responsibility:** High contrast (WCAG AA/AAA), accessible font sizes (`13px` absolute minimum, `16px` body), transparent KVKK/privacy notices, and real verifiable proof instead of inflated hype.

---

## 2. Color System (90 / 7 / 3 Proportion Rule)

Use color with restraint:
- **90–95% Neutral Canvas & Surfaces:** Warm Alabaster, Pure White, Soft Stone (gives the calm, editorial prestige feel).
- **5–7% Structural Ink & Brand Action:** Deep Bosphorus Navy (headlines, primary CTA buttons, institutional dark footer/cover).
- **Under 3% Prestige Accent:** Burnished Brass (strictly thin hairlines, eyebrow labels, section markers — never large loud fills).

### Complete Palette Table

| Swatch Name | Role | HEX | RGB | CSS Token | Contrast Check |
|---|---|---|---|---|---|
| **Warm Alabaster** | Main page canvas | `#F8F7F4` | `248, 247, 244` | `--bg-canvas` | Base light ground |
| **Pure White** | Cards, forms, panels | `#FFFFFF` | `255, 255, 255` | `--bg-surface` | Clean elevation |
| **Soft Stone** | Alternating sections | `#EFECE6` | `239, 236, 230` | `--bg-subtle` | Subtle rhythm |
| **Deep Bosphorus Navy** | Dark band, cover, footer | `#0F1D2E` | `15, 29, 46` | `--bg-dark` | Base dark ground |
| **Elevated Navy** | Cards on dark bands | `#172A42` | `23, 42, 66` | `--bg-dark-elevated` | Dark surface layer |
| **Deep Navy Ink** | Primary text & headings | `#0F1D2E` | `15, 29, 46` | `--ink-primary` | **15.4:1 AAA** on `#F8F7F4` |
| **Slate Secondary** | Supporting paragraphs | `#475467` | `71, 84, 103` | `--ink-secondary` | **7.1:1 AAA** on `#F8F7F4` |
| **Muted Slate** | Meta, dates, labels | `#5F6B7A` | `95, 107, 122` | `--ink-muted` | **5.05:1 AA** on `#F8F7F4` |
| **Warm Alabaster Ink** | Primary text on dark | `#F8F7F4` | `248, 247, 244` | `--ink-on-dark` | **15.4:1 AAA** on `#0F1D2E` |
| **Mist Blue-Gray** | Muted text on dark | `#B8C4D4` | `184, 196, 212` | `--ink-on-dark-muted` | **9.4:1 AAA** on `#0F1D2E` |
| **Bosphorus Navy (CTA)** | Primary filled button | `#0F2A44` | `15, 42, 68` | `--brand-primary` | **14.3:1 AAA** w/ white |
| **Bosphorus Navy Hover** | Primary button hover | `#183C5E` | `24, 60, 94` | `--brand-primary-hover` | **11.1:1 AAA** w/ white |
| **Burnished Brass** | Light-ground accent (`<3%`) | `#8A6526` | `138, 101, 38` | `--accent-brass` | **5.05:1 AA** on `#F8F7F4` |
| **Antique Brass (Dark)** | Dark-ground accent (`<3%`) | `#C9A45C` | `201, 164, 92` | `--accent-brass-on-dark` | **7.04:1 AAA** on `#0F1D2E` |

### Semantic Status Colors (Forms, Badges & Availability)
- **Success (Confirmed / Open):** `#166534` text on `#ECFDF3` background
- **Warning (Limited Seats / Deadline):** `#9A5B13` text on `#FEF9EC` background
- **Error (Closed / Validation Error):** `#B42318` text on `#FEF3F2` background

### Strict Color Don'ts
- **Zero pure black (`#000000`):** Always use Deep Bosphorus Navy (`#0F1D2E`) instead — softer, warmer, more institutional.
- **Zero violet, purple, or neon gradients:** Violates diplomatic authority and clashes with our palette.
- **No light-gold text on white:** Never use `#C9A45C` on `#FFFFFF` or `#F8F7F4` (fails contrast). Always switch to Burnished Brass `#8A6526` on light grounds.
- **No text directly over busy photos:** Place photos beside text or behind a calm dark Navy band with high contrast.

---

## 3. Typography System

We replace the old site's 7+ mixed fonts with **exactly 2 Google Fonts**, both free for commercial web & print use and verified for **full Turkish `latin-ext` character support**: `ğ, Ğ, ş, Ş, ı, İ, ö, Ö, ü, Ü, ç, Ç`.

1. **Display / Headlines — `Source Serif 4`**
   - *Why:* Authoritative, modern editorial serif with optical sizing (crisp thin strokes at headline size, sturdy and readable at sub-heading size). Feels like a respected global forum or university publication.
   - *Weights:* Regular (`400`), Italic (`400` for pull quotes), SemiBold (`600`), Bold (`700`).
2. **Body / UI / Metrics — `Inter`**
   - *Why:* The closest open-source web equivalent to Apple's `SF Pro`. Ultra-clean at small sizes, effortless scanning in tables and forms, with built-in **tabular numbers (`font-variant-numeric: tabular-nums`)** so statistics (`20,000+`, `81`, `2019`) line up cleanly.
   - *Weights:* Regular (`400`), Medium (`500`), SemiBold (`600`), Bold (`700`).

**Google Fonts Load URL:**
```text
https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&display=swap
```

### Type Scale Table

| Role | Font Family | Desktop Size | Mobile Size | Weight | Line Height | Tracking | Usage |
|---|---|---|---|---|---|---|---|
| **H1 (Hero)** | `Source Serif 4` | `56px` | `36px` | `600` | `1.10` | `-0.02em` | One per page, main page title |
| **H2 (Section)** | `Source Serif 4` | `36px` | `28px` | `600` | `1.18` | `-0.015em` | Major section titles |
| **H3 (Card / Sub)** | `Source Serif 4` | `22px` | `20px` | `600` | `1.28` | `-0.01em` | Division titles, event names |
| **Lead** | `Inter` | `20px` | `18px` | `400` | `1.50` | `0` | Hero subtitle, section intros |
| **Body** | `Inter` | `16px` | `16px` | `400` | `1.60` | `0` | Paragraphs (`max-width: 62ch`) |
| **Small** | `Inter` | `14px` | `14px` | `400` | `1.50` | `0` | Secondary specs, footnotes |
| **Label / Eyebrow** | `Inter` | `13px` | `13px` | `500` | `1.30` | `+0.04em` | Uppercase division/section labels, metadata |

*Hard floor:* **Never use text smaller than `13px`** anywhere on the web or in digital PDFs.

---

## 4. Logo System, Clear Space & Misuse Rules

> **Official Source Assets:** All logo files in [`../assets/`](../assets/) are extracted directly from the live `bosphoruscollective.com` website (plus two clean derivatives created from those exact pixels for light navbars and square icons).

| Asset File | Dimensions | Format | Where to Use |
|---|---|---|---|
| `bosphorus-logo-stacked-gold.png` | `2250 × 1399` px | Transparent PNG (official master) | Covers, pitch decks, print docs — readable on **both light and dark** grounds |
| `bosphorus-logo-horizontal-white.png` | `500 × 125` px | Transparent PNG (official header) | **Dark navy grounds only** (`#0F1D2E`, `#172A42`, dark hero/footer) |
| `bosphorus-logo-horizontal-navy.png` | `500 × 125` px | Transparent PNG (derived, halo-free) | Light website navbars, headers, and documents (`#F8F7F4`, `#FFFFFF`) |
| `bosphorus-bridge-mark-gold.png` | `512 × 512` px | Transparent PNG (cropped from master) | Favicons, social avatars, event badges, subtle watermarks |
| `bosphorus-logo-og-card.png` | `720 × 900` px | Opaque PNG (official `og:image`) | Reference archive of existing social preview card |

> **Action Item for Large-Format Print:** Because `bosphoruscollective.com` currently hosts **raster PNGs only** (no `.SVG` vector exists on the site), request the original **`.AI` / `.SVG` vector master** from the original logo designer before printing large stage backdrops, `BC Expo` booths, or roll-up banners.

### Sizing & Clear Space
- **Clear Space:** Keep empty space equal to at least **`0.5×` the wordmark height** around every side of the logo.
- **Minimum Width:** Horizontal lockup ≥ `160px` (digital) / `42mm` (print). Bridge icon mark ≥ `24px` (digital) / `12mm` (print).
- **Misuse Rules (Never):**
  1. Do not stretch, squish, or distort proportions.
  2. Do not apply extra drop shadows, outer glows, gradients, or neon recolors.
  3. Do not place the white header logo on light backgrounds, or low-contrast placements on busy photos.
  4. Do not retype the wordmark in a different font or alter the bridge curve proportions.

---

## 5. Layout Grid, Spacing & Elevation

- **Spacing Scale (`4px` base unit):**
  `4px` (`--space-1`) · `8px` (`--space-2`) · `12px` (`--space-3`) · `16px` (`--space-4`) · `24px` (`--space-5`) · `32px` (`--space-6`) · `48px` (`--space-7`) · `64px` (`--space-8`) · `96px` (`--space-9`) · `128px` (`--space-10`)
- **Responsive Grid:**
  - Container max width: `1280px` (centered, equal left & right edges)
  - Desktop (`≥1024px`): 12 columns, `24px` gap, `80px` horizontal gutter
  - Tablet (`641–1023px`): 12 columns, `24px` gap, `32px` horizontal gutter
  - Mobile (`≤640px`): 4 columns (or stacked 1-col cards), `12px` gap, `24px` margin
- **Corner Radii:**
  - `--radius-sm` (`4px`): Buttons, form inputs, tags
  - `--radius-md` (`8px`): Embedded images, inner panels, callout boxes
  - `--radius-lg` (`12px`): Primary content cards (divisions, testimonials, event cards)
  - `--radius-pill` (`999px`): Small status badges (`Open`, `Registration Open`)
- **Elevation (Hairlines Over Heavy Shadows):**
  - Default cards use a crisp `1px solid rgba(15, 29, 46, 0.12)` hairline border on Pure White `#FFFFFF` — **no heavy drop shadow**.
  - Interactive linked cards lift softly on hover (`translateY(-2px)` + whisper shadow `0 8px 24px rgba(15, 29, 46, 0.06)` + stronger border `0.22`).

---

## 6. Core UI Component Rules

- **Primary Button (`.bc-btn-primary`):** Solid `#0F2A44`, white `#F8F7F4` text, `46px` height, `4px` radius, `16px` medium label. Use **once** per viewport section for the main action.
- **Secondary Button (`.bc-btn-secondary`):** Transparent fill, `1px` border `rgba(15, 29, 46, 0.22)`, `#0F1D2E` text, `46px` height.
- **Division Card (`.bc-card`):** Live HTML text — Burnished Brass eyebrow (`BC ACADEMICS`), `Source Serif 4` H3 title, concise 2-line outcome description in `Inter`, and a clear bottom action link (`Explore program →`). Zero baked-in PNGs.
- **Stat / Proof Strip:** Tabular numbers in `Source Serif 4` or `Inter SemiBold` (`2019`, `20,000+`, `81`) paired with short muted labels (`Founded`, `Participants`, `Provinces Reached`).
- **Testimonial Card:** Crisp white card with thin brass top rule or subtle quote mark, translated cleanly to match the active page language (`TR` or `EN`), full educator name, title, and school name (high contrast, zero gradient fade covering text).
- **Navigation Bar:** Opaque solid ground (`#F8F7F4` or `#FFFFFF`), `1px` bottom hairline, `72px` desktop height (`56px` mobile), 4–5 clean single-word links (`Services`, `Events`, `About`, `Contact`), a clean `TR | EN` switcher, and **one** primary `Partner With Us` CTA button (no duplicate `Contact Us` link!).
