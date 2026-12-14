# Deployment guide — Regain Physiotherapy & Rehab

The site is a Next.js 16 (App Router) application. Every public page is pre-rendered
as static HTML; only `/admin` and the `/api/*` routes run on the server.

## 1. Requirements

- Node.js 20.9 or newer (Vercel default is fine)
- A PostgreSQL database (Neon, Vercel Postgres, Supabase, or any managed Postgres)
- A Vercel project owned by the clinic's account (see `HANDOVER.md`)

## 2. One-time database setup

```bash
DATABASE_URL="postgres://USER:PASSWORD@HOST/DB?sslmode=require" npm run db:migrate
```

This applies `db/schema.sql`, which is idempotent and safe to run again. It creates:

- `enquiries`: appointment enquiries. Not exposed through any public API. The only way
  to read it is the authenticated `/admin` area or direct database access.
- `admin_login_attempts`: brute-force protection for the admin login.

If you use Supabase, do **not** enable its auto-generated REST API for these tables
(or keep Row Level Security enabled with no policies). The site connects with the
server-side connection string only.

## 3. Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Production | Preview | Notes |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://<final-domain>` | preview URL or leave the production value | No trailing slash |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` **only on the final domain** | leave unset | Unset → every page is served `noindex` |
| `DATABASE_URL` | required | separate DB/branch recommended | Without it the form refuses enquiries (HTTP 503) and tells patients to call / WhatsApp |
| `ADMIN_USERNAME` | e.g. `clinic` | same | |
| `ADMIN_PASSWORD_HASH` | output of `npm run hash-password -- "…"` | same | Paste the **unescaped** value in Vercel |
| `SESSION_SECRET` | `openssl rand -base64 48` | different value | ≥ 32 characters |
| `ENQUIRY_RETENTION_DAYS` | `365` (or as agreed) | | Older enquiries are deleted automatically |
| `NEXT_PUBLIC_GA_ID` | clinic's GA4 ID `G-…` | leave unset | Loads only after visitor consent |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Search Console HTML-tag token | | Content value only |
| `NEXT_PUBLIC_GOOGLE_PLACE_ID` | verified Place ID | | Enables “Leave a Google review” and precise directions |

`NEXT_PUBLIC_*` values are compiled into the build. Redeploy after changing them.

### Password hash and `$` signs

`npm run hash-password -- "a-strong-password"` prints two lines:

- **Vercel dashboard:** paste as-is.
- **`.env.local`:** the same value with every `$` escaped as `\$`. Next.js expands `$`
  inside `.env` files, so an unescaped hash silently breaks the login.

## 4. Vercel project settings

- Framework preset: **Next.js** (the current project is set to “Other” because the
  approved version was a static Vite upload. Change it before the first deploy of this version.)
- Build command: `next build` (default) · Output: default · Install: `npm ci`
- Recommended: connect the Git repository so every branch gets a preview URL automatically.

## 5. Release checklist

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

Then, against a running build with a test database:

```bash
BASE_URL=http://localhost:3000 ADMIN_PASS="<test password>" npm run test:e2e
```

On the **preview** deployment, before promoting:

1. Submit a real test enquiry. Confirm it appears in `/admin`, then delete it.
2. Check that the Call, WhatsApp and Directions links open correctly on a phone.
3. Check `https://<preview>/robots.txt`. It should disallow all on previews.

## 6. Going live (only after client approval)

1. Add the custom domain in Vercel and configure DNS at the registrar.
2. Set `NEXT_PUBLIC_SITE_URL` to the domain and `NEXT_PUBLIC_ALLOW_INDEXING=true`
   for **Production only**. Redeploy.
3. Confirm HTTPS, `/robots.txt` (allows crawling, lists the sitemap) and `/sitemap.xml`.
4. Submit the sitemap in Search Console (see `HANDOVER.md`).

## 7. Rollback

- Vercel → Deployments → choose the previous good production deployment → **Instant Rollback**.
  The current approved site (`dpl_BKbtcpp6hYsu8ypcgnUU6X98VUCK`) stays available as a rollback target.
- Database migrations only add tables and indexes, so rolling back the site never needs a
  database rollback.

## 8. Backups

- Use the database provider's automated backups / point-in-time recovery (Neon and Supabase
  include it on paid plans).
- Manual export: `pg_dump "$DATABASE_URL" -t enquiries > enquiries-YYYY-MM-DD.sql`.
  Store it encrypted, because it contains patient contact details.
