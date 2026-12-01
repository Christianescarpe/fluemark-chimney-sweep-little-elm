# Fluemark Chimney Sweep Little Elm — Next.js Website & Headless WordPress CMS

Complete production-ready **Next.js App Router** website built for **Fluemark Chimney Sweep Little Elm** (Little Elm & Denton County, Texas), paired with a companion **Headless WordPress CMS Bridge Plugin** so every page, service, heading, paragraph, image, ALT tag, FAQ, phone number, CTA button, and SEO/Schema field can be edited through WordPress Admin.

---

## 1. Official Brand Color System

| Swatch Role | Hex Code | Usage |
|---|---|---|
| Primary Charcoal | `#1B2023` | Headings, body copy, hero background, footer |
| Fluemark Blue | `#799FBB` | Primary CTA buttons, brand icons, highlights |
| Secondary Steel Blue | `#628299` | Hover states, secondary accents, eyebrow labels |
| Smoke Gray | `#E1E0DE` | Card borders, dividers, subtle alternating sections |
| Pure White | `#FFFFFF` | Sticky header, primary cards, crisp button text |

---

## 2. Website Architecture (30 Complete Pages + SEO Routes)

### Main Pages (8)
- `/` — Homepage (10 conversion & educational sections)
- `/about-us` — About Us
- `/our-services` — Our Services Hub
- `/service-areas` — Service Areas Hub (Little Elm & Denton/Collin Counties)
- `/frequently-asked-questions` — Categorized FAQ Knowledge Base
- `/contact-us` — Direct Phone Estimate & Interactive Google Map
- `/privacy-policy` — Privacy Policy
- `/terms-and-conditions` — Terms and Conditions

### Dedicated Individual Service Pages (12)
1. `/chimney-sweep-little-elm-tx`
2. `/chimney-cleaning-little-elm-tx`
3. `/chimney-inspection-little-elm-tx`
4. `/chimney-repair-little-elm-tx`
5. `/fireplace-cleaning-little-elm-tx`
6. `/chimney-cap-installation-little-elm-tx`
7. `/chimney-crown-repair-little-elm-tx`
8. `/chimney-leak-repair-little-elm-tx`
9. `/chimney-flashing-repair-little-elm-tx`
10. `/chimney-maintenance-little-elm-tx`
11. `/wood-stove-cleaning-little-elm-tx`
12. `/creosote-removal-little-elm-tx`

### Dedicated Surrounding Location Pages (10)
1. `/chimney-sweep-frisco-tx` — Frisco, TX
2. `/chimney-sweep-the-colony-tx` — The Colony, TX
3. `/chimney-sweep-prosper-tx` — Prosper, TX
4. `/chimney-sweep-aubrey-tx` — Aubrey, TX
5. `/chimney-sweep-oak-point-tx` — Oak Point, TX
6. `/chimney-sweep-cross-roads-tx` — Cross Roads, TX
7. `/chimney-sweep-lakewood-village-tx` — Lakewood Village, TX
8. `/chimney-sweep-savannah-tx` — Savannah, TX
9. `/chimney-sweep-denton-tx` — Denton, TX
10. `/chimney-sweep-corinth-tx` — Corinth, TX

### Technical Routes & Endpoints
- `/sitemap.xml` — Dynamic XML sitemap listing all 20 canonical URLs
- `/robots.txt` — Search crawler rules pointing to `/sitemap.xml`
- `/api/revalidate` — On-demand ISR webhook for instant WordPress CMS updates

---

## 3. Verified Business NAP & Google Maps Configuration

- **Business Name:** Fluemark Chimney Sweep Little Elm
- **Phone:** `(469) 916-8671` (`tel:+14699168671` / `+14699168671`)
- **Google Maps Listing:** `https://maps.app.goo.gl/UJGyDe8ix8swLjnS7` (`cid=12033056829483633778`)
- **Official Logo:** `public/images/fluemark-logo.webp` & `public/images/fluemark-logo.png` (with site icon at `src/app/icon.png`)
- **Conversion Model:** Pure Click-to-Call & Google Maps (zero web forms)

```bash
# Install dependencies
npm install

# Run local development server (http://localhost:3000)
npm run dev

# Build optimized production bundle
npm run build

# Start production server
npm run start
```

---

## 4. Configuring Business Contact Details & Official Logo

1. Copy `.env.example` to `.env.local` and set verified business details:
   - `NEXT_PUBLIC_SITE_URL` — Live HTTPS domain
   - `NEXT_PUBLIC_BUSINESS_PHONE` — Display phone (e.g., `(972) 555-0100`)
   - `NEXT_PUBLIC_BUSINESS_PHONE_HREF` — Click-to-call URI (e.g., `tel:+19725550100`)
   - `NEXT_PUBLIC_BUSINESS_EMAIL` — Verified business email
   - `LEAD_WEBHOOK_URL` — Optional CRM / Formspree / Zapier / Slack lead webhook
2. **Official Logo Drop-In:** Place your official light-background and dark-background logo files in `public/images/` and either overwrite `fluemark-logo.svg` / `fluemark-logo-footer.svg` or point `NEXT_PUBLIC_LOGO_LIGHT_PATH` and `NEXT_PUBLIC_LOGO_DARK_PATH` to your uploaded PNG/SVG files.

---

## 5. Connecting WordPress Admin (Headless CMS Integration)

1. Zip the folder `wordpress-integration/fluemark-headless-cms` (or use the pre-packaged `wordpress-integration/fluemark-headless-cms.zip`).
2. In your WordPress Admin Dashboard, navigate to **Plugins → Add New → Upload Plugin**, upload the `.zip`, and click **Activate**.
3. Open **Fluemark CMS** in the left WordPress Admin sidebar:
   - Click **Import Default Fluemark Pages & Services** to populate all 20 pages and 12 services into WordPress Admin.
   - Enter your verified phone number, email, business hours, CTA labels, and Next.js `/api/revalidate` URL + secret.
4. In your Next.js `.env.local` (or Vercel Environment Variables), set:
   ```env
   WORDPRESS_API_URL=https://cms.yourdomain.com
   WORDPRESS_REVALIDATE_SECRET=your-secret-token
   ```
5. Any edit made in WordPress Admin (**Pages**, **Chimney Services**, **Appearance → Menus**, or **Fluemark CMS Settings**) automatically triggers Next.js ISR revalidation.

---

## 6. Google Search Console Sitemap Submission Guide

Once your production domain is live over HTTPS:

1. Sign in to [Google Search Console](https://search.google.com/search-console).
2. Click **Add Property** and add your verified domain (Domain property via DNS TXT record is recommended so all `https://` and `www` variants are unified).
3. In the left navigation menu, open **Indexing → Sitemaps**.
4. Under **Add a new sitemap**, enter:
   ```text
   sitemap.xml
   ```
5. Click **Submit**.
6. Use the **URL Inspection** bar at the top of Search Console to inspect key URLs (`/`, `/our-services`, `/chimney-sweep-little-elm-tx`, `/contact-us`) and click **Request Indexing** after verifying live rendering.
