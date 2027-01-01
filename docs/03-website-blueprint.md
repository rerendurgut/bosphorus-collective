# 03 — Website & Lead-Capture Blueprint

> **What this file is (in plain English):** This is the architectural blueprint for rebuilding `bosphoruscollective.com` off legacy Classic Wix (`isResponsive: false`) onto a fast, scalable, CRM-connected website. Give this directly to whoever builds the site (Webflow, Framer, or custom Next.js).

---

## 1. Recommended Bilingual Sitemap (`EN` & `TR`)

Separate language trees cleanly (`/en/...` and `/tr/...`) with a single `TR | EN` switcher in the top bar. **No duplicate draft pages, no orphaned Wix URLs, and no mixed-language buttons.**

```text
bosphoruscollective.com/
├── /                         → Flagship Homepage (Hero, Proof, 3 Divisions, Flagships, Testimonials, Routed Inquiry)
├── /services                 → Divisions overview (BC Academics, BC Events, BC Expo — real HTML, SEO-friendly)
│   ├── /services/academics   → MUN, EYP, Erasmus+, School Training Days
│   ├── /services/events      → Summits, Panels, Study Tours, Institutional Gatherings
│   └── /services/expo        → Brand, University & Institutional Exhibitions
├── /events                   → Live & Past Events Hub (CMS-driven — NEVER shows "No events at the moment")
│   ├── /events/bcmun-2026    → Structured Flagship Template (Dates, Venue, Committees, Fees, Study Guides, Apply)
│   └── /events/sanko-cop31   → Structured Co-Branded Partner Event Template (plus clean archive for past editions)
├── /about                    → Story (Since 2019), Boğaziçi/Bahçeşehir heritage, Leadership Team, Safeguarding
├── /partners                 → Case Studies, Partner Schools & Brands, Sponsorship Inquiry
├── /contact                  → Routed Inquiry Form, Istanbul Office District, Official Email, WhatsApp Business
└── Legal (Mandatory)
    ├── /privacy-policy       → Privacy Policy
    ├── /terms                → Terms of Use
    └── /kvkk                 → KVKK Aydınlatma Metni & Cookie Notice (Mandatory in Türkiye)
```

---

## 2. Homepage 6-Section Blueprint

Every section has **one clear job** and fits cleanly inside our Alabaster / Stone / Navy rhythm:

| # | Section | Ground | What's Inside | Why It Builds Trust |
|---|---|---|---|---|
| **1** | **Hero + Hard Proof Bar** | Warm Alabaster `#F8F7F4` | Headline (`Source Serif 4`): *"Institutional academic conferences and high-trust event experiences."* Clear 2-line value prop, 2 buttons (`Partner With Us` / `Explore Events`), high-res real auditorium/conference photo, and hard metric bar below (`Since 2019 · 20,000+ Delegates · 81 Provinces`) | Immediately answers *what you do, who it's for, and why you're credible* in 3 seconds |
| **2** | **Partner Schools & Institutions Strip** | Pure White `#FFFFFF` (hairline top/bottom) | Monochrome/clean logo row of real partner schools & collaborators (SANKO Schools, İhlas Koleji, Özel Denge, CMA Okulları, Özel 3 Mart — *with written approval*) | Instant third-party validation for principals, parents, and sponsors |
| **3** | **Three Core Divisions** | Warm Alabaster `#F8F7F4` | 3 equal HTML cards: `BC Academics`, `BC Events`, `BC Expo` — each with Burnished Brass eyebrow, 2-line outcome, target buyer, and link (`Explore →`) | Replaces broken static PNGs; ranks on Google; routes each buyer cleanly |
| **4** | **Featured Flagships & Case Studies** | Soft Stone `#EFECE6` | 2–3 structured event cards (`BCMUN 2026 — Belek, Antalya`, `SANKO COP31 — Gaziantep`, `Past Archive`) showing real photo, date/location, delegate scale, status pill, and direct link | Proves live execution capacity at 5-star and institutional levels |
| **5** | **Educator & Partner Testimonials** | Warm Alabaster `#F8F7F4` | 3 high-contrast verified educator quote cards (fixed typos, clean portraits, full language match: EN on `/en`, TR on `/tr`) | Social proof from real school coordinators & decision-makers |
| **6** | **Routed Inquiry + Deep Navy Footer** | Deep Bosphorus Navy `#0F1D2E` | Clean call-to-action panel + routed inquiry form, followed by unified logo, real Instagram/LinkedIn URLs, Istanbul district, official email/WhatsApp, KVKK/Privacy links (zero Wix branding!) | Converts warm trust into clean, tracked CRM leads |

---

## 3. Scalable Event CMS Data Model

Stop cloning manual pages (`/copy-of-bosphorusmun-home`, `/events/sanko-cop31-1-1`) whenever a new conference launches. Use **one reusable CMS template** backed by structured fields:

