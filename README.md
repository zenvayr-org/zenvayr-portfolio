# ZENVAYR Portfolio

Production-ready portfolio website for **ZENVAYR**, a four-founder software
development & AI studio based in Pakistan.

> Intelligent Software. Smarter Businesses.

Built from the approved ZENVAYR design source (original 3D ribbon logo,
DM Sans, project imagery preserved) and migrated from Vinext/Vite/
Cloudflare/D1 to a standalone, Vercel-ready full-stack Next.js app.

## Stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS,
  Framer Motion, Lucide React
- **Backend:** Next.js Route Handlers, Prisma ORM, PostgreSQL (Neon),
  Zod validation, Resend email notifications (optional)
- **Deployment:** Vercel + GitHub + Neon PostgreSQL

## Features

- Sticky blurred navigation with active-section highlighting and an
  accessible mobile menu
- Two-column hero with the original 3D ribbon logo (gentle float +
  mouse-responsive motion, `prefers-reduced-motion` respected)
- Selected Work with grid/list toggle and keyboard-accessible project
  dialogs: gallery with thumbnails and prev/next, key features, verified
  technology stack, live-site links, and "Start a similar project" that
  prefills the contact form
  - Forma Architecture — live portfolio project (concept demo)
  - VÉLUNE — AI fashion e-commerce product concept (live demo)
  - VENTORA — event ticketing portfolio platform (live demo)
- Six-service animated accordion (Web, Mobile, AI & Automation, UI/UX,
  API & Backend, Cloud & Database)
- About section — four founders, Pakistan, no invented details
- Dark contact section with a validated project-inquiry form
- SEO metadata, Open Graph, sitemap, robots, Organization structured data

## Contact form behaviour (honest by design)

- Client- and server-side Zod validation with per-field errors
- Honeypot spam protection and in-memory rate limiting
  (5 inquiries / 10 minutes / IP; see limitation below)
- **Success is only shown after the inquiry is actually saved** to
  PostgreSQL. If `DATABASE_URL` is not configured, the API returns `503`
  and the form shows a clear error — never a fake success.
- If Resend is configured, a notification email is sent after saving.
  Email failure never loses a saved inquiry.

## Local installation

Requirements: Node.js 20.9+ (22/24 recommended) and npm.

```bash
npm install
cp .env.example .env.local   # fill in values (see below)
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

Checks:

```bash
npm run typecheck
npm run lint
npm test
```

## Environment variables

See `.env.example`. Summary:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical URL, Open Graph, sitemap, robots |
| `DATABASE_URL` | For form saves | Neon pooled PostgreSQL connection string |
| `DIRECT_URL` | Optional | Neon direct connection string for migrations |
| `RESEND_API_KEY` | Optional | Resend API key for notification emails |
| `CONTACT_TO_EMAIL` | Optional | Inbox that receives inquiry notifications |
| `CONTACT_FROM_EMAIL` | Optional | Verified Resend sender address |

No business email addresses or secrets are hardcoded.

## Database configuration (Neon)

1. Create a Neon project and database (e.g. `zenvayr_portfolio`).
2. Copy the **pooled** connection string into `DATABASE_URL` and the
   **direct** connection string into `DIRECT_URL` (in `.env.local` locally,
   and in Vercel project settings for production).
3. Apply the migration:

   ```bash
   npm run db:migrate        # prisma migrate deploy
   ```

   The schema is in `prisma/schema.prisma`; the initial migration SQL is
   in `prisma/migrations/20270101000000_init/migration.sql` (single
   `inquiries` table).
4. Verify: open `/api/health` — `databaseConfigured` should be `true` —
   then submit the contact form and check the row with
   `npm run db:studio`.

## Vercel deployment

> Deploy only with the project owner's approval.

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project** and import the repository.
   Framework preset: **Next.js** (auto-detected). No build overrides
   needed — `npm run build` runs `prisma generate && next build`, and
   `postinstall` also generates the Prisma client.
3. Add the environment variables above in
   **Project → Settings → Environment Variables** (Production).
   Set `NEXT_PUBLIC_SITE_URL` to the final production URL/domain.
4. Run the database migration against Neon (step 3 above) before or
   immediately after the first deploy.
5. Deploy, then verify: homepage loads, `/api/health` reports the
   database configured, and a real form submission is saved.
6. Add the custom domain in **Project → Settings → Domains** when ready,
   and update `NEXT_PUBLIC_SITE_URL` to match.

## Project structure

```
src/
  app/
    layout.tsx          Metadata, local DM Sans, Organization JSON-LD
    page.tsx            Home page composition
    globals.css         Approved design system (Tailwind v4 + custom CSS)
    sitemap.ts robots.ts
    api/inquiries/      POST inquiry (validation, rate limit, save, notify)
    api/health/         Configuration health check (no secrets exposed)
    fonts/              DM Sans 400/700 (local, OFL)
  components/           Header, Hero, Work, Services, About, Contact, Footer
  lib/                  projects.ts, services.ts, inquiry.ts (Zod schema),
                        prisma.ts, rate-limit.ts, notify.ts, site.ts
prisma/                 schema.prisma + migrations
public/media/           Original logo + project images (as supplied)
tests/                  Node test-runner unit tests
docs/BRIEF.md           Brief summary
TESTING.md              Testing report (actual measured results)
screenshots/            Desktop + mobile screenshots
```

## Remaining external configuration

These need owner decisions/credentials and are intentionally **not** done:

1. **Neon database** — create project, set `DATABASE_URL`/`DIRECT_URL`,
   run `npm run db:migrate`. Until then the form returns an honest 503.
2. **Resend** — verify a sending domain, set `RESEND_API_KEY`,
   `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` for notification emails.
3. **Production domain + `NEXT_PUBLIC_SITE_URL`** — needed for correct
   canonical/Open Graph/sitemap URLs.
4. **Custom domain** — site runs on the Vercel URL below until a domain is approved and connected.
5. **LinkedIn / other socials** — only verified GitHub is shown; add
   others once URLs are confirmed.
6. **Rate limiting at scale** — the in-memory limiter is per server
   instance (serverless limitation). For a strict global limit, move it
   to a shared store such as Upstash Redis.
7. **Analytics** — none installed; add only with owner approval.

## Deployment status (2027-01-01)

- Neon PostgreSQL project `zenvayr-portfolio` (Singapore, free plan) created;
  initial migration applied, `inquiries` table verified.
- GitHub: https://github.com/zenvayr-org/zenvayr-portfolio — text source
  snapshot pushed from the local project (see binary-assets open item below).
- Vercel: Hobby (free) project `zenvayr-portfolio`, production deployment
  `dpl_E1Go7wPFqBGRKzLJ6EQMLKQW1JTP` READY at
  https://zenvayr-portfolio.vercel.app via inline file upload including
  binary assets (9 oversized images optimized in the deploy payload only;
  originals unchanged locally). Env set: `DATABASE_URL`, `DIRECT_URL`
  (sensitive), `NEXT_PUBLIC_SITE_URL`. No Resend keys yet.
- **Open item — binary assets in GitHub:** the GitHub snapshot push carries
  UTF-8 text only, so `public/media/*` images and the DM Sans font files in
  `src/app/fonts/` are present locally and in the Vercel deployment but not
  yet in the GitHub repository; the repo alone cannot reproduce the site
  until they are added via GitHub website upload or hosted-asset URLs.
  Screenshots under `screenshots/` are local deliverables, also not pushed.
