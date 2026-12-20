# Content and Configuration TODO

Replace every placeholder item listed below before launching SiteCamp Studio publicly.

## 0. Launch Day
- [ ] **LAUNCH DAY: revert noindex and robots.txt**
  - Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`, `services.html`, `process.html`, `about.html`, `faq.html`, `contact.html`, and `privacy.html` (leave `noindex, nofollow` on `work.html` until case studies are ready, and restore `noindex` on `404.html`).
  - Restore `robots.txt` to:
    ```txt
    User-agent: *
    Allow: /
    Disallow: /work.html

    Sitemap: https://sitecampstudio.xyz/sitemap.xml
    ```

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
- [x] Team Member 1: Navilesh Bhatti — Founder · Lead Developer / Sr. Developer (`assets/images/team/navilesh-bhatti.webp`).
- [x] Team Member 2: Livsharandeep Singh — Co-Founder · Finance & Operations Manager (`assets/images/team/livsharandeep-singh.webp`).
- [x] Team Member 3: Abhishek Sahani — Co-Founder · Business Development Executive (`assets/images/team/abhishek-sahani.webp`).
- [x] Team Member 4: Gourav Singh — Team Assistant (`assets/images/team/gourav-singh.webp`).
- [x] Replaced placeholders, removed `data-placeholder="true"` attributes and placeholder comments, and added `Person` schema objects in `about.html`.
- [ ] Optional: add LinkedIn URLs and custom bios if desired.

## 4. Social Profiles & Brand Assets
- [ ] Add `sameAs` profile URLs to the `Organization` schema in `index.html` once official social accounts exist.
- [x] Generated 1200x630 PNG social share image (`assets/images/og-image.png`) and linked from `og:image` and `twitter:image` tags.

## 5. Future Work / Case Studies
- [ ] When real client projects are completed and approved, add them to `work.html` and `data/work.json`, remove `noindex` from `work.html`, add `work.html` to `sitemap.xml`, and add Work to the main navigation.
