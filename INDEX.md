# Bosphorus Collective — Brand & Design Foundation Kit (`v1.0`)

Welcome! This folder contains everything needed to replace Bosphorus Collective's outdated Wix template look with a **premium, high-trust, institutional brand system** — built for both **English (`EN`)** and **Turkish (`TR`)** audiences.

---

## How This Kit Works (Plain English)

If you've never worked with a design system before, here is how the 4 pieces fit together:

1. **The Visual Brand Book (`PDF`):** The polished, presentation-ready guide you can send straight to founders, schools, designers, or sponsors so everyone *sees* the brand immediately — logos, colors, fonts, website wireframe, and rules on 10 clean pages.
2. **The Strategy & Rulebooks (`docs/`):** Plain-English written guides explaining *why* we chose each direction, how our 3 divisions fit together, and how the new website should turn visitors into tracked CRM leads.
3. **The Master Switches (`tokens/`):** Instead of manually typing `#0F1D2E` or `Source Serif 4` in 200 places, web builders and designers load these two files. Change a color in one spot, and every page stays consistent.
4. **The Live Interactive Board (`preview/`):** A single webpage you can open right in Chrome to click color swatches (copies the HEX code automatically!), toggle **EN / TR** text live, and see how buttons, cards, and forms actually feel on screen.

---

## Master Index — Every File in This Folder

| File / Path | What It Contains | Who Uses It |
|---|---|---|
| [`demo/index.html`](demo/index.html) | **Obsidian & Art Deco Keynote Demo (Latest)** — theatrical `#07090D` obsidian & `#C6B089` champagne-gold showcase with oversized sculptural `BOSPHORUS` wordmark, glowing official bridge emblem, sticky scroll-driven Chapters, stepped Art Deco Pillars & 2026 Flagships, endorsement spotlight, Manifesto launch band, and Obsidian CRM Inquiry Sheet (`EN / TR`). | **Founders, BD Lead, Sponsors, Web Developer** (flagship demo!) |
| [`demo/apple-light-v1.html`](demo/apple-light-v1.html) | **Light Apple Product-Launch Demo (Archive)** — luminous `#FFFFFF` / `#F5F5F7` concept with Highlights carousel, anodized-aluminum Pro Display CRM explorer, Flagship switcher, and floating Liquid Glass pill. | Design Comparison / Archive |
| [`demo/media/`](demo/media/) | Optimized real Bosphorus Collective conference photos, venue aerials, educator portraits, and SANKO crest pulled from `bosphoruscollective.com`. | Web Developer / Demo |
| [`brand-book/Bosphorus-Collective-Brand-Guidelines.pdf`](brand-book/Bosphorus-Collective-Brand-Guidelines.pdf) | **10-page executive A4 landscape PDF** showing every brand spec visually (cover, positioning, logos, sub-brands, colors, fonts, UI components, photography rules, website wireframe, and quick-start). | **Founders, BD Lead, Sponsors, Designers** (share this first!) |
| [`brand-book/brand-guidelines-source.html`](brand-book/brand-guidelines-source.html) | Editable HTML/CSS source used to generate the 10-page PDF via Chrome. Edit copy or update logos here and re-print anytime. | Web Designer / Future Updates |
| [`preview/brand-board.html`](preview/brand-board.html) | **Interactive live brand board** — open in Chrome to click-to-copy HEX codes, switch EN/TR typography live, and inspect real buttons, division cards, and the routed inquiry form. | Founders, BD Lead, Web Developer |
| [`docs/01-brand-foundation.md`](docs/01-brand-foundation.md) | Positioning shift (*Before → After*), 3 buyer journeys (Schools, Sponsors, Delegates), sub-brand hierarchy (`BC Academics / Events / Expo`), tone of voice, and photography art direction. | Founders, BD, Content Writers |
| [`docs/02-design-system.md`](docs/02-design-system.md) | Apple HIG-inspired principles, complete WCAG contrast color table, `Source Serif 4` + `Inter` type scale, logo clear-space rules, spacing grid, and component rules. | Designers, Deck Creators, Developers |
| [`docs/03-website-blueprint.md`](docs/03-website-blueprint.md) | Bilingual `TR | EN` sitemap, 6-section homepage plan, reusable Event CMS model, CRM-ready routed inquiry form spec, and KVKK/trust checklist. | Web Developer, BD / CRM Setup |
| [`tokens/tokens.css`](tokens/tokens.css) | Drop-in CSS variables (`:root`) + starter button/card/container classes for Webflow, Framer, or Next.js builds. | Web Developer |
| [`tokens/tokens.json`](tokens/tokens.json) | Machine-readable JSON tokens (HEX, RGB, CMYK, contrast, usage) for Figma, design tools, and code pipelines. | UI Designer / Web Developer |
| [`assets/bosphorus-logo-stacked-gold.png`](assets/bosphorus-logo-stacked-gold.png) | **Official stacked champagne-gold master logo** (`2250×1399` px transparent PNG, downloaded from `bosphoruscollective.com`). Works on both light and dark grounds. | Decks, Docs, Print, Covers |
| [`assets/bosphorus-logo-horizontal-white.png`](assets/bosphorus-logo-horizontal-white.png) | **Official horizontal white header lockup** (`500×125` px transparent PNG). Dark navy grounds only. | Dark Hero, Covers, Footer |
| [`assets/bosphorus-logo-horizontal-navy.png`](assets/bosphorus-logo-horizontal-navy.png) | **Horizontal Deep Navy lockup** (`500×125` px transparent PNG, cleanly derived from official header mark with halo removed). | Light Website Headers & Docs |
| [`assets/bosphorus-bridge-mark-gold.png`](assets/bosphorus-bridge-mark-gold.png) | **Official bridge symbol icon** (`512×512` px transparent PNG, cropped from stacked gold master). | Favicons, Social Avatars, Badges |
| [`assets/bosphorus-logo-og-card.png`](assets/bosphorus-logo-og-card.png) | Official navy social preview card (`720×900` px) archived from `og:image`. | Social / Archive Reference |

