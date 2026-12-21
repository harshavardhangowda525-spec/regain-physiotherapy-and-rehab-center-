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

### 5. Items the client marked without saying what to change
Leave each one as it is until the client answers. If they answer before the build, do what they say.

- **`02`:** "Not sure / general" is ticked. I read this as approval, so keep it.
- **`03`:** "Your physiotherapist" under "Dr. Anandharaj, BPT" in the hero facts is underlined. Ask what it should say (question D). Don't add a title or experience the client hasn't given.
- **`04`:** The "Sai Sree Layout · 1st Main Road, 560100" fact card is circled. Make the whole card a directions link (`data-track directions_click`, location `hero_fact`). Ask whether they also want the full address or "Parappana Agrahara" shown (question E).
- **`05`:** "in Parappana Agrahara" in the treatments heading is underlined and bracketed at the screen edge. It fills the full 390px width.
  - Fix the fit: make sure it never touches or overflows the edge at 360–390px.
  - Ask whether they want the phrase removed (question F). If they do, keep the location phrase somewhere else in that section for local SEO.

### 6. Bug I noticed in the screenshots
When you scroll on a phone, page text shows through the sticky header behind the logo (see `03`, `05`, `06`, `08`, `09`). Make the header background opaque enough on mobile, or strengthen its backdrop blur and add a solid fallback, so content doesn't ghost through.

### 7. Photos not yet placed
`running-legs-bones.png` and `child-therapy-ball.webp` don't fit any current service. They may be for the two services the client still has to send (paediatric physio? sports injury?). Don't create new services or pages without the client's names and content (question G). Until then, leave both out of the site.

## Questions for the client
Send these before building.

- **A.** Is this photo-to-service mapping right? (Send them the table above.)
- **B.** Do you have the rights to use these photos? The sports photo shows another clinic's text and a Nike logo. Can you send a different one?
- **C.** "Free physiotherapy consultation": is it the first visit only? Is treatment charged separately? Is there a time limit?
- **D.** What should replace "Your physiotherapist" under Dr. Anandharaj's name?
- **E.** On the Sai Sree Layout card, what change do you want?
- **F.** On "Physiotherapy services in Parappana Agrahara", do you want the location removed, or was the layout the problem?
- **G.** The running-legs photo and the child-with-ball photo: which services are they for? Please send the names and content for those.
- **H.** Is the runner logo your final logo, and do you have a higher-resolution or vector file?
- **I.** Which days is the clinic open? We still need this for the "Open now" status.

## When done
- Run `npx tsc --noEmit`, `npx eslint .`, `npx vitest run` and `npx next build`. Then start the app with `npx next start -p 3100` and run `BASE_URL=http://localhost:3100 node scripts/e2e.mjs`. Update the e2e tests for the new service title, the free-consultation badge and the logo.
- Run mobile Lighthouse on `/` and keep performance at 85 or above. Photos must be lazy-loaded below the fold and correctly sized.
- Take screenshots at 390px and 1440px and compare them against the client's screenshots.
- Update `REPORT.md` and `HANDOVER.md`.
- Commit and push to the branch, then make a preview deploy from the branch (same method as before) and send me the branch alias link: https://regain-physiotherapy-rehab-git-cla-4ee7d9-infinity-web-and-apps.vercel.app
