# Build prompt: client feedback round, 21 Dec 2026

Paste everything below the line into a new session when you're ready to build.

---

Apply the client's feedback from 21 Dec 2026 to the Regain Physiotherapy & Rehab website.

- **Repository:** `harshavardhangowda525-spec/regain-physiotherapy-and-rehab-center-`
- **Branch:** `claude/inspiring-johnson-af5bg5`
- **Stack:** Next.js 16 App Router, plain CSS in `app/globals.css`.
- **Reference files:** the client's marked-up phone screenshots are in `design/client-feedback-2026-12-21/screens/`, and the photos and logo they sent are in `design/client-feedback-2026-12-21/assets/`. Look at every one before starting.

## Rules that still apply

- Don't invent qualifications, experience, statistics, reviews, success rates or medical claims.
- Never use a stock or AI photo to represent Dr. Anandharaj. Service photos are fine; none of them may be captioned or alt-texted as him.
- Keep GA4 free of personal data, and keep the WhatsApp hand-off with no database.
- Deploy only as a **preview** from this branch (Vercel project `prj_aBnmVTdnsTVRdKIZG09uuBBslpqu`, no production target). The preview alias then updates on its own. Never promote to production without my explicit go-ahead.

## Changes

### 1. Replace the logo mark
Screenshot `01` has the current teal "person" mark circled. Replace it with `assets/logo-runner.png`, a white running figure on a green/blue disc.

- Keep the "Regain / Physiotherapy & Rehab" wordmark text next to it.
- The source is only 316×316 with a white background. Cut it out to a transparent background, and export a crisp 2× PNG or WebP for the header. If you can vectorise it cleanly, make an SVG too.
- Use it in all of these places: the header, the footer, the favicon / `app/icon`, the apple-touch icon, the OG image, and the `logo` field in `lib/schema.ts`.
- The logo brings in blue. Keep the site palette teal/emerald and don't recolour the logo.

### 2. Put photos on the service cards
On every service card (screenshots `06`–`11`), the client crossed out the line illustration. Replace each card's art area with a real photo, using the same card component on the homepage bento, `/treatments` and each service's detail page. Use `next/image` with set dimensions, `object-fit: cover` and a soft teal overlay so the cards still match the brand. Keep the number, title, copy and the Quick view / Details / Book actions.

| Service (slug) | Photo |
|---|---|
| Back and neck (`back-neck`) | `back-massage-manual-therapy.webp` |
| Returning to sport (`sports`) | `sports-hop-test.webp` |
| Shoulder and joint (`joint-muscle`) | `joint-pain-points.png` |
| After surgery (`post-operative`) | `post-surgical-knee-brace.png` |
| Strength training (`exercise`) | `wheelchair-strength.webp` |
| Everyday mobility (`mobility`) | `elderly-walker.png` |

This mapping is my reading of the photos; the client didn't name a card for each one. Confirm it with the client (question A) before building.

Image handling:
- Write descriptive alt text that doesn't name a real person.
- `joint-pain-points.png` is only 370×251 and will look soft. Put it on a non-wide card, or ask for a larger copy.
- `sports-hop-test.webp` shows a Nike logo and the Dutch text "SPORT FYSIOTHERAPEUT", which suggests it came from another clinic's site. Crop out the text or ask for a replacement (question B).

### 3. Rename "After surgery" to "Post Surgical Rehabilitation"
The client asked for this by WhatsApp. Change the title everywhere: the card, the booking-card option, the ribbon, the detail page H1/title/meta, the FAQ mentions and the schema. **Keep the slug `post-operative` so existing URLs don't break.**

Rewrite the card summary and the detail-page sections to match the new title:
- What it covers
- Following your surgeon's plan
- What to bring
- What a session involves

Keep the tone general and non-promissory, like the existing copy: no recovery timelines or outcome claims. If the client sends their own text, use theirs instead.

### 4. Add "Free physiotherapy consultation"
The client has confirmed this offer. They didn't give a placement, so:
- Add a highlighted badge/pill in the hero, above the H1, replacing or sitting beside the location pill.
- Add a one-line note in the booking card header.
- Add a line in the final CTA band.
- Add it to the `/appointment` page intro.

