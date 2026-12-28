# Ray Corado / One Nine Homes: fix list changes (Dec 2026)

> Latest passes: see "Fourth audit" and "Third audit (Dec 27)" below. Where it differs from an earlier step, it wins.

Every item from "Ray Corado website fix list for web developer" (Dec 11, 2026).
Brand, contact and licensing facts now live in one file: `lib/site.ts`.

## English / Spanish (Dec 28)
- **URLs:** English pages keep their addresses. Spanish pages are the same address under `/es` (`/es/about`). `/en/...` redirects to the English address. Page files moved to `app/[lang]`; `next.config.mjs` maps the English URLs onto them.
- **Text:** `lib/i18n/en.ts` and `lib/i18n/es.ts` hold the same keys; the build fails if a Spanish entry is missing. Loan programs: `app/data/loanPrograms.ts` and `loanPrograms.es.ts`. Brand facts stay in `lib/site.ts`.
- **Changing wording:** change the English and the Spanish entry together, above all `SMS_CONSENT_TEXT` and `RATE_DISCLAIMER`.
- **New loan program:** add its slug to both loan program files.
- **Terms of Use:** when the approved text arrives, fill both `TERMS_OF_USE_SECTIONS` and `TERMS_OF_USE_SECTIONS_ES`. Until the Spanish one is filled, the Spanish page shows the English text.
- **Remembering the choice:** the switcher sets one first-party cookie, `site_lang`. A visitor who chose Spanish is sent to `/es` when opening an English address. Visitors without the cookie, and search engines, are never redirected.
- **Switching** keeps scroll position, calculator values and typed form fields. SMS consent is not carried over: it has to be given for the wording shown.
- **Leads:** the "Exploring" value still arrives in English; the email setup is unchanged.
- **SEO:** each page has its own title, description, canonical and hreflang (en, es, x-default) in both languages; the sitemap lists 40 URLs.
- **For compliance to approve:** all Spanish legal text, especially the SMS consent, the Texas notice (our translation, not an SML text), the award lines and the two translated testimonials (marked as translated).

## Step 1: Placeholders and contact info
- Removed "(confirm hours with compliance before publish)". The hours are unchanged.
- Changed the address everywhere to 5201 Tennyson Pkwy, Ste 160, Plano, TX 75024.
- Privacy Policy: removed the duplicate "Mobile" line.
- Searched the codebase for confirm / TODO / lorem / placeholder: nothing visible remains. The only "placeholder" hits are form-field hint text.

## Step 2: Titles, descriptions, footer copy
- Titles: Home is "One Nine Homes" and Contact is "Contact One Nine Homes". Every other page uses "Page | One Nine Homes", for example "FHA Loans | One Nine Homes".
- Meta descriptions use the wording from the fix list. Footer: new tagline, and the columns are now "Quick Links" and "Loan Programs".

## Step 3: Links
- FRM and ARM now link to /loan-programs/conventional-loans. The old URLs also redirect there.
- Fixed the Bank Statement double slash. "Get a personalized quote" now goes to /contact. LinkedIn now uses https://www.linkedin.com/in/raycorado/.
- Added a branded 404 page with Home, Loan Programs and Contact buttons.
- Crawled all 20 pages: zero 404s.

## Step 4: Compliance
- /terms-of-use page, linked in the footer and beside the SMS checkbox. **It contains no developer-written legal text.** It shows only the SMS consent statement and the licensing lines already on the site. Paste the approved Terms text into `lib/terms.ts` (`TERMS_OF_USE_SECTIONS`) and it appears on the page.
- SMS consent: one statement, `SMS_CONSENT_TEXT` in `lib/site.ts`, appears word for word on the Contact checkbox, in the Privacy Policy and on the Terms page. **This narrows the old Privacy Policy wording.** That wording also covered phone calls and marketing, which the checkbox never asked for. If compliance wants calls or marketing included, change `SMS_CONSENT_TEXT` and all three places update. The policy now refers to the "Send my message" button.
- Every page footer: Ray Corado NMLS #1848722 with the 11 states, West Capital Lending NMLS #1566096, "Powered by West Capital Lending", the NMLS Consumer Access link, the Equal Housing Opportunity logo and a rate disclaimer.
- "Low Rates", "Lowest Interest" and "Fast Approval Process" are now "Competitive rates", "Clear timelines" and "Organized approval process".

## Step 5: Branding and content
- "One Nine Homes" replaces "Ray Corado Homes" and "RC Homes" everywhere.
- Removed the template /services pages and unused components; those URLs redirect to /loan-programs.
- **Contact form:** `app/api/contact/route.ts` was an empty file, so every submission failed. It now validates the fields and emails each lead through Resend. Set these in Vercel: `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. Until they are set, the form opens the visitor's email app with the message filled in. A thank-you message shows after sending, and the honeypot field stays hidden.
- Mobile checked at 375 px and 768 px: no sideways scrolling.

## Step 6: SEO
- /robots.txt and /sitemap.xml are live; the sitemap lists 20 URLs.
- Every page has a canonical URL plus og:title, og:description, og:image and og:url. The share image is /og-image.jpg.
- **At go-live:** set `NEXT_PUBLIC_SITE_URL=https://raycorado.com` (or the final domain). Canonicals, the sitemap, robots.txt and Open Graph URLs all switch to it, and the *.vercel.app copy automatically gets `X-Robots-Tag: noindex`.

