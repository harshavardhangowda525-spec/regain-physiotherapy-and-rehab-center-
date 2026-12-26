# Final development report — Regain Physiotherapy & Rehab

Branch: `claude/inspiring-johnson-af5bg5` · Report date: 16 Dec 2026 (revised: appointment requests go to WhatsApp; homepage v3 design built from the approved concept; **client feedback round of 21 Dec 2026 applied — see §0**)

**Status legend**
- ✅ Completed and verified (tested in this build)
- 🟡 Implemented but awaiting verification (needs a real deployment, account or device)
- 📋 Pending client information
- ⛔ Failed or blocked

---

## 0. Client feedback round — 21 Dec 2026

Source: the client's marked-up phone screenshots, photos and WhatsApp messages, stored in
`design/client-feedback-2026-12-21/` (the build brief is `PROMPT.md` there).

**New verified facts (client-supplied, kept in `lib/site.ts`):** Dr. Anandharaj is a senior
physiotherapist with 9 years of experience in hospitals across India (Coimbatore and Palani,
Tamil Nadu; Dehradun and Mussoorie, Uttarakhand), and has run Regain for the last 2 years.
The clinic offers a free physiotherapy consultation (conditions not yet confirmed).

| # | Change | Status |
|---|---|---|
| 1 | Runner logo replaces the old mark: transparent PNG with a white plate (`public/brand/`), used in header, footer, favicon (`app/icon.png`), Apple icon, OG image and the schema `logo` | ✅ |
| 2 | Six services replaced by the client's nine, in the client's order, with new slugs; the six old URLs 308-redirect (`LEGACY_SLUGS` in `lib/services.ts`, applied in `next.config.ts`); old `?service=` links still preselect | ✅ |
| 2 | Client photos on eight service cards, modals and detail pages (`next/image`, teal wash, alt text). Home Care uses a house illustration until a photo arrives. The sports photo was cropped to remove another clinic's Dutch text, and the Nike logo on the shirt was retouched out | ✅ |
| 2 | Bento grid reworked for nine cards + CTA (4 / 2 / 1 columns, no gaps); services added to the clinic schema (`availableService`) | ✅ |
| 3 | Client's biography replaces the doctor intro on the homepage, `/dr-anandharaj` and `/about`; "9 years’ experience" credential; hero fact “Senior physiotherapist · 9 yrs experience” (📋 confirm, question D); Person schema `jobTitle` | ✅ |
| 4 | **Booking card overflow fixed.** On `/appointment` the card was ~640px wide on every phone (and too wide at 1024–1280px). Cause: the single-column grid used `1fr` (= `minmax(auto, 1fr)`), so the card grew to its content's min-width; `html { overflow-x: clip }` hid the overflow, which is why the earlier "no horizontal scroll" test passed. Fixed with `minmax(0, …)` columns and `min-width: 0` on grid children; reproduced on the old build and confirmed fixed. The e2e suite now measures real element edges | ✅ |
| 4 | "Not sure / general" is the last booking chip and still the default | ✅ |
| 4 | On phones, `/appointment` now shows the booking card before the "Prefer to talk?" panel | ✅ |
| 5 | "Free physiotherapy consultation": hero pill above the H1, booking-card tag, CTA band, `/appointment` intro, OG image. `clinic.offerTerms` adds the conditions once the client gives them | ✅ (terms 📋) |
| 6 | Hero location card shows the full address and is a directions link (`directions_click`, `hero_fact`) | ✅ |
| 7 | "in Parappana Agrahara" removed from the homepage treatments heading | ✅ |
| 8 | Header no longer shows page text through it when scrolling on phones | ✅ |
| — | New FAQ: "Do you offer physiotherapy at home?" | ✅ |
| — | **Photo fit (follow-up):** every service photo now sits in the same 3:2 frame in an even 3 × 3 grid (2 columns on tablets, 1 on phones). Each photo has its own focus point (`focus` in `lib/services.ts`) so faces and the treated area stay in view; the joint-pain chart uses `fit: 'contain'` so none of it is cut off. Same frames in the pop-up and on each service page | ✅ |

