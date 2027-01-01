# Bosphorus Collective — Website Design & Rules

This document is the single source of truth for the visual design, layout rules, color tokens, and teammate editing standards of the **Bosphorus Collective** website ([`upload/index.html`](upload/index.html)).

Whenever you add a new page (for example, `upload/sankocop31/index.html`), update copy, or tweak styling, follow these rules so the entire brand reads like one cohesive institution.

---

## 1. Design Philosophy & Non-Negotiable Rules

The website blends **Apple-keynote editorial restraint** with **understated Art Deco luxury**:

- **Open canvas, never boxy SaaS:** Place sections directly on the full-width canvas separated by ultra-thin `1px` hairlines. Avoid nested bordered cards, tinted callout boxes, thick drop shadows, and pill-shaped buttons.
- **Sharp architectural edges:** Primary buttons, inputs, thumbnails, filmstrip frames, and controls use **`border-radius: 0`**. (Only portrait/avatar circles inside testimonials use `999px`.)
- **Strict Brand Kit color lock:** Do **not** invent unapproved hue tints (no neon blue, red, emerald, or purple overlays/accents). Differentiate sections and pillars using typography, framing, opacity, and photography — never off-brand colors.
- **No pure black or stark white canvas:** Dark Mode uses deep midnight navy **`#000E29`** (never `#000000`). Light Mode uses Warm Alabaster **`#F8F7F4`** (never `#FFFFFF` as the page ground).
- **One confident action per view:** Keep CTAs understated — sharp rectangular outline buttons with `Inquire` / `Connect`, never loud filled gold pills.
- **Zero hardcoded fake content in production:** All dynamic events, galleries, testimonials, and partner logos come from **Sanity Studio** (`ckcfsck3`). Empty optional sections hide automatically instead of showing placeholders.

---

## 2. Color Token System

The site supports both **Dark Mode** (default when unset) and **Warm Alabaster Light Mode** (`[data-theme="light"]`), persisted via `localStorage['bc-theme']` with zero-FOUC boot.

### Dark Mode vs. Light Mode Tokens

| Role | CSS Token | Dark Mode | Light Mode | Usage |
| --- | --- | --- | --- | --- |
| **Page Canvas** | `--gece` | `#000E29` | `#F8F7F4` | Main full-bleed background |
| **Elevated Surface** | `--lacivert` | `#131C2D` | `#EFECE6` | Subtle tonal elevation, modals, hover tint |
| **Structural Midtone** | `--celik` | `#344564` | `#344564` | Ambient radial vignettes |
| **Primary Ink** | `--beyaz` | `#FFFFFF` | `#000E29` | Headlines, strong labels, primary button text |
| **Strong Secondary Ink** | `--buz` | `#DCE4EE` | `#131C2D` | Titles, outlines, locations |
| **Secondary Copy** | `--acik-mavi` | `#B9C7DA` | `#344564` | Supporting paragraphs, nav links, captions |
| **Muted Metadata** | `--soguk-mavi` | `#8FA3BF` | `#5F6B7A` | Eyebrows, form labels, pillar tags |
| **Gold / Brass Accent** | `--altin` | `#DCC079` | `#8A6526` | `1px` hairlines, active dots, borders, eyebrows |
| **Deep / Hover Brass** | `--gold-bright` | `#EAD59E` | `#6E4E1B` | Hover borders, active status text |
| **Primary Hairline** | `--cizgi-koyu` | `rgba(220, 228, 238, 0.18)` | `rgba(19, 28, 45, 0.16)` | Section dividers, underlines, frame edges |
| **Gold Hairline** | `--gold-line` | `rgba(220, 192, 121, 0.24)` | `rgba(138, 101, 38, 0.28)` | Calendar row dividers, testimonial frame lines |
| **Strong Gold Line** | `--gold-line-strong` | `rgba(220, 192, 121, 0.50)` | `rgba(138, 101, 38, 0.52)` | Active rules, focus accents |

### Immutable On-Photo Tokens (`--on-photo-*`)
Elements sitting directly over dark photographic scrims (**Collective Pillars** and **Cinematic Filmstrip** captions) **must always use `--on-photo-*` tokens**, never `--beyaz` or `--gece`, so white typography remains crisp in **both** Dark and Light Mode:

