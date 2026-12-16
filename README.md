# Regain Physiotherapy & Rehab — website

Patient-acquisition website for **Regain Physiotherapy & Rehab**, Parappana Agrahara, Bengaluru.
Built and maintained by Infinity Web & Apps.

- Next.js 16 (App Router), React 19 and TypeScript. Plain CSS, with no UI framework.
- Every page is pre-rendered as static HTML. There is no database or server code.
- The booking card in the homepage hero (and on /appointment) opens WhatsApp (+91 97896 01588) with the patient's request ready to
  send. Nothing is stored by the website.
- Motion graphics are hand-built CSS/SVG and respect `prefers-reduced-motion`.

## Quick start

```bash
npm ci
cp .env.example .env.local   # optional; see docs/DEPLOYMENT.md
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Develop, build, serve |
| `npm run lint` · `npm run typecheck` · `npm test` | Quality checks (unit tests) |
| `npm run test:e2e` | Browser end-to-end suite against `BASE_URL` |

## Documentation

- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md): environment variables, Vercel, release checklist, rollback
- [`docs/HANDOVER.md`](docs/HANDOVER.md): ownership checklist, how WhatsApp requests arrive, editing content, Search Console, GA4
- [`docs/REPORT.md`](docs/REPORT.md): final development report and requirement status

## Content rules

Only verified clinic information is published. Do not add invented qualifications,
statistics, reviews, ratings, stock photos of people, or guessed map coordinates.
Clinic facts live in `lib/site.ts`, `lib/services.ts`, `lib/gallery.ts` and `lib/reviews.ts`.
