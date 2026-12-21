# Handover & content guide — Regain Physiotherapy & Rehab

This document contains no secrets. Credentials are handed over privately (for example in a
password manager share), never in this repository.

## 1. Ownership checklist

Tick each item as it is transferred to accounts the **clinic** controls:

- [ ] Git repository: transferred to, or admin access granted to, the clinic's GitHub account
- [ ] Domain registered in the clinic's name, with registrar login
- [ ] DNS management access
- [ ] Vercel project transferred to the clinic's Vercel team (or clinic added as Owner)
- [ ] WhatsApp number in `lib/site.ts` confirmed as the clinic's own (currently +91 97896 01588)
- [ ] Google Search Console property: clinic is **Owner**
- [ ] Google Analytics 4 property: clinic is **Administrator**
- [ ] Google Business Profile: clinic is the primary owner
- [ ] Six months of complimentary maintenance from Infinity Web & Apps, as agreed

Nothing in the site depends on Infinity Web & Apps' personal accounts once the items
above are transferred.

## 2. How appointment requests arrive

There is no admin panel or database. When a patient picks a treatment, day and time in the
booking card and presses **Book on WhatsApp**, WhatsApp opens with this message ready to send to
+91 97896 01588:

```
Hello Regain Physiotherapy & Rehab, I would like to request a physiotherapy appointment.

*Name:* Ananya Rao
*Mobile:* +91 98450 70171
*Preferred date:* Wednesday, 16 December 2026
*Preferred time:* 6:30 PM
*Service:* Returning to sport
*Message:* Evenings work best.

Please confirm if this time is available. Thank you.
```

What clinic staff do:

1. Reply in WhatsApp to confirm the time, or suggest another one. The request is **not** a
   confirmed appointment until the clinic replies, and the website tells patients this.
2. Optionally use WhatsApp labels (WhatsApp Business) such as *New*, *Confirmed* and
   *Completed* to keep track.

Things to know:

- The patient must press **send** in WhatsApp. If they don't, the clinic receives nothing.
  The page after the form says so and offers an “Open WhatsApp again” button.
- The patient needs WhatsApp on their phone, or WhatsApp Web / desktop on a computer.
  Patients without it can call the clinic; Call buttons sit in the hero, header and mobile bar.
- Keep WhatsApp chat backup turned on, on the clinic phone.

## 3. Updating content

All clinic facts live in plain TypeScript files. Edit, commit and push; Vercel redeploys.

| What | File | Notes |
|---|---|---|
| Address, phone, timings, opening days, map coordinates, social links | `lib/site.ts` | `hours.days` and `geo` are `null` until verified. They are added to Google structured data only once filled in. Setting `hours.days` also makes the live “Open now” status skip closed days |
| Dr. Anandharaj's photo | put the file at `public/doctor/anandharaj.webp`, set `clinic.doctor.photo` in `lib/site.ts` | Genuine photo only. The monogram shows until then |
| Clinic photo gallery | add `.webp` files to `public/clinic/`, list them in `lib/gallery.ts` | The gallery section appears automatically once at least one photo exists |
| Google rating / review excerpts | `lib/reviews.ts` | Copy exact figures from the Google Business Profile with the date in `asOf`, and only reviews the clinic has approved for use |
| Services (the client's nine) | `lib/services.ts` | Each service automatically gets its own page, modal, sitemap entry, footer link, schema entry and booking option. “Not sure / general” (`GENERAL_OPTION`) is a booking option only and always stays last |
| Service photos | put a `.webp` in `public/services/<slug>.webp`, set `photo` on the service in `lib/services.ts` | Home Care has `photo: null` and shows a house illustration until the clinic sends one. Photos are shown in a 3:2 frame: set `focus` (e.g. `'50% 20%'` to keep faces near the top in view) or `'contain'` for charts that must not be cropped. Never use a photo to represent Dr. Anandharaj |
| Doctor biography, title, experience | `lib/site.ts` → `clinic.doctor` | Client-supplied text (21 Dec 2026); used on the homepage, doctor and about pages |
| Free consultation offer and its conditions | `lib/site.ts` → `clinic.offer`, `clinic.offerTerms` | Set `offerTerms` (e.g. “First visit only”) once confirmed; it then appears as small print next to the offer |
| Old service URLs | `LEGACY_SLUGS` in `lib/services.ts` | 308 redirects from the six-service site; keep them |
| FAQs | `lib/faqs.ts` | |
| Privacy policy | `app/(site)/privacy/page.tsx` | Have it reviewed by the clinic |

### Service copy awaiting client review

The client replaced the six services with nine on 21 Dec 2026. The text for all nine
(card summaries and detail pages) was written or adapted by the agency in a general,
non-promissory tone and **must be reviewed by the clinic** before production. Newly
written: Sports Injury, Neuro Rehabilitation, Paediatric Physiotherapy, Geriatric
Physiotherapy, Home Care Physiotherapy. Adapted from approved text: Joints Pain
Management, Post Surgical Rehabilitation, Returning to Sport, Muscular Physiotherapy.
Home Care deliberately states no areas, charges or timings until the clinic gives them.

## 4. Google Search Console

1. Search Console → Add property → **URL prefix** `https://<final-domain>/`.
2. Choose **HTML tag** and copy only the `content="…"` value into
   `NEXT_PUBLIC_GSC_VERIFICATION` (Production). Redeploy, then click **Verify**.
   (A **Domain** property verified by DNS TXT record also works and needs no code.)
3. Sitemaps → submit `sitemap.xml`.
4. URL Inspection → request indexing for the home page and the treatment pages.

Indexing is blocked until `NEXT_PUBLIC_ALLOW_INDEXING=true` is set on Production.

## 5. Google Analytics 4

1. Create a GA4 property in the clinic's Google account, then a Web data stream for the domain.
2. Put the Measurement ID (`G-…`) in `NEXT_PUBLIC_GA_ID` (Production). Redeploy.
3. Admin → Events → mark **`generate_lead`** as a key event (conversion).
4. Optionally register `location`, `service`, `view_type` and `form_location` as custom dimensions.

| Event | When |
|---|---|
| `generate_lead` | a valid booking request is completed and WhatsApp is opened (once per request). GA cannot see whether the patient then pressed send |
| `appointment_form_start` | first interaction with the booking card |
| `appointment_cta_click` | any “Book an Appointment” button |
| `phone_click` / `whatsapp_click` / `directions_click` | contact actions |
| `service_view` | a treatment quick view or page is opened |

Analytics loads only after the visitor accepts the consent banner. No names, phone
numbers, messages or health details are ever sent. Event parameters are whitelisted,
and any long digit sequence is dropped.

## 6. Backup & recovery

See `DEPLOYMENT.md` §6–7. In short: Vercel Instant Rollback for the website. The site
stores no patient data; appointment conversations are kept in the clinic's WhatsApp,
so keep WhatsApp chat backup enabled.