- `--on-photo-bg`: `#000E29`
- `--on-photo-surface`: `#131C2D`
- `--on-photo-ink`: `#FFFFFF`
- `--on-photo-ice`: `#DCE4EE`
- `--on-photo-muted`: `#B9C7DA`
- `--on-photo-subtle`: `#8FA3BF`
- `--on-photo-line`: `rgba(220, 228, 238, 0.18)`
- `--on-photo-rule`: `rgba(220, 228, 238, 0.45)`

### Strict Color Don'ts
- **Never use `#DCC079` light gold on light backgrounds** (fails contrast); always use Burnished Brass **`#8A6526`** / **`#6E4E1B`** in Light Mode.
- **Never place gold borders or accents directly adjacent to busy event photos** (use neutral ice/slate hairlines on photos).
- **Never use `#000000`** for backgrounds or typography.

---

## 3. Typography System

Loaded from Google Fonts (verified for full Turkish `latin-ext` support: `ğ Ğ ş Ş ı İ ö Ö ü Ü ç Ç`):

| Role | Font Family | CSS Variable | Weights | Notes |
| --- | --- | --- | --- | --- |
| **Display / Headlines** | `Cormorant Garamond` | `--font-serif` | `400`, `500`, `600`, italic `400` | Hero H1, section headlines, event titles, testimonial quotes, filmstrip titles |
| **Labels / Eyebrows / CTAs** | `Barlow Condensed` | `--font-cond` | `500`, `600` | Tracked uppercase (`0.14em–0.24em`), dates, locations, buttons, nav links |
| **Body / UI** | `Inter` | `--font-sans` | `400`, `500`, `600` | Paragraphs (`max-width: 58ch`), form inputs, captions, footer text |

- Use `font-variant-numeric: lining-nums tabular-nums;` on dates, counters (`01 / 05`), and metrics (`20,000+`, `81 / 81`).
- Keep eyebrows styled with `.deco-eyebrow` (`— LABEL —`) and minimal flanking `22px × 1px` gold hairlines.

---

## 4. Logo Rules & Theme Asset Mapping

Always use the **official SVG marks** inside `assets/brand-kit/`. Never distort proportions, retype the wordmark, or add drop shadows, glows, or CSS filters (`filter: none`).

| Placement | Dark Mode Asset (`data-logo-dark`) | Light Mode Asset (`data-logo-light`) |
| --- | --- | --- |
| **Topbar** | `assets/brand-kit/logo-sideways-white.svg` | `assets/brand-kit/logo-sideways-navy.svg` |
| **Hero Centerpiece** | `assets/brand-kit/logo-bridge-gold.svg` | `assets/brand-kit/logo-bridge-navy.svg` |
| **Manifesto Closing Band** | `assets/brand-kit/logo-main-gold-bridge.svg` | `assets/brand-kit/logo-main-navy.svg` |
| **Footer** | `assets/brand-kit/logo-sideways-white.svg` | `assets/brand-kit/logo-sideways-navy.svg` |
| **Inquiry Overlay Topbar** | `assets/brand-kit/logo-sideways-white.svg` | `assets/brand-kit/logo-sideways-navy.svg` |

- Always include **both** `data-logo-dark` and `data-logo-light` attributes on any new brand logo `<img>` so theme switching swaps assets automatically.
- Note on paths: **`upload/index.html`** references `assets/brand-kit/...`, whereas **`demo/index.html`** references `../assets/brand-kit/...`. Keep the two in sync whenever you update the landing page.

---

## 5. Section-by-Section Architecture & Rules

Order of `<main>` sections on the landing page:

1. **Minimal Glass Topbar (`.topbar`, `64px` fixed):**
   - Left: sideways logo (`height: 36px` desktop, `28px` mobile).
   - Center: concise nav links (`Calendar`, `Atmosphere`, `Pillars`, `Manifesto`).
   - Right: `EN / TR` switcher · `1px` separator · Theme toggle (`Light`/`Dark` or `Açık`/`Koyu`, icon-only at `<= 520px`) · sharp outline `Inquire` CTA (hidden inside drawer on mobile).
   - Keep zero horizontal overflow on `390px` mobile (`topbarScrollW === topbarClientW === 390`).

