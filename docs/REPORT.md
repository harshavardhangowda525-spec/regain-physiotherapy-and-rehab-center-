# Final development report — Regain Physiotherapy & Rehab

Branch: `claude/inspiring-johnson-af5bg5` · Report date: 14 Dec 2026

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
- A real appointment enquiry system: database, validation, spam protection and an admin dashboard.
- Local SEO for Parappana Agrahara: one page per service, structured data, sitemap.
- Consent-gated GA4 conversion tracking.
- A mobile action bar.
- New hand-built motion graphics: an animated goniometer and limb in the hero, and per-service animated illustrations.

All of it was tested locally against a real PostgreSQL database:
- 67/67 browser end-to-end checks pass.
- 38/38 unit tests pass.
- Lint, typecheck and production build are clean.

**Important context**
- The repository contained only a README. The approved site exists only as a compiled
  Vite/React upload on Vercel, with no source code. Its HTML/CSS was inspected and its
  design tokens and textures were ported exactly. The new site is built on Next.js
  (static pages plus server API) because the brief needs a backend, server-side
  validation and per-page SEO. A pure static Vite build cannot provide these.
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
| Appointment form | Name, mobile, date, time slot (08:00–21:30), service, optional message, consent. Real-time validation (Indian mobile numbers; no past dates or times; ≤ 90 days ahead; clinic hours). Loading state, double-submit guard, idempotent retries, exact success message shown only after the server accepts. `?service=` preselect | ✅ |
| Admin | `/admin`: login, status tabs (Pending / Contacted / Confirmed / Completed / Cancelled), staff notes, delete, automatic retention purge | ✅ |
| Map | Click-to-load Google map, built from the name and address. No guessed coordinates | ✅ |
| Mobile | Sticky Book / Call / WhatsApp bar (hidden while typing). Tested at 320–1920 px. Touch targets ≥ 44 px | ✅ |
| Extra pages | Treatments index, About, Appointment, Contact, FAQs, First visit checklist, Privacy policy, custom 404 | ✅ |
| Legacy URLs | Old `.html` URLs redirect permanently | ✅ |

## 3. Files modified

The original repository held only `README.md`, so every application file is new:

- `app/`: root layout, `(site)` pages (home, about, appointment, contact,
  dr-anandharaj, faqs, first-visit, privacy, treatments, treatments/[slug]), admin, APIs,
  `not-found`, `sitemap`, `robots`, `opengraph-image`, `icon.svg`, `globals.css`
- `components/`: Header, Footer, ActionBar, AppointmentForm, ServiceGrid, ServiceArt,
  MotionArt, Gallery, MapEmbed, Consent, Interactions, Sections, JsonLd, Icons, Logo
- `lib/`: site, services, faqs, gallery, reviews, validation, db, session, password,
  admin-guard, analytics, schema
- `db/schema.sql`, `proxy.ts`, `next.config.ts`, `scripts/` (migrate, hash-password, e2e),
  `tests/`, `docs/`, config files, `README.md` (updated)

## 4. Appointment system status

| Requirement | Status | Evidence |
|---|---|---|
| Server-side validation (shared with client) | ✅ | Invalid fields → 422 with messages; unit tests |
| Database persistence (PostgreSQL) | ✅ locally / 🟡 production | Inserts verified against local Postgres 16. Production needs `DATABASE_URL` |
| No fake success | ✅ | Success shown only on a `2xx` response with `ok:true`. With no database the server returns 503 and the form offers Call / WhatsApp |
| Duplicate prevention | ✅ | Double-click sends 1 request. Same request retried → 200 (no new row). Same phone + date within 30 min → 409 |
| Rate limiting | ✅ | 4 accepted then 429 per network. Stored as a salted IP hash, never the raw IP |
| Spam protection | ✅ | Honeypot field and a minimum fill time. Origin check (cross-site → 403), JSON-only, 4 KB body cap |
| Admin management | ✅ | Login, status change persisted, invalid status → 422, cross-site PATCH → 403, forged cookie → 401, brute force → 429 after 5 failures |
| Notification to clinic (email/WhatsApp) on new enquiry | ⛔ not built | No email or WhatsApp Business API account was provided. Staff check `/admin`. Can be added once the clinic chooses a channel |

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
- `generate_lead`: fired exactly once, and not again on reload
- `appointment_cta_click`, `whatsapp_click`, `directions_click`: share the same delegated mechanism

