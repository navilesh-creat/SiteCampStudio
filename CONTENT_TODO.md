# Content and Configuration TODO

Replace every placeholder item listed below before launching SiteCamp Studio publicly.

## 1. Launch Blockers: Contact Details & Domain
- [ ] **LAUNCH BLOCKER:** Replace placeholder phone number `+91 00000 00000` / `tel:+910000000000` across `js/config/site-config.js` and all HTML pages.
- [ ] **LAUNCH BLOCKER:** Remove the `(placeholder)` label beside the phone number on `contact.html`.
- [ ] **LAUNCH BLOCKER:** Add `"telephone"` back into the `Organization` schema in `index.html` once the real phone number is live.
- [ ] Confirm final domain URL and update `siteUrl` in `js/config/site-config.js`, canonical tags, Open Graph URLs, `robots.txt` and `sitemap.xml`.
- [ ] Replace placeholder email `hello@sitecampstudio.xyz` if the studio uses a different address (in `js/config/site-config.js` and HTML pages).

## 2. Form & Analytics Keys
- [ ] Add Web3Forms free access key in `js/config/site-config.js` (`web3formsKey`).
- [ ] Add Google Analytics 4 Measurement ID in `js/config/site-config.js` (`ga4MeasurementId`).
- [ ] Test enquiry form delivery and consent-gated GA4 events after adding keys.

## 3. Team Section (`about.html`)
Currently renders 4 clean neutral placeholder cards. Never invent names, bios or credentials.
- [ ] Team Member 1: real name, role, short bio, square WebP photo (with descriptive alt text), optional LinkedIn URL.
- [ ] Team Member 2: real name, role, short bio, square WebP photo (with descriptive alt text), optional LinkedIn URL.
- [ ] Team Member 3: real name, role, short bio, square WebP photo (with descriptive alt text), optional LinkedIn URL.
- [ ] Team Member 4: real name, role, short bio, square WebP photo (with descriptive alt text), optional LinkedIn URL.
- [ ] Once real team details are added, replace the `Photo coming soon` text, remove the `data-placeholder="true"` attributes and placeholder HTML comments, and add `Person` schema objects in `about.html`.

## 4. Social Profiles & Brand Assets
- [ ] Add `sameAs` profile URLs to the `Organization` schema in `index.html` once official social accounts exist.
- [x] Generated 1200x630 PNG social share image (`assets/images/og-image.png`) and linked from `og:image` and `twitter:image` tags.

## 5. Future Work / Case Studies
- [ ] When real client projects are completed and approved, add them to `work.html` and `data/work.json`, remove `noindex` from `work.html`, add `work.html` to `sitemap.xml`, and add Work to the main navigation.
