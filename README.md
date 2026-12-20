# SiteCamp Studio Website

Static multi-page website for **SiteCamp Studio**, built with semantic HTML, CSS and vanilla JavaScript (ES modules). No framework, no build step, no server code and free-tier tools only.

## Theme: Charcoal and Clay
- Background: `#202020`
- Surface (cards, alternating bands, form): `#30302E`
- Primary text: `#F1EEE7` (14.06:1 on `#202020`, 11.41:1 on `#30302E`)
- Muted text: `#A6A39D` (6.48:1 on `#202020`, 5.26:1 on `#30302E`)
- Accent: `#D16B45` (primary buttons use `#202020` dark text for 4.58:1 AA contrast; lighter `#E08A68` is used for small text links on `#30302E` cards for 5.04:1 AA contrast)
- Display font: `Fraunces` (self-hosted Latin subset `.woff2`)
- Body font: `Inter` (self-hosted Latin subset `.woff2`)

All design tokens live in `css/tokens.css`.

## Pages
- `index.html`: Minimalist graphic-first homepage (Hero with custom wireframe SVG, 5 service icon cards, 5-step horizontal timeline, closing CTA band).
- `services.html`: Detailed breakdown of all 5 services plus timeline guidance ("How long does a custom website take?").
- `process.html`: Vertical 5-step timeline (Discover, Design, Build, Launch, Support).
- `about.html`: Studio approach, 5 commitments (Why choose us) and 4 placeholder team cards.
- `faq.html`: Expandable FAQ with `FAQPage` structured data.
- `contact.html`: Full enquiry form (Web3Forms), direct click-to-call and click-to-email, copy email button and next steps.
- `work.html`: Honest placeholder page (`noindex, nofollow`, not in navigation or `sitemap.xml`).
- `privacy.html`: Plain-English privacy policy with last-updated date.
- `404.html`: Custom 404 page with helpful navigation links.
- `site.webmanifest`: Web app manifest with brand metadata and PNG icons (`icon-192.png`, `icon-512.png`).

Static HTML is the single source of truth for all page content so search engines and users without JavaScript see everything immediately. `data/work.json` is kept ready for future case studies.

## Configuration
Edit `js/config/site-config.js` to set:
- `siteUrl`
- `email`
- `phoneDisplay`, `phoneHref` and `whatsappHref`
- `web3formsKey`
- `ga4MeasurementId`

### 1. Web3Forms Setup (Free Tier)
1. Visit https://web3forms.com and create a free access key for the studio email address.
2. Paste the key into `web3formsKey` in `js/config/site-config.js`.
3. Submit a test enquiry on `contact.html` and confirm delivery in the inbox.

The form includes inline validation, a hidden honeypot field (`botcheck`), UTM capture, loading spinner, inline success/error messages and a toast notification on network failure.

### 2. Google Analytics 4 Setup (Consent-Gated)
1. Create a free GA4 property and copy its Measurement ID (`G-XXXXXXXXXX`).
2. Paste it into `ga4MeasurementId` in `js/config/site-config.js`.
3. GA4 **only loads after the user grants analytics consent** via the cookie banner or preference modal.

Tracked conversion events:
- `form_start`
- `form_submit_success`
- `form_submit_error`
- `cta_click`
- `phone_click`
- `email_click`
- `whatsapp_click`

## Hosting on GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings > Pages** and select your main branch root folder.
3. Update `siteUrl` in `js/config/site-config.js`, canonical/OG URLs, `robots.txt` and `sitemap.xml` if you use a custom domain or project subpath.

## Security Headers Limitation (GitHub Pages)
GitHub Pages does not allow setting custom HTTP response headers. Each HTML page includes a strict Content Security Policy `<meta>` tag allowing only `'self'`, the Web3Forms endpoint (`https://api.web3forms.com`), and Google Analytics 4 domains (`https://www.googletagmanager.com`, `https://www.google-analytics.com`, `https://analytics.google.com`).

Note: `frame-ancestors` (clickjacking protection) **cannot** be enforced via a `<meta>` Content Security Policy tag on GitHub Pages. To enforce `frame-ancestors`, HSTS or other HTTP headers in the future, place the site behind a proxy/CDN such as Cloudflare Pages or Cloudflare free tier.