Don't use it as the H1. Don't add terms the client didn't give. Ask whether it's the first visit only and whether treatment is extra (question C), and add that small print once answered.

### 5. Items the client marked, now clarified
- **`02`: move "Not sure / general" to the end.** In the booking card's "What do you need help with?" row, list the six treatments first and put "Not sure / general" as the last chip.
  - In `lib/services.ts`, change `serviceOptions` so the general option comes last.
  - In `components/BookingCard.tsx`, stop treating `serviceOptions[0]` as the general option. Use a named constant such as `GENERAL_OPTION` for the label swap and the default.
  - Keep "general" as the default when there's no `?service=` param, so the form still works without a choice.
  - Check that `validation.ts`, the WhatsApp message and the e2e tests still pass.
- **`03`: "Your physiotherapist" is underlined.** The client hasn't said what to change, so leave it as it is unless they answer question D.
- **`04`: show the full address on the location fact card.** Replace "Sai Sree Layout · 1st Main Road, 560100" with the full verified address from `lib/site.ts`: **66, 1st Main Road, Sai Sree Layout, Parappana Agrahara, Bengaluru, Karnataka – 560100.**
  - Let it wrap over two or three lines. It must not overflow at 360px.
  - Make the whole card a directions link (`data-track directions_click`, location `hero_fact`).
  - Use the same full address anywhere else a short version appears, such as the top bar and the footer, if there's room.
- **`05`: remove "in Parappana Agrahara" from the treatments heading.** On the homepage (`app/(site)/page.tsx`, `#services-title`), the heading becomes just "Physiotherapy *services*". Delete the `<br />` and `in {clinic.locality}`.
  - The client doesn't want the place name there, so don't add it back elsewhere in that section.
  - Leave the H1, page titles and meta descriptions as they are. They keep the location for SEO, and the client didn't mark them.

### 6. Bug I noticed in the screenshots
When you scroll on a phone, page text shows through the sticky header behind the logo (see `03`, `05`, `06`, `08`, `09`). Make the header background opaque enough on mobile, or strengthen its backdrop blur and add a solid fallback, so content doesn't ghost through.

### 7. Photos not yet placed
`running-legs-bones.png` and `child-therapy-ball.webp` don't fit any current service. They may be for the two services the client still has to send (paediatric physio? sports injury?). Don't create new services or pages without the client's names and content (question G). Until then, leave both out of the site.

## Questions still open for the client
- **A.** Is this photo-to-service mapping right? (Send them the table in section 2.)
- **B.** Do you have the rights to use these photos? The sports photo shows another clinic's text and a Nike logo. Can you send a different one?
- **C.** "Free physiotherapy consultation": is it the first visit only? Is treatment charged separately? Is there a time limit?
- **D.** What should replace "Your physiotherapist" under Dr. Anandharaj's name? Leave it as it is until they answer.
- **G.** The running-legs photo and the child-with-ball photo: which services are they for? Please send the names and content for those.
- **H.** Is the runner logo your final logo, and do you have a higher-resolution or vector file?
- **I.** Which days is the clinic open? We still need this for the "Open now" status.

(E and F were answered by the client on 21 Dec, and the answers are in section 5.)

## When done
- Run `npx tsc --noEmit`, `npx eslint .`, `npx vitest run` and `npx next build`. Then start the app with `npx next start -p 3100` and run `BASE_URL=http://localhost:3100 node scripts/e2e.mjs`. Update the e2e tests for the new service title, "Not sure / general" being the last chip, the full address card, the free-consultation badge and the logo.
- Run mobile Lighthouse on `/` and keep performance at 85 or above. Photos must be lazy-loaded below the fold and correctly sized.
- Take screenshots at 390px and 1440px and compare them against the client's screenshots.
- Update `REPORT.md` and `HANDOVER.md`.
- Commit and push to the branch, then make a preview deploy from the branch (same method as before) and send me the branch alias link: https://regain-physiotherapy-rehab-git-cla-4ee7d9-infinity-web-and-apps.vercel.app