---

## Quick-Start Workflows

### 1. Presenting to the Founders Today (2 minutes)
1. Open [`brand-book/Bosphorus-Collective-Brand-Guidelines.pdf`](brand-book/Bosphorus-Collective-Brand-Guidelines.pdf) to walk through the complete visual direction page by page.
2. Open [`preview/brand-board.html`](preview/brand-board.html) in Chrome to show live hover interactions, Turkish/English typography, and the new routed inquiry form.
3. Ask for sign-off on: (a) Palette & fonts, (b) Original `.AI`/`.SVG` master vector file from the logo creator for large-format print banners (since `bosphoruscollective.com` currently hosts raster PNGs only), and (c) Approved partner school logos + leadership bios.

### 2. Setting Up Canva for Pitch Decks & Social Posts (5 minutes)
1. Create a new **Canva Brand Kit** named `Bosphorus Collective`.
2. Add the **Core 5 Colors**: `#F8F7F4` (Alabaster), `#FFFFFF` (White), `#EFECE6` (Stone), `#0F1D2E` (Deep Bosphorus Navy), `#8A6526` (Burnished Brass) — plus `#C9A45C` for text/rules on dark slides.
3. Set Fonts: **Heading = `Source Serif 4`** (SemiBold), **Subheading/Body = `Inter`** (Regular/Medium).
4. Upload the official logo PNGs from [`assets/`](assets/).

### 3. Handing Off to a Web Developer / Webflow / Framer
Send the entire folder — specifically tell them to start with:
1. [`docs/03-website-blueprint.md`](docs/03-website-blueprint.md) (sitemap, homepage sections, CMS model, CRM intake, KVKK)
2. [`tokens/tokens.css`](tokens/tokens.css) and [`tokens/tokens.json`](tokens/tokens.json) (exact design switches)
3. [`docs/02-design-system.md`](docs/02-design-system.md) (spacing, contrast, component specs)

---

## Next Planned Milestones (After Brand Approval)
- **Step 2:** Gather real high-res conference photography, approved partner logos, and founder bios.
- **Step 3:** Build the live responsive **Homepage Prototype** and reusable **Event Microsite Template** (`BCMUN`, `COP`).
- **Step 4:** Connect the routed inquiry forms to a real **CRM + WhatsApp Business** workflow (replacing Google Forms + manual Excel).

---

*Direction: Institutional Editorial ("Modern Diplomatic Authority") · Version 1.0 · Istanbul, 2026*