2. **Hero Stage (`#top`):**
   - Oversized sculptural metallic `BOSPHORUS` serif wordmark with slow specular sheen behind the commanding **Bridge Emblem**, `COLLECTIVE` tracked eyebrow below, H1, concise subtitle, primary `Inquire →` button, secondary `Explore Calendar ›` link, and two-metric foot bar (`20,000+ Delegates` · `81 / 81 Provinces`).
   - **Rule:** Do **not** add heritage year labels (such as `EST. 2019`, `since 2019`, or `2019 · Istanbul`).

3. **Upcoming Calendar — *The Season Ahead* (`#flagships`):**
   - Positioned immediately below the Hero.
   - Borderless 4-column editorial row list divided only by `1px` horizontal gold hairlines:
     1. **Date & Status** (`.cal-date-col`) — e.g. `NOV 7–8, 2027` + subtle status tag (`OPEN`, `LIMITED`, `ANNOUNCING SOON`).
     2. **Event Title** (`.cal-title`) — editorial serif headline.
     3. **Location & Pillar** (`.cal-pillar`) — location stacked cleanly on line 1 (`GAZIANTEP, TÜRKİYE`), pillar tag on line 2 (`BC ACADEMICS`) so names never break awkwardly mid-word.
     4. **Action** (`.cal-action`) — arrow link/button supporting 3 CMS behaviors:
        - `Go to a Link / Page` (internal path like `/sankocop31` or external URL with optional new tab)
        - `Open Inquiry Form`
        - `Open Details Popup`
   - When 0 events are published in Sanity, displays the clean `.cal-empty` notice (*"2027 Season Announcing Soon"*).

4. **Cinematic Atmosphere Filmstrip (`#atmosphere`) & Full-Screen Lightbox (`#gallerySheet`):**
   - Full-bleed (`100vw`) event photography strip with **no eyebrow line above**.
   - Each frame shows a bottom-to-top dark scrim (`--on-photo-*`), optional uppercase `.film-location` eyebrow, bottom-left serif `.film-title`, and hover-only `.film-count` cue (`5 Photos ›`).
   - **1–3 items:** static centered layout (`.is-static`, no duplicate clone loop).
   - **4+ items:** infinite horizontal drift (pauses on hover, disabled under `prefers-reduced-motion`).
   - **Hidden** (`display: none`) when 0 filmstrip items are published.
   - Clicking any frame (including looped clones) opens the seamless `100vw × 100dvh` **Photo Gallery Lightbox** with `01 / 05 · LOCATION` counter, `‹` / `›` buttons, keyboard arrows/`Escape`, swipe support, bilingual captions, neighbor preloading, and thumbnail rail.

5. **Collective Pillars (`#pillars`):**
   - Desktop: pinned `250vh` scroll-scrubbed 3-phase `100vw × 100vh` takeover (`I — BC Academics`, `II — BC Events`, `III — BC Expo`):
     - `0.00–0.30`: unobstructed photo reveal + vertical divider hairlines draw in.
     - `0.30–0.70`: dark brand-kit scrim deepens + masthead and staggered typography reveal.
     - `0.70–1.00`: steady hold with subtle hover flex-grow expansion.
   - Mobile (`< 768px`) and `prefers-reduced-motion`: stacked readable panels with sticky pin disabled.
   - Uses **strictly** Brand Kit tones (`#000E29`, `#131C2D`, `#344564`, `#DCE4EE`) — zero hue tints.

6. **Institutional Voices / Testimonials (`#endorsements`):**
   - Full-bleed (`100vw`) horizontal band with `1px` top and bottom gold hairlines — **no boxed card frame**, **no bottom school pills**, and **no auto-play**.
   - Manual navigation via edge-anchored `‹` / `›` arrows (desktop) or inline controls (mobile), keyboard arrows, pointer swipe, and dynamically generated indicator dots (`#eDots`).
   - **Hidden** (`display: none`) when 0 testimonials are published in Sanity.

7. **Partners Marquee (`#partners`):**
   - Full-bleed (`100vw`) strip immediately below Testimonials displaying **monochrome logos only** (zero captions, zero descriptions, zero card boxes).
   - Uploaded CMS logos are automatically rendered monochrome via CSS filters in both Dark and Light Mode.
   - **1–4 logos:** static centered. **5+ logos:** infinite horizontal marquee loop with soft edge fade masks.
   - **Hidden** (`display: none`) when 0 partners are published in Sanity.