**Verification (local production build, 21 Dec 2026):** typecheck ✅, ESLint ✅ 0 warnings,
Vitest ✅ 32/32, `next build` ✅ (all routes static), Playwright e2e ✅ **99/99**. Lighthouse `/`
mobile: Performance 92 / 86 / 88 over three runs (LCP 3.0–3.1 s simulated, TBT 190–360 ms,
CLS 0.001), Accessibility 100, Best practices 100, SEO 69 (only `is-crawlable`, because
previews are `noindex`); desktop Performance 100, Accessibility 100, LCP 0.8 s. Visual check
by screenshots at 360, 390 and 1440 px.

**New copy awaiting client review (📋):** all nine service summaries and detail pages. Five
of them (Sports Injury, Neuro Rehabilitation, Paediatric, Geriatric, Home Care) are newly
written; the rest are adapted from the approved text. No outcome claims, timelines or
"cures"; Home Care states no areas, charges or timings.

**Open questions for the client (📋):** B photo rights (and a Home Care photo); C free
consultation conditions; D "Senior physiotherapist · 9 yrs experience" under the doctor's
name; H final logo file in higher resolution or vector; I opening days; J home-visit areas
and whether to show charges or timings; K review of the service copy.

---

## 1. Executive summary

The approved Regain website has been rebuilt as a production-grade patient-acquisition
platform. It keeps the approved identity: white / teal / deep emerald, the grain and
flowing-line textures, and the typography.

