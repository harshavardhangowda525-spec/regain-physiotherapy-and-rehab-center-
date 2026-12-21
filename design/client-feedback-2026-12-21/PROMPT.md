# Build prompt: client feedback round, 21 Dec 2026

Paste everything below the line into a new session when you're ready to build.

---

Apply the client's feedback from 21 Dec 2026 to the Regain Physiotherapy & Rehab website.

- **Repository:** `harshavardhangowda525-spec/regain-physiotherapy-and-rehab-center-`
- **Branch:** `claude/inspiring-johnson-af5bg5`
- **Stack:** Next.js 16 App Router, plain CSS in `app/globals.css`.
- **Reference files:** the client's marked-up phone screenshots are in `design/client-feedback-2026-12-21/screens/` (`01`–`14`), and the photos and logo they sent are in `design/client-feedback-2026-12-21/assets/`. Look at every one before starting.

## Rules that still apply

- Don't invent qualifications, experience, statistics, reviews, success rates or medical claims. Use only the facts listed below.
- Never use a stock or AI photo to represent Dr. Anandharaj. Service photos are fine; none of them may be captioned or alt-texted as him.
- Keep GA4 free of personal data, and keep the WhatsApp hand-off with no database.
- Deploy only as a **preview** from this branch (Vercel project `prj_aBnmVTdnsTVRdKIZG09uuBBslpqu`, no production target). Never promote to production without my explicit go-ahead.

## New verified facts from the client
Add these to `lib/site.ts`, `clinic.doctor`, so all copy and the schema read from one place:

- Dr. Anandharaj is a **senior physiotherapist** (BPT, as before).
- **9 years of experience** working in hospitals across India.
- He has worked in **Coimbatore and Palani** (Tamil Nadu) and **Dehradun and Mussoorie** (Uttarakhand).
- He has run Regain Physiotherapy & Rehab in Parappana Agrahara, Bengaluru for the **last 2 years**.
- The clinic offers a **free physiotherapy consultation**. The conditions are still unknown; see question C.

## Changes

### 1. Replace the logo mark
Screenshot `01` has the current teal "person" mark circled. Replace it with `assets/logo-runner.png`, a white running figure on a green/blue disc.

- Keep the "Regain / Physiotherapy & Rehab" wordmark text next to it.
- The source is only 316×316 with a white background. Cut it out to a transparent background and export a crisp 2× PNG or WebP. If you can vectorise it cleanly, make an SVG too.
- Use it in all of these places: the header, the footer, the favicon / `app/icon`, the apple-touch icon, the OG image, and the `logo` field in `lib/schema.ts`.
- Keep the site palette teal/emerald and don't recolour the logo.

### 2. Replace the six services with the client's nine
Screenshot `14` circles the "Services at the clinic" list. The client wants these **nine services**, in this order, everywhere services appear:

- the homepage bento
- `/treatments`
- the detail pages
- the doctor page list
- the booking-card chips
- the ribbon marquee
- the footer
- `lib/schema.ts`
- the sitemap

| # | Service | New slug | Old slug to 301-redirect | Photo |
|---|---|---|---|---|
| 1 | Joints Pain Management | `joint-pain-management` | `joint-muscle` | `joint-pain-points.png` |
| 2 | Post Surgical Rehabilitation | `post-surgical-rehabilitation` | `post-operative` | `post-surgical-knee-brace.png` |
| 3 | Sports Injury | `sports-injury` | none | `running-legs-bones.png` |
| 4 | Returning to Sport | `returning-to-sport` | `sports` | `sports-hop-test.webp` |
| 5 | Neuro Rehabilitation | `neuro-rehabilitation` | `exercise` | `wheelchair-strength.webp` |
| 6 | Paediatric Physiotherapy | `paediatric-physiotherapy` | none | `child-therapy-ball.webp` |
| 7 | Geriatric Physiotherapy | `geriatric-physiotherapy` | `mobility` | `elderly-walker.png` |
| 8 | Muscular Physiotherapy | `muscular-physiotherapy` | `back-neck` | `back-massage-manual-therapy.webp` |
| 9 | Home Care Physiotherapy | `home-care-physiotherapy` | none | none yet: use a brand illustration until the client sends a photo |

