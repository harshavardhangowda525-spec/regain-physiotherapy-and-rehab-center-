# Handover & content guide — Regain Physiotherapy & Rehab

This document contains no secrets. Credentials are handed over privately (for example in a
password manager share), never in this repository.

## 1. Ownership checklist

Tick each item as it is transferred to accounts the **clinic** controls:

- [ ] Git repository: transferred to, or admin access granted to, the clinic's GitHub account
- [ ] Domain registered in the clinic's name, with registrar login
- [ ] DNS management access
- [ ] Vercel project transferred to the clinic's Vercel team (or clinic added as Owner)
- [ ] Database project (Neon / Supabase / Vercel Postgres) owned by the clinic
- [ ] `/admin` username and password delivered privately; clinic changes the password
      (generate a new hash, update `ADMIN_PASSWORD_HASH`, redeploy)
- [ ] `SESSION_SECRET` regenerated after handover (this signs everyone out)
- [ ] Google Search Console property: clinic is **Owner**
- [ ] Google Analytics 4 property: clinic is **Administrator**
- [ ] Google Business Profile: clinic is the primary owner
- [ ] Six months of complimentary maintenance from Infinity Web & Apps, as agreed

Nothing in the site depends on Infinity Web & Apps' personal accounts once the items
above are transferred.

## 2. Managing appointment enquiries

1. Open `https://<domain>/admin` and sign in.
2. Enquiries are listed newest first. Filter by status using the tabs:
   **Pending → Contacted → Confirmed → Completed**, or **Cancelled**.
3. Call or WhatsApp the patient, then update the status and add a short staff note
   (for example “Confirmed for 5 pm”). Keep medical details out of notes.
4. Delete an enquiry if the patient asks for it. Enquiries older than
   `ENQUIRY_RETENTION_DAYS` (default 365) are removed automatically.

An enquiry is **not** a confirmed appointment. The website tells patients the clinic
will call them to confirm.

Security behaviour (for reference): sessions last 8 hours. Five wrong passwords lock
logins from that network for 15 minutes. The admin area is never indexed or cached.

## 3. Updating content

All clinic facts live in plain TypeScript files. Edit, commit and push; Vercel redeploys.

| What | File | Notes |
|---|---|---|
| Address, phone, timings, opening days, map coordinates, social links | `lib/site.ts` | `hours.days` and `geo` are `null` until verified. They are added to Google structured data only once filled in |
| Dr. Anandharaj's photo | put the file at `public/doctor/anandharaj.webp`, set `clinic.doctor.photo` in `lib/site.ts` | Genuine photo only. The monogram shows until then |
| Clinic photo gallery | add `.webp` files to `public/clinic/`, list them in `lib/gallery.ts` | The gallery section appears automatically once at least one photo exists |
| Google rating / review excerpts | `lib/reviews.ts` | Copy exact figures from the Google Business Profile with the date in `asOf`, and only reviews the clinic has approved for use |
| Services (the six approved ones) | `lib/services.ts` | Each service automatically gets its own page, modal, sitemap entry and form option |
| FAQs | `lib/faqs.ts` | |
| Privacy policy | `app/(site)/privacy/page.tsx` | Have it reviewed by the clinic |

### Adding the two remaining services

The brief mentions eight services; the approved site lists six. Once the clinic confirms
the names and descriptions of the remaining two, add two entries to `services` in
`lib/services.ts` (copy an existing entry). Then set `PENDING_SERVICES` to `0`.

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
| `generate_lead` | an enquiry is **accepted by the server** (once per enquiry) |
| `appointment_form_start` | first interaction with the form |
| `appointment_cta_click` | any “Book an Appointment” button |
| `phone_click` / `whatsapp_click` / `directions_click` | contact actions |
| `service_view` | a treatment quick view or page is opened |

Analytics loads only after the visitor accepts the consent banner. No names, phone
numbers, messages or health details are ever sent. Event parameters are whitelisted,
and any long digit sequence is dropped.

## 6. Backup & recovery

See `DEPLOYMENT.md` §7–8. In short: Vercel Instant Rollback for the website, plus the
database provider's point-in-time recovery or a `pg_dump` of `enquiries`, stored encrypted.
