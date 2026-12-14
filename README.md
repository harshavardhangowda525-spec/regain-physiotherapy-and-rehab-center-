# Regain Physiotherapy & Rehab — website

Patient-acquisition website for **Regain Physiotherapy & Rehab**, Parappana Agrahara, Bengaluru.
Built and maintained by Infinity Web & Apps.

- Next.js 16 (App Router), React 19 and TypeScript. Plain CSS, with no UI framework.
- Every public page is pre-rendered as static HTML. Appointment enquiries and the `/admin`
  dashboard run on the server with PostgreSQL.
- Motion graphics are hand-built CSS/SVG and respect `prefers-reduced-motion`.

## Quick start

```bash
npm ci
cp .env.example .env.local   # fill in values; see docs/DEPLOYMENT.md
npm run dev
```

Without `DATABASE_URL`, development uses an in-memory store. Production refuses
enquiries rather than losing them.

| Command | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Develop, build, serve |
| `npm run lint` · `npm run typecheck` · `npm test` | Quality checks (unit tests) |
| `npm run test:e2e` | Browser end-to-end suite against `BASE_URL` |
| `npm run db:migrate` | Apply `db/schema.sql` to `DATABASE_URL` |
| `npm run hash-password -- "…"` | Create `ADMIN_PASSWORD_HASH` |

## Documentation

- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md): environment variables, database, Vercel, rollback, backups
- [`docs/HANDOVER.md`](docs/HANDOVER.md): ownership checklist, managing enquiries, editing content, Search Console, GA4
- [`docs/REPORT.md`](docs/REPORT.md): final development report and requirement status

## Content rules

Only verified clinic information is published. Do not add invented qualifications,
statistics, reviews, ratings, stock photos of people, or guessed map coordinates.
Clinic facts live in `lib/site.ts`, `lib/services.ts`, `lib/gallery.ts` and `lib/reviews.ts`.
