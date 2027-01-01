# Bosphorus Collective

Flagship website, Sanity headless CMS Studio, and brand design system for **Bosphorus Collective**.

## Repository Structure

| Folder | Purpose |
| --- | --- |
| [`upload/`](upload/) | **Live website bundle (deploy root)** — self-contained static site (`index.html`, `assets/`, `media/`). Ready for Cloudflare Pages / Workers auto-deploy. |
| [`WEBSITE-DESIGN-RULES.md`](WEBSITE-DESIGN-RULES.md) | **Website design & rules playbook** — colors (Dark & Light Mode), typography, logos, section specs, motion, Sanity mapping, and pre-push QA checklist. |
| [`cms/`](cms/) | **Sanity v3 Studio** — visual content dashboard for project `ckcfsck3` (`upcomingEvent`, `filmstripItem`, `testimonial`, `partner`, `siteSettings`). |
| [`demo/`](demo/) | Working preview copy of the landing page referencing `../assets/`. |
| [`assets/`](assets/) | Shared brand logo marks (dark, white, gold, and navy SVGs + favicon). |
| [`Bosphorus Collective Brand Kit/`](Bosphorus%20Collective%20Brand%20Kit/) | Official brand kit reference, color tokens, and master logo files. |
| [`docs/`](docs/), [`brand-book/`](brand-book/), [`tokens/`](tokens/), [`preview/`](preview/) | Design system rules, PDF brand book, and token references. |

> **Important:** When editing the live site, make sure your changes are in **`upload/`** (and keep `demo/index.html` in sync if you edit both, using `../assets/` in `demo/` and `assets/` in `upload/`).

## Collaborating Together

### 1. Invite Your Teammate
- **GitHub:** Open this repository → **Settings → Collaborators → Add people** and invite your teammate's GitHub username.
- **Sanity Content Dashboard:** Go to [sanity.io/manage](https://www.sanity.io/manage) → project **`ckcfsck3`** → **Members → Invite** so they can add events, galleries, testimonials, and partner logos without touching code.

### 2. Local Setup
```bash
git clone https://github.com/rerendurgut/bosphorus-collective.git
cd bosphorus-collective
```
- **Preview the website:** Open `upload/index.html` via any local server (e.g. `python3 -m http.server 8000 --directory upload`).
- **Run or deploy Sanity Studio:**
  ```bash
  cd cms
  npm install
  npx sanity dev      # local preview
  npx sanity deploy   # publish schema changes to your Sanity Studio URL
  ```

### 3. Auto-Deploy `upload/` on Cloudflare (No More Drag-and-Drop)
In [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages**:
1. Connect this GitHub repository (`rerendurgut/bosphorus-collective`).
2. Set:
   - **Production branch:** `main`
   - **Build command:** *(leave empty)*
   - **Build output directory / Assets directory:** `upload`
3. Every push to `main` automatically deploys your updated `upload/` folder live.

## Daily Workflow
```bash
git pull origin main          # always get your teammate's latest changes first
# ... edit files in upload/ (or cms/) ...
git add .
git commit -m "Describe your update"
git push origin main
```