8. **Manifesto / Closing Band (`#manifesto`):**
   - Centered stacked logo (`logo-main-gold-bridge.svg` / `logo-main-navy.svg`), eyebrow (`THE STANDARD`), serif statement, short subcopy, and two sharp buttons (`Inquire →` and `Connect`).
   - **Rule:** Keep the area underneath the buttons completely clean (no partner list or extra badges).

9. **Full-Screen Inquiry Overlay (`#inquirySheet`):**
   - Seamless `100vw × 100dvh` frosted glass sheet (`backdrop-filter: blur(40px)`) — **zero nested boxes**, **zero rounded inputs**, **zero branching tabs**, **zero CRM routing labels**.
   - Exactly **4 universal underline-only fields** (`background: transparent; border: none; border-bottom: 1px solid ...; border-radius: 0`):
     1. Full Name `*`
     2. Institution / Organization `*`
     3. Email or Phone `*`
     4. Brief Message
   - Compact KVKK checkbox + sharp architectural `Send Inquiry →` submit button + clean borderless receipt state.

---

## 6. Motion, Accessibility & Responsive Standards

- **Easing curve:** `var(--ease-deco)` = `cubic-bezier(0.22, 1, 0.36, 1)`.
- **GPU-only animations:** Prefer `transform` and `opacity`. Avoid layout-thrashing animations.
- **Reduced motion:** All animations, infinite marquees, theme crossfades, and scroll pins respect `@media (prefers-reduced-motion: reduce)`.
- **Bilingual parity (`EN / TR`):** Every visible string, aria-label, button label, and CMS entry must have matching English and Turkish text.
- **Zero layout shift:** Toggling Dark ↔ Light Mode must cause **`0px` shift** across topbar, hero, headlines, and CTAs.
- **Mobile floor:** Test at **`390×844`** — zero horizontal page overflow, zero topbar overflow, and unobscured Lightbox controls.
- **Security:** Always escape dynamic CMS text (`escHtml()`) and validate links (`safeUrl()` allowing only `/`, `http(s)://`, `mailto:`, `#`).

---

## 7. Sanity CMS & Content Rules (`cms/`)

Project ID: **`ckcfsck3`** · Dataset: **`production`** · Cache key: **`bc-cms-cache-v3`**

Content is split into **4 separate, 100% manual sidebar lists** in Sanity Studio:

1. **Upcoming Calendar (`upcomingEvent`)** — rows in *The Season Ahead* (manual add/remove; no auto-expiry).
2. **Cinematic Filmstrip & Galleries (`filmstripItem`)** — filmstrip cards + 5–10 curated photos per Lightbox album (even cover-only items open the Lightbox).
3. **Institutional Voices (`testimonial`)** — hidden until at least 1 quote is published.
4. **Partners Marquee (`partner`)** — hidden until at least 1 logo is published.
5. **Section Copy (`siteSettings`)** — optional editable eyebrow/headline/subcopy for *The Season Ahead*.

> **Note:** Always click **Publish** in Sanity Studio — drafts stay hidden from the public site. If you edit schemas in `cms/schemas/`, run `cd cms && npx sanity schema validate` and `npx sanity deploy`, and bump `CMS_CACHE_KEY` in `index.html` whenever a field structure changes.

---

## 8. Adding New Subpages (e.g. `/sankocop31`)

1. Create a folder directly inside `upload/`, e.g. `upload/sankocop31/index.html`.
2. Reuse the exact CSS `:root` and `[data-theme="light"]` tokens, fonts, topbar, footer, and logo swap script from `upload/index.html`.
3. Reference shared assets with **`../assets/...`** (one level up from the subpage folder).
4. Link to the subpage from *The Season Ahead* in Sanity using **Where Clicking Goes → Go to a Link / Page → `/sankocop31`**.

---

## 9. Pre-Push QA Checklist

Before pushing edits to `main` (which deploys `upload/`):

- [ ] Both **Dark Mode** and **Light Mode** checked (no white text on light ground or navy text on dark scrims).
- [ ] All 5 brand logo SVGs swap properly and load cleanly (`naturalWidth > 0`).
- [ ] `EN` and `TR` language toggle translates all new text cleanly.
- [ ] Desktop (`1440×900`) and mobile (`390×844`) have **zero** horizontal overflow and **zero** console errors.
- [ ] `upload/index.html` has **zero** `../` references and stays synced with `demo/index.html`.
- [ ] No `#000000`, no off-brand hue tints, no boxed cards/rounded inputs, and no heritage year copy (`EST. 2019`) were introduced.