The upgrade adds:
- A booking card in the homepage hero (the client's priority #1): tap a treatment, a day and a time slot, add a name and mobile number, and WhatsApp opens with the request ready to send to the clinic (+91 97896 01588). Nothing is stored by the website, so there is no database to fill up, pay for or crash.
- Homepage v3 (the approved concept): aurora light, dot-grid and flow-line textures, an animated ring around the booking card, a live IST “Open now / Closed now” status, a “three steps” booking explainer, a bento treatment grid, a redesigned physiotherapist section, honest Google-review links, an hours bar with a live “now” marker and a floating mobile action bar.
- Local SEO for Parappana Agrahara: one page per service, structured data, sitemap.
- Consent-gated GA4 conversion tracking.
- A mobile action bar.
- Hand-built motion graphics (CSS/SVG only): headline rise-in with a drawn underline, rotating booking-card ring, drifting aurora, flowing lines, per-service animated illustrations, pin-drop map card and scroll reveals.

All of it was tested locally:
- 69/69 browser end-to-end checks pass.
- 30/30 unit tests pass.
- Lint, typecheck and production build are clean.

**Change of approach (16 Dec 2026, at the agency's request).** The first version saved
enquiries to a PostgreSQL database and had an `/admin` dashboard. On review, the agency
asked for requests to go straight to the clinic's WhatsApp and for nothing to be stored,
so that database storage can never fill up or fail. The database, server API, admin
area, login and related code have been removed. The whole site is now static.

**Important context**
- The repository contained only a README. The approved site exists only as a compiled
  Vite/React upload on Vercel, with no source code. Its HTML/CSS was inspected and its
  design tokens and textures were ported exactly. The new site is built on Next.js,
  exported as fully static pages, for per-page SEO (metadata, structured data, a page per
  service) and fast loading.
- Its illustrative images could not be retrieved from the deployment, and they were
  stock models. They have been replaced by original SVG motion art, not by other stock
  photos and not by any image of a person.
- The approved site showed **“5.0 · 25 Google reviews”**. This could not be verified, so it
  has been removed. Ratings appear only once the clinic supplies exact figures.
- Nothing has been deployed. See §13.

## 2. All implemented changes

| Area | Change | Status |
|---|---|---|
| Hero | H1 “Expert Physiotherapy in Parappana Agrahara, Bangalore”, the approved description, the **booking card** beside it (first thing after the headline on mobile), plus Call / WhatsApp / Directions and physiotherapist, timings and address facts above the fold | ✅ |
| Homepage order | Live top bar → Nav → Hero + booking card → Treatment ribbon → Three-step booking explainer → Treatments bento → Physiotherapist → Clinic photos* → Google reviews → Visit (address, phone, WhatsApp, live hours, map) → FAQ → Closing CTA → Footer (*hidden until real photos exist) | ✅ |
| Motion & textures | Aurora light, dot grid, animated flow lines, headline rise-in with drawn underline, rotating conic ring on the booking card, live status pulse, card spotlight, magnetic buttons, per-service animated SVGs, breathing portrait ring, floating cards, pin-drop map, serif marquee ribbon, scroll reveals, view transitions. All are CSS/SVG (no heavy libraries), switched off for reduced-motion users, and the looping ones start only after page load | ✅ |
| Services | The 6 approved services, each with its own SEO page (conditions, who may benefit, approach, what to expect, FAQs, related services), a quick-view modal (Book / WhatsApp / Learn more) and a crawlable link | ✅ |
| Remaining 2 services | Not invented. Marked as pending | 📋 |
| Physiotherapist | Home section plus a `/dr-anandharaj` page. Only “BPT” is stated. A monogram stands in for the photo | ✅ / 📋 photo |
| Gallery | Lightbox with keyboard, swipe and zoom, by category. It appears automatically once genuine photos are added | ✅ code / 📋 photos |
| Reviews | Links to read and leave Google reviews. No fabricated reviews, rating or review schema | ✅ |
| Booking card → WhatsApp | Treatment chips, 14 day chips, Morning/Afternoon/Evening slots (08:00–21:30, past times disabled), name, mobile, optional note. Validation (Indian mobile numbers; no past dates or times; ≤ 90 days ahead; clinic hours). **Book on WhatsApp** opens `wa.me/919789601588` with a neatly formatted message containing all the details. A follow-up screen offers “Open WhatsApp again” and Call. `?service=` preselect | ✅ |
| Admin dashboard / database | Removed at the agency's request. Requests are managed in the clinic's WhatsApp | — |
| Map | Click-to-load Google map, built from the name and address. No guessed coordinates | ✅ |
| Mobile | Sticky Book / Call / WhatsApp bar (hidden while typing). Tested at 320–1920 px. Touch targets ≥ 44 px | ✅ |
| Extra pages | Treatments index, About, Appointment, Contact, FAQs, First visit checklist, Privacy policy, custom 404 | ✅ |
| Legacy URLs | Old `.html` URLs redirect permanently | ✅ |

## 3. Files modified

The original repository held only `README.md`, so every application file is new:

- `app/`: root layout, `(site)` pages (home, about, appointment, contact,
  dr-anandharaj, faqs, first-visit, privacy, treatments, treatments/[slug]),
  `not-found`, `sitemap`, `robots`, `opengraph-image`, `icon.png` + `apple-icon.png` (runner logo, 21 Dec), `globals.css`
- `components/`: Header, Footer, ActionBar, BookingCard, Live (top bar, hours row, open status),
  ServiceGrid, ServiceArt, Gallery, MapEmbed, Consent, Interactions, Sections, JsonLd, Icons, Logo
- `lib/`: site, services, faqs, gallery, reviews, validation (including the WhatsApp
  message builder), analytics, schema
- `next.config.ts`, `scripts/e2e.mjs`, `tests/`, `docs/`, config files, `README.md` (updated)

## 4. Appointment system status

| Requirement | Status | Evidence |
|---|---|---|
| Form validation (Indian mobile, no past dates/times, clinic hours) | ✅ | Unit tests; e2e checks errors, focus and real-time phone validation |
| Opens WhatsApp to the clinic number with all details | ✅ | e2e: opened URL is `wa.me/919789601588`, and the message contains name, mobile, date, time, service and message |
| Nothing stored or sent to any server | ✅ | e2e: no POST or other request carrying the details during submission. No database or API exists in the build |
| Success message | ✅ | “Thank you for contacting Regain Physiotherapy & Rehab. Press send in WhatsApp and our clinic will reply shortly to confirm your appointment.” This is reworded from the brief's text, because the website cannot know whether the patient pressed send |
| Lead counted once | ✅ | `generate_lead` fires once per distinct request, not again on reload |
| Real delivery to the clinic's WhatsApp | 🟡 | Needs a test on a real phone (WhatsApp is not reachable from this environment) |

**Trade-offs of the WhatsApp approach (for the clinic to know):**
- A request reaches the clinic only if the patient presses **send** in WhatsApp. The
  follow-up screen reminds them and offers “Open WhatsApp again”.
- Patients without WhatsApp must call; the number is shown beside the form.
- No server-side spam protection or rate limiting is needed, because spam would arrive as
  ordinary WhatsApp messages, which the clinic can block or report.
- The admin statuses requested in the brief (pending / contacted / confirmed / completed /
  cancelled) are not part of the site. WhatsApp Business labels can serve the same purpose.

## 5. Local SEO improvements

| Item | Status |
|---|---|
| Home title “Physiotherapy in Parappana Agrahara \| Regain Physiotherapy & Rehab” and exact meta description | ✅ |
| Unique title and description on every page; one H1 per page | ✅ (10/10 unique) |
| Canonical URLs, Open Graph and generated OG image | ✅ |
| JSON-LD: MedicalClinic + Physiotherapy (a schema.org Organization subtype), WebSite, Service per treatment, BreadcrumbList, Person | ✅ emitted · 🟡 Rich Results Test on the live URL |
| Opening-hours days and geo coordinates in schema | 📋 omitted until verified |
| `sitemap.xml`, `robots.txt` | ✅ |
| Preview protection: `noindex` + robots disallow unless `NEXT_PUBLIC_ALLOW_INDEXING=true` | ✅ |
| Breadcrumbs, internal linking, no broken links (15-page crawl) | ✅ |
| Custom 404 (real 404 status) | ✅ |

## 6. Google Analytics integration status — 🟡 / 📋

The code is complete and tested with a dummy ID (`G-TEST000000`, never committed). GA
loads only after consent.

Events verified in the browser test:
- `phone_click`
- `service_view`
- `appointment_form_start`
- `generate_lead`: fired exactly once when WhatsApp is opened, and not again on reload. GA cannot see whether the patient then pressed send
- `appointment_cta_click`, `whatsapp_click`, `directions_click`: share the same delegated mechanism

No PII reached `dataLayer` in the tests.

**Not done:** connecting to the clinic's real GA4 property. This needs the clinic's
Measurement ID, after which real events appear in GA's Realtime / DebugView.

## 7. Google Search Console integration status — 📋

The site supports HTML-tag verification through `NEXT_PUBLIC_GSC_VERIFICATION`, and the
sitemap is ready. **Verification and indexing have not been done and are not claimed.** They
need the final domain and the clinic's Google account (steps in `HANDOVER.md` §4).

## 8. Security & privacy — ✅

- **Response headers:** CSP, HSTS, `X-Frame-Options: DENY`, nosniff, Referrer-Policy,
  Permissions-Policy, no `X-Powered-By`.
- **No patient data held:** there is no database, API, admin login or secret anywhere in the
  project, so there is nothing to breach. Appointment details exist only in the visitor's
  browser until they choose to send them on WhatsApp.
- **Analytics:** consent-gated, and parameters are whitelisted so names, numbers,
  messages and dates never reach GA (verified in e2e).
- **Privacy policy:** updated to describe the WhatsApp hand-off.
- **HTTPS:** 🟡 provided by Vercel; confirm on the live domain.

## 9. Actual performance results

Lighthouse 12 on a local production build (`next start`), headless Chromium. Vercel's CDN
should be the same or faster; re-measure on the preview URL.

With production indexing on (`NEXT_PUBLIC_ALLOW_INDEXING=true`):

| Page | Device | Perf | A11y | Best pr. | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | Mobile | 93 | 100 | 100 | 100 | 2.9 s | 0 | 170 ms |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 40 ms |
| `/treatments/sports` | Mobile | 95 | 100 | 100 | 100 | 2.7 s | 0 | 130 ms |
| `/treatments/sports` | Desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 | 10 ms |
| `/dr-anandharaj` | Mobile | 96 | 100 | 100 | 100 | 2.6 s | 0 | 120 ms |
| `/dr-anandharaj` | Desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 | 20 ms |

Notes:
- **Mobile LCP target (≤ 2.5 s) is met under real throttling but not in Lighthouse's
  simulated estimate.**
  - Lighthouse's default *simulated* throttling estimates 2.6–2.9 s.
  - With *real* (devtools-applied) 4× CPU and slow-4G throttling, the home page measured
    LCP 2.0 s (two runs, both 2.0 s).
  - The unthrottled trace shows LCP = FCP ≈ 0.3 s.
- Without indexing enabled (as on previews), SEO scores 58. This is intentional, because
  previews are `noindex`.
- INP cannot be measured in the lab; TBT is used as a proxy. Field data will appear in
  Search Console after launch.
- Home page JS ≈ 179 KB transferred (framework included). No images are used for decoration.
- **Homepage v3 re-measured** (local build, previews `noindex`): mobile Performance 94 / 94 / 88 over three runs (LCP 2.9–3.0 s simulated, TBT 130–290 ms, CLS ≈ 0), Accessibility 100, Best practices 100; desktop 100 / 100 / 100, LCP 0.6 s. `/appointment` mobile: Performance 96, Accessibility 100, LCP 2.6 s. SEO showed 66 only because of the intentional preview `noindex` (the only failing SEO audit is “is-crawlable”).

## 10. Testing results

| Suite | Result |
|---|---|
| ESLint | ✅ 0 errors / 0 warnings |
| TypeScript | ✅ clean |
| Unit tests (Vitest): validation, phone normalisation, WhatsApp message format, service options | ✅ 32/32 |
| Production build | ✅ every route static; no server code |
| End-to-end (Playwright/Chromium) | ✅ 99/99 (21 Dec 2026) |

The end-to-end suite covers:
- SEO and metadata
- Contact links and the WhatsApp prefill
- Map click-to-load
- Consent gating
- Analytics events and PII leakage
- Service modals: open, Esc, focus return
- The full booking-card flow: chips and slots, validation and focus, WhatsApp hand-off (number and message), nothing sent to any server
- All 9 service pages, the 6 old service URLs redirecting, and a broken-link crawl
- The client's 21 Dec changes: logo, nine cards with photos, bio, offer, full address, chip order
- 404, sitemap and robots
- Legacy redirects
- No horizontal overflow at 320 / 375 / 414 / 768 / 1024 / 1280 / 1920 px, including real element edges (overflow is clipped, so scroll width alone can't see it)
- Mobile action bar and touch targets
- Reduced motion and no-JavaScript rendering
- No console or CSP errors

**Not tested (🟡):** Safari, iOS Safari, Firefox, Edge and real Android devices. Only
Chromium is available in this environment. Edge shares Chromium's engine. Please check
on a real iPhone and Android phone during preview review.

## 11. Outstanding client assets (📋)

1. ~~Remaining services~~ — resolved 21 Dec 2026: the client confirmed nine services. Their **review of the new service copy** and a **Home Care photo** are still needed, plus confirmation that the clinic may use the supplied photos
2. A genuine **photo of Dr. Anandharaj**, plus any further verified qualifications or registration number
3. Genuine **clinic photos**: exterior, reception, treatment area, equipment
4. **Google Business Profile**: Place ID, current rating and count, approved review excerpts
5. **Free consultation conditions** (first visit only? treatment charged? home visits?) and **home-visit areas**
6. **Opening days** (timings are 8:00 AM – 10:00 PM, but which days?). Until confirmed, the live “Open now / Closed now” status applies 8 AM – 10 PM to every day; set `clinic.hours.days` to make it day-aware
7. **Map coordinates** from the Business Profile pin (optional; improves schema)
8. Final **domain name**
9. Official **social profile** links, if any
10. Privacy policy review by the clinic

## 12. Required account permissions

| Account | Needed for |
|---|---|
| Vercel (clinic-owned team, or Owner role) | Framework preset change, env vars, preview and production deploys |
| Domain registrar / DNS | Pointing the domain to Vercel |
| Google Search Console (Owner) | Verification and sitemap |
| Google Analytics 4 (Administrator) | Measurement ID and key event |
| Google Business Profile (Owner/Manager) | Place ID, reviews link, photos |
| GitHub | Repository transfer; optional Vercel Git integration |

## 13. Deployment status — 🟡 public preview only (production untouched)

- **Update (Dec 2026):** previews are deployed from this branch via the Vercel API (preview target, never production). The branch alias `regain-physiotherapy-rehab-git-cla-4ee7d9-infinity-web-and-apps.vercel.app` always shows the latest preview. Vercel Authentication was turned off for this project at the agency's request, so previews are public; they stay `noindex`.

Original notes:

- Code is committed and pushed to branch `claude/inspiring-johnson-af5bg5`. There is no
  pull request.
- **No preview deployment was created.** The existing Vercel project
  (`regain-physiotherapy-rehab`) is not connected to Git, so pushing does not trigger a preview.
  Its framework preset is “Other”, from the static Vite upload. A working Next.js preview
  needs that setting changed (or the repository connected), which is an owner decision.
  No database or secrets are needed any more.
- **Production is untouched.** The approved site is still live at `regain-physiotherapy-rehab.vercel.app`.
- Next steps (`DEPLOYMENT.md`): set the preset to Next.js or connect the repo → deploy a
  preview → send a test request from a real phone → client approval → production.

## 14. Ownership handover checklist

See `docs/HANDOVER.md` §1. The repository, Vercel, domain/DNS, Search Console, GA4 and
Business Profile all transfer to clinic-owned accounts. The site has no admin credentials
or secrets to hand over. Six months of complimentary maintenance is preserved.

## 15. Remaining issues

| Issue | Severity | Status |
|---|---|---|
| Not yet deployed to a preview; production verification items (HTTPS, real WhatsApp request, GA, GSC) outstanding | High (process) | 🟡 needs owner action |
| Mobile LCP 2.6–2.9 s in Lighthouse's simulated estimate (2.0 s under real throttling) | Low | 🟡 re-measure on Vercel |
| Requests arrive only if the patient presses send in WhatsApp; no admin status tracking | Low | By design (agency decision) |
| Non-Chromium browsers not tested | Medium | 🟡 manual check on preview |
| 2 services, photos, reviews, opening days, geo, Place ID, domain | — | 📋 client assets |
| Original Vite source code unavailable; rebuilt on Next.js | Info | Approved design preserved; tokens and textures ported exactly |

## Client answers — 22 Dec 2026 (applied)

| Item | Change |
|---|---|
| Free consultation terms | Always free, at the clinic or at home; treatment after the consultation is charged (`clinic.offerTerms`). |
| Experience line | "Senior physiotherapist · 9 yrs experience" confirmed — unchanged. |
| Clinic hours | Mon–Fri 8:00–10:00 AM & 2:00–10:00 PM; Sat–Sun 9:00 AM–10:00 PM. One source (`clinic.hours`) drives the top-bar status ("Open now · until …" / "Closed now · opens …"), hours bar, footer, FAQ, booking slots and validation (no weekday 10 AM–2 PM slots; weekend from 9 AM), and 3 `OpeningHoursSpecification` entries in the schema. |
| Home visit areas | Parappana Agrahara, Singasandra, Electronic City, Haralur Road, Hosa Road, Kudlu, HSR Layout, Sarjapura Road — shown on the Home Care page and in FAQs; no times or charges; call / WhatsApp. |
| Photos | Client-supplied Returning to Sport and Home Care photos added (all nine cards now have photos). Clinic and professional photos still to come. |
| Logo | Client's original logo, "PHYSICAL THERAPY" text cropped off; header, footer, favicon, apple icon, schema and OG image regenerated. Source is 554 px — a larger original would sharpen it. |

Verification: tsc + eslint clean, vitest 34/34, e2e 102/102.

**Production (22 Dec 2026, on the user's go-ahead):** commit 1fd11dd built with the production target as `dpl_J5HS26VTm7nad85Q1KTkpiqhWpS4` (READY). It serves https://regain-physiotherapy-rehab.vercel.app, and the new content was checked live. Pages are still `noindex` by design until the final domain is connected and `NEXT_PUBLIC_ALLOW_INDEXING=true` is set (see DEPLOYMENT.md).

## Client feedback — 22/23 Dec 2026 (night)

| Request | Done |
|---|---|
| Sessions last 1 hour; a 6:00 PM booking must also block 6:30 PM | `clinic.sessionMinutes = 60`. Start times stay every 30 minutes, but a session must finish before each closing time, so the last starts are 9:00 AM (weekdays) and 9:00 PM. Choosing 6:00 PM marks 6:30 PM as part of the same hour and shows "Your session: 6:00 PM – 7:00 PM (1 hour)". The WhatsApp request says "6:00 PM – 7:00 PM (1-hour session)". |
| Blocking a slot for **other** patients once someone books | **Not done:** the site has no booking database (WhatsApp hand-off by design), so it cannot know about other people's requests. This needs a booking backend plus a way for the clinic to confirm or release slots, and it is the user's decision. |
| Paediatric: replace the last two conditions | "Rehabilitation for children diagnosed with cerebral palsy, muscular dystrophy or developmental delay" and "Specific sports training and cupping therapy". The SEO description was updated to match. |
| Time label overflowing beside "Pick a time" on phones | The label now sits on its own line: "3 · Pick a start time", then the day's hours and "each session is 1 hour". |
| Coming from client | Clinic photo, professional photo, patient testimonial video (needs the patient's written consent before publishing). |

Verification: tsc + eslint clean, vitest 35/35, e2e 104/104.

**Production (23 Dec 2026, on the user's go-ahead):** commit ddf65e5 built with the production target as `dpl_CyaKi8eCGgPpwbJ8SdrCyiE1eNkG` (READY) and serves https://regain-physiotherapy-rehab.vercel.app. Checked live: the `/appointment` HTML has "Pick a start time" and "each session is 1 hour", and the paediatric page has both new points and no longer has the removed ones.

## Clinic photos and doctor photo — 26 Dec 2026

- **Gallery ("Inside the clinic" on the homepage):** six genuine clinic photos supplied by the client: clinic interior, treatment room, consultation room, two exercise-area views and the signboard. The client sent nine files. Two were byte-identical copies of the treatment room (same MD5), so only one is used, and the two doctor portraits went to the profile instead. Photos are resized to WebP with EXIF/GPS stripped, shown in an even 3-column grid of 4:3 tiles (2 columns on phones) with per-photo focus points and the existing lightbox. They are also listed as `image` in the clinic's structured data.
- **Doctor photo:** of the two standing portraits, the one with natural, even lighting is used (the other has a strong purple cast). It replaces the monogram on the homepage profile, the About page and /dr-anandharaj, and becomes the Person schema `image`.
- Originals kept in `design/client-photos-2026-12-26/`.

Verification: tsc + eslint clean, vitest 35/35, e2e 106/106 (adds six distinct gallery photos and the doctor photo loading).

**Production (26 Dec 2026, on the user's go-ahead):** commit 6b32615 built with the production target as `dpl_AsUwpaftmV36oHDyYAScM66jrCWr` (READY) and serves https://regain-physiotherapy-rehab.vercel.app. Checked live: the homepage HTML has the "Inside the clinic" gallery with all six clinic photos and Dr. Anandharaj's photo, and the monogram placeholder is gone.
