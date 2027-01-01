# ZENVAYR Portfolio — Testing Report

Date: 2027-01-01. Environment: Node.js 24.22.1, npm 10.9.4, local
production build (`next build` + `next start` on port 3100).
Only actual measured results are reported.

## Static checks

| Check | Command | Result |
| --- | --- | --- |
| TypeScript | `npx tsc --noEmit` | Pass, 0 errors |
| Lint | `npm run lint` | Pass, 0 errors / 0 warnings |
| Unit tests | `npm test` | 7 pass, 0 fail |
| Production build | `npm run build` | Pass — `/` static, `/api/health` + `/api/inquiries` dynamic, `/robots.txt` + `/sitemap.xml` static |
| Prisma schema | `npx prisma validate` | Valid |
| Prisma client | `npx prisma generate` | Generated to `src/generated/prisma` |

Unit tests (`tests/inquiry.test.mjs`, Node test runner) cover: valid
inquiry + trimming, optional company, invalid email field error, unknown
service/budget/timeline rejection, short name/description rejection, all
6 services accepted, project status labels/live URLs/gallery/features.

> Local install note: this sandbox's network resets Prisma's engine
> download, so dependencies were installed with `--ignore-scripts` and
> `prisma generate` was run with `PRISMA_SCHEMA_ENGINE_BINARY` pointing at
> the identical same-version engine already present locally. On a normal
> network (and on Vercel) plain `npm install` / `npm run build` works
> without these workarounds.

## API tests (production server, no DATABASE_URL configured)

| Case | Expected | Actual |
| --- | --- | --- |
| `GET /` | 200 | 200, 50,558 B HTML, ~0.05 s local |
| `GET /api/health` | ok + config flags | `{"status":"ok","databaseConfigured":false,"emailConfigured":false}` |
| Valid inquiry, DB unconfigured | Honest 503, no fake success | 503 with clear error message |
| Invalid fields | 422 + per-field errors | 422 with fieldErrors for name/email/service/budget/timeline/description |
| Honeypot filled | Rejected, nothing saved | 400 `{"received":false}` |
| Cross-site POST | 403 | 403 |
| Malformed JSON | 400 | 400 |
| Oversized body (>16 KB) | 413 | 413 |
| 6th request in 10 min (same IP) | 429 + Retry-After | 429, `Retry-After: 600` |

## Database

- No local PostgreSQL/Docker was available, and no Neon project was
  created (awaiting owner approval), so a live Prisma save against Neon
  is **not yet verified**.
- The hand-written migration SQL
  (`prisma/migrations/20270101000000_init/migration.sql`) was executed
  against an embedded PostgreSQL (PGlite) and a representative inquiry
  row was inserted and read back successfully — the SQL is valid.
- Remaining step: set `DATABASE_URL`/`DIRECT_URL`, run
  `npm run db:migrate`, submit the form, confirm the row (README steps).

## Browser / responsive checks

Headless Chromium (sandboxed) against the local production server,
requests bridged through Node because the sandbox browser cannot reach
localhost directly.

- **Horizontal overflow: none** at 320, 375, 390, 430, 768, 1024, 1280,
  1440 and 1920 px (`scrollWidth == innerWidth` at every width).
- Grid → list view toggle works; list rows render.
- Project dialog opens (VÉLUNE), gallery next changes caption
  "Winter campaign" → "Interactive summer lookbook" (2/4), thumbnails
  and prev/next present.
- "Start a similar project" closes the dialog, preselects
  "AI and Automation" and prefills the description in the contact form.
- Empty form submit shows 4 field errors (name, email, budget, timeline;
  service/description were prefilled).
- Valid submit with no database shows the honest 503 error in the UI and
  **no success state**.
- Services accordion expands (AI and Automation, `aria-expanded=true`).
- Mobile (390 px) hamburger opens the menu; nav links work.
- Only console error: the expected 503 response from the inquiry API
  during the no-database submit test.
- Screenshots reviewed visually (desktop hero/work-list/dialog/services/
  contact/full-page; mobile hero/menu/work/full-page) in `screenshots/`.
  Two issues found and fixed during review: hero artwork transform
  clipping on desktop, and the "(optional)" label wrap in the form.

## SEO checks

- Title, description, canonical, Open Graph (incl. ribbon image) and
  Twitter card tags present in served HTML.
- Organization JSON-LD present (GitHub as the only `sameAs`).
- `/robots.txt` and `/sitemap.xml` served; they use
  `NEXT_PUBLIC_SITE_URL` (localhost placeholder until production domain
  is set).

## Not verified / honest gaps

- Live Neon database save and Resend email delivery — need owner
  credentials/configuration (see README "Remaining external
  configuration").
- Lighthouse scores were **not measured** in this environment; no score
  is claimed. The page is statically prerendered with optimized images
  and local fonts, but a 90+ claim requires a real Lighthouse run after
  deployment.
- Real-device testing (physical phones/tablets) not done; responsive
  behaviour was verified in headless Chromium at the widths above.
- Screen-reader testing not done; semantics/ARIA were implemented and
  keyboard paths (dialog arrows, Escape, focus outlines, skip link)
  are in place.

## Live deployment verification (2027-01-01)

- Neon free project `zenvayr-portfolio` (aws-ap-southeast-1) created;
  migration `20270101000000_init` applied via Neon HTTPS SQL (sandbox direct
  TLS to Postgres was blocked; `prisma migrate deploy` failed P1011 locally),
  recorded in `_prisma_migrations`; `inquiries` table verified, 0 rows.
- Vercel Hobby project created with env `DATABASE_URL`/`DIRECT_URL`/
  `NEXT_PUBLIC_SITE_URL`; production deployment
  `dpl_E1Go7wPFqBGRKzLJ6EQMLKQW1JTP` READY,
  https://zenvayr-portfolio.vercel.app
- Live: `/` 200 (50,955 B, hero/work/contact markers present),
  `/api/health` 200 `databaseConfigured:true, emailConfigured:false`,
  `/sitemap.xml` 200, `/robots.txt` 200, ribbon/forma/winter/concert images
  200, favicon 200.
- Real test inquiry via live API: HTTP 201 with id, row confirmed in Neon,
  then deleted; 0 rows remain.
- GitHub repo creation via connector failed (org 404 — personal account;
  account 403 integration). Repo does not exist yet; website creation +
  App installation + snapshot push still pending. Binary assets therefore
  also not in GitHub (see README open item).
- Live mobile screenshot not captured (headless Chrome blocked on VM);
  live visual check by owner still owed. $0 spent.
