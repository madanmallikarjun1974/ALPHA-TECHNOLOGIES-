# ALPHA TECHNOLOGIES — The Complete Water Solution

Customer website + owner console for ALPHA TECHNOLOGIES, #354, 6th Cross, 13th Main, HMT Layout, Mathikere, Bengaluru – 560054.

| Link | What it is |
|---|---|
| `/` (`index.html`) | Customer website — rotating real-product hero, brand showrooms, water advisor, plants, spare parts, TDS guide, FAQ, customer reviews, enquiry pop-up, live IST open/closed status |
| `/owner/` | Owner console — dashboard, add / edit / remove products with photos, enquiries, customer reviews (delete any), Excel reports |

## Run locally
Any static server, e.g. `python -m http.server` in this folder → open http://localhost:8000 and http://localhost:8000/owner/

## Deploy on Netlify
Netlify → Add new site → Import from GitHub → pick this repo. Build command: *(leave empty)*, Publish directory: `.` (already set in `netlify.toml`).
- Customer site: `https://<your-site>.netlify.app/`
- Owner console: `https://<your-site>.netlify.app/owner/`

## Configure
- Phone numbers, WhatsApp number, address, hours: `assets/js/config.js`
- Seed catalogue (from the brochures): `assets/js/data.js`
- Live shared database (recommended before going public): see `backend/README.md`

Owner password (first login): `alpha@2026` — change it in Owner → Settings.
Prices are never displayed on the customer site.
Brand names and brochure product photographs belong to their respective manufacturers.
