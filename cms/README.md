# Bosphorus Collective — Visual Content Dashboard (Sanity Free Tier)

Your Sanity sidebar is split into **4 completely separate, manual lists** so you always know exactly where each entry appears on the site:

1. **Upcoming Calendar (The Season Ahead)** — controls only the rows in *The Season Ahead* and where each button/link goes.
2. **Cinematic Filmstrip & Galleries** — controls only the photo cards in the filmstrip and the 5–10 photo lightbox that opens on click.
3. **Institutional Voices (Testimonials)** — stays **hidden** on the website until you publish at least 1 quote.
4. **Partners Marquee** — stays **hidden** on the website until you publish at least 1 logo.

Plus **Section Copy (The Season Ahead)** if you want to tweak the eyebrow, headline, or subcopy.

---

## Deploying Schema Updates

Whenever schemas in `cms/schemas/` change, redeploy your Studio from Terminal:
```bash
cd /Users/receperendurgut/Desktop/Projects/Bosphorus/cms
npx sanity deploy
```

## Day-to-Day Workflow (100% Manual, Zero Surprise Behavior)

- **Add an item to *The Season Ahead*:**
  Open **Upcoming Calendar (The Season Ahead)** → **Create** → fill Title (`EN`/`TR`), Date Label (e.g. `DEC 3–6, 2027` or `2027 · TBA`), Pillar, Button Text, and **Where Clicking Goes** (`Go to a Link / Page`, `Open Inquiry Form`, or `Open Details Popup`) → click **Publish**.
  *(To remove an event after it passes, simply unpublish or delete it from this list.)*
- **Add a photo album to the Filmstrip:**
  Open **Cinematic Filmstrip & Galleries** → **Create** → fill Title (`EN`/`TR`), upload a **Cover Photo**, drag 5–10 photos into **Gallery Photos** → click **Publish**.
- **Add a Testimonial:**
  Open **Institutional Voices (Testimonials)** → **Create** → click **Publish**. The section appears automatically once at least 1 quote is published.
- **Add a Partner Logo:**
  Open **Partners Marquee** → **Create** → upload an SVG or transparent PNG → click **Publish**. The bar appears automatically once at least 1 logo is published.
