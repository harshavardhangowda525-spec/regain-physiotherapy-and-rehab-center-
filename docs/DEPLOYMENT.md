# Deployment guide — Regain Physiotherapy & Rehab

The site is a Next.js 16 (App Router) application. **Every page is pre-rendered as static
HTML.** There is no database, no server API and no admin login.

Appointment requests are handed off to WhatsApp. When a patient submits the form, the
browser opens `wa.me/919789601588` with the appointment details already typed in. The
patient presses send, and the clinic receives the request in its normal WhatsApp.
Nothing is stored by the website.

## 1. Requirements

- Node.js 20.9 or newer (the Vercel default is fine)
- A Vercel project owned by the clinic's account (see `HANDOVER.md`)

## 2. Environment variables (Vercel → Project → Settings → Environment Variables)

All are optional. The site works with none set.

| Variable | Production | Preview | Notes |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://<final-domain>` | preview URL, or leave the production value | No trailing slash |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` **only on the final domain** | leave unset | Unset → every page is served `noindex` |
| `NEXT_PUBLIC_GA_ID` | clinic's GA4 ID `G-…` | leave unset | Loads only after visitor consent |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Search Console HTML-tag token | | Content value only |
| `NEXT_PUBLIC_GOOGLE_PLACE_ID` | verified Place ID | | Enables “Leave a Google review” and precise directions |

`NEXT_PUBLIC_*` values are compiled into the build. Redeploy after changing them.

The clinic's WhatsApp number lives in `lib/site.ts` (`whatsappNumber`), not in an
environment variable. Change it there if the number ever changes.

## 3. Vercel project settings

- Framework preset: **Next.js**. The current project is set to “Other” because the
  approved version was a static Vite upload. Change it before the first deploy of this version.
- Build command: `next build` (default). Output: default. Install: `npm ci`.
- Recommended: connect the Git repository so every branch gets a preview URL automatically.

## 4. Release checklist

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

Then, against a running build:

```bash
BASE_URL=http://localhost:3000 npm run test:e2e
```

On the **preview** deployment, before promoting:

1. On a phone, pick a treatment, day and time in the booking card, add a name and number, and press **Book on WhatsApp**. WhatsApp should open a
   chat with +91 97896 01588 containing the details. Send it, and confirm the clinic receives it.
2. Repeat on a desktop. WhatsApp Web or the desktop app opens in a new tab.
3. Check that the Call, WhatsApp and Directions links open correctly.
4. Check `https://<preview>/robots.txt`. It should disallow all on previews.

## 5. Going live (only after client approval)

1. Add the custom domain in Vercel and configure DNS at the registrar.
2. Set `NEXT_PUBLIC_SITE_URL` to the domain, and set `NEXT_PUBLIC_ALLOW_INDEXING=true`
   for **Production only**. Redeploy.
3. Confirm HTTPS, `/robots.txt` (allows crawling and lists the sitemap) and `/sitemap.xml`.
4. Submit the sitemap in Search Console (see `HANDOVER.md`).

## 6. Rollback

Vercel → Deployments → choose the previous good production deployment → **Instant Rollback**.
The current approved site (`dpl_BKbtcpp6hYsu8ypcgnUU6X98VUCK`) remains available as a
rollback target. There is no data to migrate or restore.

## 7. Backups

The website holds no patient data, so only the source code needs backing up, and Git
already does that. Appointment conversations live in the clinic's WhatsApp. Enable
WhatsApp chat backup on the clinic phone (Settings → Chats → Chat backup).