Spelling and slugs:
- The client wrote "Peaditric"; use the correct spelling, **Paediatric**.
- Add the old slugs as permanent redirects in `next.config` so existing links and Google results still work.
- If you'd rather keep the old slugs for the four services that map directly (1, 2, 4, 8), that's fine. Just be consistent.

"Not sure / General":
- It is **not a service**, so don't show it in any service list.
- It stays only as the **last** chip in the booking card (see section 4), and is selected by default when no `?service=` param is given.

Content for each service:
- Write a card summary and a detail page (what it covers, who it's for, what a session involves, what to bring). Keep the tone general and non-promissory like the existing copy: no recovery timelines, outcome claims or conditions "cured".
- Reuse and adapt the existing copy where a service maps across.
- **Home care physiotherapy:** don't state areas covered, charges or timings until the client gives them (question J). Say "Call or WhatsApp the clinic to ask about home visits".
- Mark the new copy for client review in `HANDOVER.md`.

Cards and grid:
- Replace each card's line illustration with its photo (the client crossed them all out in `06`–`11`). Use `next/image` with set dimensions, `object-fit: cover` and a soft teal overlay, and keep the number, title, copy and the Quick view / Details / Book actions.
- Write descriptive alt text that doesn't name a real person.
- Rework the bento rhythm for 9 cards plus the "Not sure which treatment?" CTA card (10 tiles) so there are no gaps at 4, 2 and 1 columns.
- `joint-pain-points.png` is only 370×251 and `running-legs-bones.png` is 732×402, so put them on non-wide cards.
- `sports-hop-test.webp` shows a Nike logo and the Dutch text "SPORT FYSIOTHERAPEUT", probably from another clinic's site. Crop out the text, or swap the photo if the client sends another (question B).

Update everything else that names the old services: the FAQs (`lib/faqs.ts`), the treatments page note, the homepage copy, the meta descriptions, `scripts/e2e.mjs` (it counts 6 service cards and preselects "Returning to sport") and the vitest tests.

### 3. Replace the doctor intro with the client's text
Screenshot `13` circles the intro paragraph in "Meet Dr. Anandharaj". The client wants it removed and replaced with their own text. They sent the text twice; it's identical, so use it once. Fix only grammar:

> Regain Physiotherapy & Rehab is a physiotherapy and rehabilitation clinic located in Parappana Agrahara, Bengaluru. It is led by Dr. Anandharaj, a senior physiotherapist. Dr. Anandharaj has 9 years of experience working in hospitals across India. He has served in Coimbatore and Palani in Tamil Nadu, and Dehradun and Mussoorie in Uttarakhand. For the last 2 years, he has been successfully running the Regain Physiotherapy clinic in Parappana Agrahara, Bengaluru.

- Use it in the homepage `ProfileSection` lead (`components/Sections.tsx` ~line 92), the `/dr-anandharaj` page intro (~line 32) and the `/about` page.
- On the doctor page, it replaces the old "Dr. Anandharaj is the physiotherapist at Regain…" paragraph. Keep the italic quote and the checklist below it unless they now repeat the bio.
- Add a credential chip, "9 years' experience", next to "BPT — Bachelor of Physiotherapy" and "Parappana Agrahara, Bengaluru".
- Change the hero fact under "Dr. Anandharaj, BPT" (screenshot `03`) from "Your physiotherapist" to **"Senior physiotherapist · 9 yrs experience"**. This takes the client's own words to answer the underline they left unexplained; confirm it with them (question D).
- Update the Person/Physician schema in `lib/schema.ts` with the job title. Don't add hospital names to the schema.
- Update the doctor page and about page meta descriptions to mention 9 years' experience.

### 4. Booking card changes
- **Fix the overflow on mobile.** Screenshot `12` has an arrow pointing off the right edge: the booking card is wider than the screen. The time-slot grid, the name and phone inputs and the submit button are cut off, and the page scrolls sideways.
  - Find the cause. It's likely a grid/flex child with `min-width: auto` growing to fit the horizontally scrolling chip or day rows; try `min-width: 0` on the grid and flex children and `max-width: 100%` on the card.
  - Test at 360, 375, 390 and 414px, with and without a long service name selected and after a time slot is picked.
  - Add an e2e check that `document.documentElement.scrollWidth <= innerWidth` on `/` and `/appointment` at 360px.
- **Move "Not sure / general" to the end** (screenshot `02`). The chip row lists the nine services first and "Not sure / general" last.
  - In `lib/services.ts`, change `serviceOptions` so the general option comes last.
  - In `components/BookingCard.tsx`, stop treating `serviceOptions[0]` as the general option. Use a named constant such as `GENERAL_OPTION`.
  - Keep "general" as the default selection, and check `validation.ts` and the WhatsApp message still work.

### 5. Add "Free physiotherapy consultation"
The client asked twice for this to appear somewhere on the site.
- Add a highlighted pill in the hero, above the H1.
- Add a one-line note in the booking card header.
- Add a line in the final CTA band and in the `/appointment` page intro.

Don't use it as the H1 and don't add conditions the client didn't give. Once they answer question C, add a short note with the conditions.

### 6. Location card: full address
Screenshot `04` circles the hero card that says "Sai Sree Layout · 1st Main Road, 560100". The client wants the full address there: **66, 1st Main Road, Sai Sree Layout, Parappana Agrahara, Bengaluru, Karnataka – 560100** (from `lib/site.ts`).

- Let it wrap over two or three lines without overflowing at 360px.
- Make the whole card a directions link (`data-track directions_click`, location `hero_fact`).

### 7. Treatments heading: remove the location
Screenshot `05`: in the homepage treatments heading (`app/(site)/page.tsx`, `#services-title`), remove "in Parappana Agrahara". The heading becomes just "Physiotherapy *services*"; delete the `<br />` and `in {clinic.locality}`.

- Don't add the place name back elsewhere in that section.
- Leave the H1, page titles and meta descriptions as they are.

### 8. Header shows text through on mobile
In screenshots `03`, `05`, `06`, `08`, `09`, `12` and `14`, page text shows through the sticky header behind the logo when scrolling. Make the mobile header background opaque enough, or use a stronger backdrop blur with a solid fallback, so content doesn't ghost through.

## Questions still open for the client
- **B.** Do you have the rights to use these photos? The sports photo shows another clinic's text and a Nike logo. Can you send a different one? Also, please send a photo for Home Care Physiotherapy.
- **C.** "Free physiotherapy consultation": is it the first visit only? Is treatment charged separately? Is there a time limit? Does it apply to home visits?
- **D.** Is "Senior physiotherapist · 9 yrs experience" right under Dr. Anandharaj's name in the hero?
- **H.** Is the runner logo your final logo, and do you have a higher-resolution or vector file?
- **I.** Which days is the clinic open? We still need this for the "Open now" status.
- **J.** Home care physiotherapy: which areas do you cover, and should the site mention charges or timings for home visits?
- **K.** Please review the new text written for the nine service pages before it goes live.

The client has already answered A, E, F and G; their answers are written into the sections above.

## When done
- Run `npx tsc --noEmit`, `npx eslint .`, `npx vitest run` and `npx next build`. Then start the app with `npx next start -p 3100` and run `BASE_URL=http://localhost:3100 node scripts/e2e.mjs`. The e2e checks need to cover:
  - 9 service cards
  - the new titles
  - the old slugs redirecting
  - "Not sure / general" as the last chip
  - no horizontal overflow at 360px
  - the full-address card
  - the free-consultation pill
  - the new doctor bio
  - the logo
- Run mobile Lighthouse on `/` and keep performance at 85 or above. Photos must be lazy-loaded below the fold and correctly sized.
- Take screenshots at 360px, 390px and 1440px and compare them against the client's screenshots.
- Update `REPORT.md` and `HANDOVER.md`, including the new verified facts.
- Commit and push to the branch, then make a preview deploy from the branch (same method as before) and send me the branch alias link: https://regain-physiotherapy-rehab-git-cla-4ee7d9-infinity-web-and-apps.vercel.app
