# Ray Corado / One Nine Homes: fix list changes (Dec 2026)

Every item from "Ray Corado website fix list for web developer" (Dec 11, 2026).
Brand, contact and licensing facts now live in one file: `lib/site.ts`.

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
<<<<<<< HEAD
- New /terms-of-use page. **It is a draft: Chavi / West Capital Lending to supply or approve the final text.** It is linked in the footer and beside the SMS checkbox.
- The SMS consent now says "One Nine Homes" on both the form and the Privacy Policy. The policy now refers to the "Send my message" button.
=======
- /terms-of-use page, linked in the footer and beside the SMS checkbox. **It contains no developer-written legal text.** It shows only the SMS consent statement and the licensing lines already on the site. Paste the approved Terms text into `lib/terms.ts` (`TERMS_OF_USE_SECTIONS`) and it appears on the page.
- SMS consent: one statement, `SMS_CONSENT_TEXT` in `lib/site.ts`, appears word for word on the Contact checkbox, in the Privacy Policy and on the Terms page. **This narrows the old Privacy Policy wording.** That wording also covered phone calls and marketing, which the checkbox never asked for. If compliance wants calls or marketing included, change `SMS_CONSENT_TEXT` and all three places update. The policy now refers to the "Send my message" button.
>>>>>>> d30ae55 (fix 2nd)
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

<<<<<<< HEAD
## Still with Chavi
1. Final Terms of Use text.
=======
## Second audit (Dec 15)
- 77 automated checks run against the production build: all pass. They cover every route, links, metadata, robots, sitemap, favicon, the form, the calculator, the award and mobile at 375 and 768 px.
- Fixed in this pass:
  - SMS wording made identical on all three pages.
  - Developer-drafted Terms of Use and Disclosures text removed.
  - Contact page: the second "Connect with us" is now "Follow us".
  - Privacy contact links enlarged to the 32 px minimum.
- External links: the Zillow URL (zillow.com/profile/raycorado) opens Zillow's generic lender directory, not Ray's profile. Chavi needs to send the correct profile URL. Facebook, Instagram, LinkedIn and NMLS Consumer Access block automated checks, so click them by hand.

## Still with Chavi
1. Final Terms of Use text, for `lib/terms.ts`.
>>>>>>> d30ae55 (fix 2nd)
2. Which Texas notice version applies (company or banker).
3. The award footnote wording.
4. Written permission for each testimonial.
5. Whether info@raycorado.com is monitored. It is still shown.
6. Rename the Facebook page / URL to One Nine Homes, then update `social.facebook` in `lib/site.ts`.
7. Confirm "Background in financial analysis & accounting". It was kept.
8. Resend keys, so test submissions reach Chavi.
<<<<<<< HEAD
=======
9. Approve the SMS consent text, and decide whether calls or marketing should be included.
10. Approve the developer-written disclosure lines the fix list asked for without giving wording: the rate disclaimer and the testimonial disclosure.
11. Correct Zillow profile URL.
>>>>>>> d30ae55 (fix 2nd)