## Step 7: Second audit
- Contact hero: the dead Unsplash image is replaced with /img/home.jpg.
- New favicon and Apple touch icon, made from the RC monogram. The v0 placeholder icons are removed.
- New /disclosures page with the Texas SML consumer complaint and recovery fund notice, linked in the footer. **Chavi / compliance to confirm which version applies**: Mortgage Company (7 TAC §56.200(c)) or Mortgage Banker (7 TAC §57.200(c)).
- Testimonials are now matched to the right product. The two refinance quotes show only on the Refinance page; other pages show the general quote. A testimonial disclosure line was added.
- All 13 loan programs are in the header menu, the mobile menu and the footer.
- Removed the "Hablamos Español" badge, replaced by "Licensed in 11 States".
- About page:
  - Removed the empty "Ray Corado" pill.
  - There is now one H1; "Your Loan Dream Team" is an H2.
  - The generic values block is replaced by real proof points.
- Softened "we make our closing deadlines" to "we work to keep your closing on schedule".
- Removed the duplicate "Connect with us" heading and replaced the Zillow "Z" with a proper icon.
- Calculator:
  - The rate is limited to 1–15% and labeled "Sample rate, not an offer".
  - The note now says the VA funding fee isn't included, and the disclaimer adds the "may change" language.
- Visual polish:
  - Removed the body padding (the grey frame).
  - The header no longer overlaps the content.
  - The footer is navy with light text, meeting WCAG AA contrast.
  - The mobile menu uses the same logo and has Apply Now and Call buttons.
  - The logo alt text now reads "One Nine Homes, Ray Corado, Mortgage Advisor", and the hero image has alt text.
  - Tap targets are at least 32 px (44 px on the carousel dots and arrows).
  - Footer headings are H2.

## Step 8: D Magazine award
- The badge (211×345, converted to RGB) is saved as /img/d-best-mortgage-2026.png, with a .jpg copy. It was taken from the copy embedded in the fix list PDF; the D Magazine link was not reachable from here. Please compare it with the official file.
- Top: a slim navy bar on every page with "Named a D Magazine Best Mortgage Professional 2026". On mobile a shorter one-line version shows.
- Bottom: the footer shows the badge at 96 px with the award sentence and the footnote. **Chavi to confirm the footnote wording with compliance.**
- About bio: added "Named a D Magazine Best Mortgage Professional in 2026."
- The badge is unlinked until D Magazine's usage terms are confirmed.

## Second audit (Dec 15)
- 77 automated checks run against the production build: all pass. They cover every route, links, metadata, robots, sitemap, favicon, the form, the calculator, the award and mobile at 375 and 768 px.
- Fixed in this pass:
  - SMS wording made identical on all three pages.
  - Developer-drafted Terms of Use and Disclosures text removed.
  - Contact page: the second "Connect with us" is now "Follow us".
  - Privacy contact links enlarged to the 32 px minimum.
- External links: Facebook, Instagram, LinkedIn and NMLS Consumer Access block automated checks, so click them by hand.

## Third audit (Dec 27)
- **Resolved the Git merge conflicts committed in `60d43d4`** (6 files). That commit could not build, so the live site was still the previous one. The "fix 2nd" side was kept.
- `next.config.mjs` no longer ignores TypeScript errors; a broken commit now fails the build.
- Contact form: shared validation in `lib/contact.ts` for the browser and the server (blank fields, email, phone). When email delivery isn't configured the visitor is told to press send in their email app, instead of "Message sent". The confirmation scrolls into view.
- Testimonials: both refinance quotes now show on the Refinance page. The general quote is labeled as not specific to the loan program.
- Calculator: rates outside 1-15% are refused with a message instead of silently changed. VA mode shows an estimated funding fee (va.gov rates, checked December 2026); it is not added to the payment. Slider touch area is 32 px.
- Home: replaced `ani.png`, which has "Low rates / Fast approval" drawn into it. Slider and section images have descriptive alt text.
- Loan Programs dropdown now opens on touch screens 1024 px and wider. Closed menus can't be reached by keyboard. Escape closes them.
- 404 page no longer declares Home as its canonical URL. Legal-page links have 32 px tap areas.
- Zillow: the link works and opens Ray's profile; now points straight to the final address.

## Fourth audit (Dec 27)
- Honeypot: now `display:none` inline, inert, unlabeled and ignored by password managers. It was already off-screen, but text-only readers and audit tools still listed "Company website". Browser and server checks unchanged.
- Testimonials: the Ruben S. Salomon Lopez quote is off all 12 program pages because his loan type isn't verified. It stays on file in `app/data/loanPrograms.ts`. Refinance keeps its two refinance quotes and the disclosure.
- Equal Housing Opportunity: the hand-drawn icon is replaced by HUD's own logo, `public/img/equal-housing-opportunity.png`, from hud.gov/contactus/hudgraphics.

## Still with Chavi
1. Final Terms of Use text, for `lib/terms.ts`.
2. Texas notice: West Capital Lending's licensing page lists a Texas SML "Mortgage Company License", which points to the company version (7 TAC 56.200(c)). Compliance to confirm, and to compare the wording with SML's current form (updated December 6, 2024).
3. The award footnote wording.
4. Written permission for each testimonial.
5. Whether info@raycorado.com is monitored. It is still shown.
6. Rename the Facebook page / URL to One Nine Homes, then update `social.facebook` in `lib/site.ts`.
7. Confirm "Background in financial analysis & accounting". It was kept.
8. Resend keys, so test submissions reach Chavi.
9. Approve the SMS consent text, and decide whether calls or marketing should be included.
10. Approve the developer-written disclosure lines the fix list asked for without giving wording: the rate disclaimer and the testimonial disclosure.
11. Licensed states: this site says 11; the description on Ray's West Capital Lending page says 7. Check NMLS Consumer Access.
12. The "Schedule" button on Contact opens the loan application. Supply a booking link if there is one.