| Collection | Key Fields | Why It Scales |
|---|---|---|
| **Events** | `title`, `slug`, `division (Academics/Events/Expo)`, `status (Open / Waitlist / Completed)`, `startDate`, `endDate`, `city`, `venue`, `participantCount`, `language (EN/TR/Both)`, `partnerLogo`, `heroImage`, `summary`, `registrationMode (Individual / Group / Both)` | Launch a new event page in 10 minutes with zero layout breakage or blank sections |
| **Committees** | `eventRef`, `name`, `level (Beginner/Intermediate/Crisis)`, `language`, `chairTeam`, `studyGuidePdf`, `seatCapacity` | Clean accordion or grid per event — no broken anchor loops |
| **Testimonials** | `quoteTR`, `quoteEN`, `personName`, `role`, `institution`, `portraitImage`, `eventRef`, `featured (bool)` | Keeps homepage & event pages automatically fresh and typo-free |
| **Partners** | `name`, `logoSvg`, `type (School / University / Sponsor)`, `websiteUrl`, `approvedForSite (bool)` | One source of truth for logo strips across web and decks |

---

## 4. CRM-Ready Routed Lead Intake Spec (Kill `forms.gle` & Excel)

Every website form must write straight into your **CRM** (e.g., HubSpot, Pipedrive, or Airtable/Supabase) via native embed or webhook — **never** out to disconnected Google Forms.

### Step 1: Inquiry Type Selector *(Routes to the Right Pipeline)*
1. `School / University Delegation` → **B2B Pipeline** (assigned to Academic BD lead)
2. `Corporate Sponsorship / Brand Partnership` → **B2B Pipeline** (assigned to Partnerships lead)
3. `Host a Custom Institutional Event` → **B2B Pipeline** (assigned to Events Director)
4. `Individual Delegate / Parent Question` → **Delegate Ops Queue** (assigned to Delegate Support)

### Step 2: Conditional Fields (Only Show What Matters)
- **All inquiries:** Full Name (`*`), Work/Personal Email (`*`), Phone / WhatsApp (`*` with clean country selector — no mobile truncation!), Message, **KVKK Consent Checkbox (`*`)**
- **Schools / Institutions:** School or Organization Name (`*`), Role (Principal / MUN Advisor / Coordinator), Target Event (`BCMUN 2026 / Other`), Estimated Delegation Size (`10–20 / 20–50 / 50+`)
- **Sponsors / Brands:** Company Name (`*`), Budget / Partnership Tier (Title / Gold / Booth / In-Kind), Target Audience or Event
- **Individual Delegates:** School Name, Grade Level, Target Event, Prior Experience

### Step 3: Automatic Hand-Off & WhatsApp Integration
- Auto-tags `source = website`, `utm_source`, `inquiry_type`, and `language (TR/EN)` on the CRM contact & deal record.
- Triggers an **instant branded confirmation email** (with brochure/deck link if B2B) so leads never wait in silence.
- Connects to a shared **WhatsApp Business** inbox rather than personal employee phones so full conversation history stays inside the company.

---

## 5. Institutional Trust & KVKK Compliance Checklist

Before relaunching publicly, tick off every item below:

- [ ] **Real Social Links:** Replace `instagram.com/wix` and Wix Israel LinkedIn with official Bosphorus Collective handles.
- [ ] **Remove Wix Branding:** Zero `"Powered and secured by Wix"` footer or referral tags.
- [ ] **Leadership & Governance:** Add named founders / executive directors with real portraits, roles, and university credentials.
- [ ] **Official Contact Details:** Legal entity name (Ltd. Şti. / A.Ş.), Istanbul office district (street/district), official domain email (`info@bosphoruscollective.com`), and official phone / WhatsApp Business number.
- [ ] **Mandatory Legal Pages (Live 200 OK, Not 404):**
  - KVKK Aydınlatma Metni (data controller identity, purpose, retention, rights under Law No. 6698)
  - Explicit Consent Checkbox (where required for student/minor/marketing communication)
  - Privacy Policy & Terms of Use
  - Cookie Notice (if analytics/pixels are installed)
- [ ] **Safeguarding Statement for Schools & Parents:** Short, clear policy explaining residential hotel supervision, advisor ratios, and emergency protocol for high school delegations.
- [ ] **Sitemap & SEO Hygiene:** 301-redirect or delete all duplicate draft pages (`/copy-of-bosphorusmun-home`, `/sankocop31`, `/events/sanko-cop31-1-1`), enforce exactly one `<h1>` per page, and add unique `<meta description>` + Open Graph preview images.

---

## 6. Recommended Build Stack Options (When Ready)

| Stack Option | Best If... | Trade-off |
|---|---|---|
| **Webflow or Framer** *(Recommended for speed)* | Your BD/marketing team wants to edit events, testimonials, and copy visually without waiting for engineers | Small monthly CMS fee; clean TR/EN + CRM webhooks |
| **Next.js + Headless CMS / Supabase** | You plan custom delegate portals, built-in invoicing/payments, and deep CRM automation inside one platform | Requires a developer upfront; highest long-term ceiling |

> **Remember:** Both stacks can import [`../tokens/tokens.css`](../tokens/tokens.css) and [`../tokens/tokens.json`](../tokens/tokens.json) directly without re-picking a single color or font.