No PII reached `dataLayer` in the tests.

**Not done:** connecting to the clinic's real GA4 property. This needs the clinic's
Measurement ID, after which real events appear in GA's Realtime / DebugView.

## 7. Google Search Console integration status — 📋

The site supports HTML-tag verification through `NEXT_PUBLIC_GSC_VERIFICATION`, and the
sitemap is ready. **Verification and indexing have not been done and are not claimed.** They
need the final domain and the clinic's Google account (steps in `HANDOVER.md` §4).

## 8. Security improvements — ✅ (verified with curl and the browser)

- **Response headers:** CSP, HSTS, `X-Frame-Options: DENY`, nosniff, Referrer-Policy,
  Permissions-Policy, no `X-Powered-By`.
- **Admin access:** `/admin` and the admin APIs are protected by middleware and checked again in
  each handler. HMAC-signed, HttpOnly, Secure, SameSite=Strict session cookie (8 h).
  scrypt password hash. Login lockout.
- **Injection protection:** every query is parameterised, and database CHECK constraints are
  a second line of defence.
- **Secrets:** none in frontend code. The database is reachable only from the server, with
  no public tables or APIs.
- **Logs and analytics:** errors are logged without PII, and nothing sensitive goes into URLs or analytics.
- **Retention and privacy:** automatic retention purge, a privacy policy and an explicit consent checkbox.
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
| Unit tests (Vitest): validation, phone normalisation, sessions | ✅ 38/38 |
| Production build | ✅ all public pages static |
| End-to-end (Playwright/Chromium, real Postgres) | ✅ 67/67 |
| API and admin security (curl) | ✅ all cases listed in §4 and §8 |

The end-to-end suite covers:
- SEO and metadata
- Contact links and the WhatsApp prefill
- Map click-to-load
- Consent gating
- Analytics events and PII leakage
- Service modals: open, Esc, focus return
- The full form flow, including double-submit
- All 6 service pages and a broken-link crawl
- 404, sitemap and robots
- Legacy redirects
- No horizontal overflow at 320 / 375 / 414 / 768 / 1024 / 1280 / 1920 px
- Mobile action bar and touch targets
- Reduced motion and no-JavaScript rendering
- Admin login and status change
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
| PostgreSQL provider (Neon / Supabase / Vercel Postgres) | Creating the database and `DATABASE_URL` |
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
  needs the project settings changed and a database URL and admin secrets added. Those are
  owner decisions, so they were not done unilaterally.
- **Production is untouched.** The approved site is still live at `regain-physiotherapy-rehab.vercel.app`.
- Next steps (`DEPLOYMENT.md`): create the database and run the migration → set env vars
  (Preview) → set the preset to Next.js or connect the repo → deploy a preview → test a real
  enquiry → client approval → production.

## 14. Ownership handover checklist

See `docs/HANDOVER.md` §1. The repository, Vercel, database, domain/DNS, Search Console,
GA4, Business Profile and admin credentials all transfer to clinic-owned accounts.
Secrets are rotated after handover. Six months of complimentary maintenance is preserved.

## 15. Remaining issues

| Issue | Severity | Status |
|---|---|---|
| Not yet deployed to a preview; production verification items (HTTPS, live enquiry, GA, GSC) outstanding | High (process) | 🟡 needs owner action |
| Mobile LCP 2.6–2.9 s in Lighthouse's simulated estimate (2.0 s under real throttling) | Low | 🟡 re-measure on Vercel |
| No new-enquiry notification to clinic staff | Medium | 📋 choose email / WhatsApp channel |
| Non-Chromium browsers not tested | Medium | 🟡 manual check on preview |
| 2 services, photos, reviews, opening days, geo, Place ID, domain | — | 📋 client assets |
| Original Vite source code unavailable; rebuilt on Next.js | Info | Approved design preserved; tokens and textures ported exactly |
