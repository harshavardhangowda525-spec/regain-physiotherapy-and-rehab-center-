# Final development report — Regain Physiotherapy & Rehab

Branch: `claude/inspiring-johnson-af5bg5` · Report date: 16 Dec 2026 (revised: appointment requests now go to WhatsApp)

**Status legend**
- ✅ Completed and verified (tested in this build)
- 🟡 Implemented but awaiting verification (needs a real deployment, account or device)
- 📋 Pending client information
- ⛔ Failed or blocked

---

## 1. Executive summary

The approved Regain website has been rebuilt as a production-grade patient-acquisition
platform. It keeps the approved identity: white / teal / deep emerald, the grain and
flowing-line textures, and the typography.

The upgrade adds:
- An appointment form that checks the details, then opens WhatsApp with the request ready to send to the clinic (+91 97896 01588). Nothing is stored by the website, so there is no database to fill up, pay for or crash.
- Local SEO for Parappana Agrahara: one page per service, structured data, sitemap.
- Consent-gated GA4 conversion tracking.
- A mobile action bar.
- New hand-built motion graphics: an animated goniometer and limb in the hero, and per-service animated illustrations.

All of it was tested locally:
- 67/67 browser end-to-end checks pass.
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
| Hero | H1 “Expert Physiotherapy in Parappana Agrahara, Bangalore”, the approved description, primary **Book an Appointment** button, plus Call / WhatsApp / Get Directions. Location, timings and “by appointment” shown above the fold | ✅ |
| Homepage order | Nav → Hero → Trust strip → Services → Physiotherapist → Why choose → Clinic photos* → Reviews → Booking → FAQ → Map/Contact → Footer (*hidden until real photos exist) | ✅ |
| Motion & textures | Animated goniometer/limb hero art, pulse rings, orbits, flowing lines, halo light, drifting textures, text rise-in, scroll reveals, tile spotlight, magnetic buttons, per-service animated SVGs, marquee ribbon, view transitions. All are CSS/SVG (no heavy libraries), switched off for reduced-motion users, and the looping ones start only after page load | ✅ |
| Services | The 6 approved services, each with its own SEO page (conditions, who may benefit, approach, what to expect, FAQs, related services), a quick-view modal (Book / WhatsApp / Learn more) and a crawlable link | ✅ |
| Remaining 2 services | Not invented. Marked as pending | 📋 |
| Physiotherapist | Home section plus a `/dr-anandharaj` page. Only “BPT” is stated. A monogram stands in for the photo | ✅ / 📋 photo |
| Gallery | Lightbox with keyboard, swipe and zoom, by category. It appears automatically once genuine photos are added | ✅ code / 📋 photos |
| Reviews | Links to read and leave Google reviews. No fabricated reviews, rating or review schema | ✅ |
| Appointment form → WhatsApp | Name, mobile, date, time slot (08:00–21:30), service, optional message. Real-time validation (Indian mobile numbers; no past dates or times; ≤ 90 days ahead; clinic hours). **Continue on WhatsApp** opens `wa.me/919789601588` with a neatly formatted message containing all the details. A follow-up screen offers “Open WhatsApp again” and Call. `?service=` preselect | ✅ |
| Admin dashboard / database | Removed at the agency's request. Requests are managed in the clinic's WhatsApp | — |
| Map | Click-to-load Google map, built from the name and address. No guessed coordinates | ✅ |
| Mobile | Sticky Book / Call / WhatsApp bar (hidden while typing). Tested at 320–1920 px. Touch targets ≥ 44 px | ✅ |
| Extra pages | Treatments index, About, Appointment, Contact, FAQs, First visit checklist, Privacy policy, custom 404 | ✅ |
| Legacy URLs | Old `.html` URLs redirect permanently | ✅ |

## 3. Files modified

The original repository held only `README.md`, so every application file is new:

- `app/`: root layout, `(site)` pages (home, about, appointment, contact,
  dr-anandharaj, faqs, first-visit, privacy, treatments, treatments/[slug]),
  `not-found`, `sitemap`, `robots`, `opengraph-image`, `icon.svg`, `globals.css`
- `components/`: Header, Footer, ActionBar, AppointmentForm, ServiceGrid, ServiceArt,
  MotionArt, Gallery, MapEmbed, Consent, Interactions, Sections, JsonLd, Icons, Logo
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

## 10. Testing results

| Suite | Result |
|---|---|
| ESLint | ✅ 0 errors / 0 warnings |
| TypeScript | ✅ clean |
| Unit tests (Vitest): validation, phone normalisation, WhatsApp message format | ✅ 30/30 |
| Production build | ✅ every route static; no server code |
| End-to-end (Playwright/Chromium) | ✅ 67/67 |

The end-to-end suite covers:
- SEO and metadata
- Contact links and the WhatsApp prefill
- Map click-to-load
- Consent gating
- Analytics events and PII leakage
- Service modals: open, Esc, focus return
- The full form flow: validation, WhatsApp hand-off (number and message), nothing sent to any server
- All 6 service pages and a broken-link crawl
- 404, sitemap and robots
- Legacy redirects
- No horizontal overflow at 320 / 375 / 414 / 768 / 1024 / 1280 / 1920 px
- Mobile action bar and touch targets
- Reduced motion and no-JavaScript rendering
- No console or CSP errors

**Not tested (🟡):** Safari, iOS Safari, Firefox, Edge and real Android devices. Only
Chromium is available in this environment. Edge shares Chromium's engine. Please check
on a real iPhone and Android phone during preview review.

## 11. Outstanding client assets (📋)

1. Names and descriptions of the **2 remaining services** (the brief says 8; the approved site lists 6)
2. A genuine **photo of Dr. Anandharaj**, plus any further verified qualifications or registration number
3. Genuine **clinic photos**: exterior, reception, treatment area, equipment
4. **Google Business Profile**: Place ID, current rating and count, approved review excerpts
5. **Opening days** (timings are 8:00 AM – 10:00 PM, but which days?)
6. **Map coordinates** from the Business Profile pin (optional; improves schema)
7. Final **domain name**
8. Official **social profile** links, if any
9. Privacy policy review by the clinic

## 12. Required account permissions

| Account | Needed for |
|---|---|
| Vercel (clinic-owned team, or Owner role) | Framework preset change, env vars, preview and production deploys |
| Domain registrar / DNS | Pointing the domain to Vercel |
| Google Search Console (Owner) | Verification and sitemap |
| Google Analytics 4 (Administrator) | Measurement ID and key event |
| Google Business Profile (Owner/Manager) | Place ID, reviews link, photos |
| GitHub | Repository transfer; optional Vercel Git integration |

## 13. Deployment status — ⛔ not deployed (by design, pending approval)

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
