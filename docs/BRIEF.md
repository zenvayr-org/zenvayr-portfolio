# ZENVAYR Portfolio — Brief Summary

Source of truth: the full brief supplied by Muhammad Humayun on 2027-01-01,
with the attached approved design source (`Zenvayr-Portfolio-Source.zip`,
preserved in `~/workspace/zenvayr/portfolio-source-backup/`).

## Company
- ZENVAYR — Software Development & Artificial Intelligence, Pakistan.
- Four-founder company; target: international clients, startups, SMEs, enterprises.
- Tagline: "Intelligent Software. Smarter Businesses."
- No invented founder names, photos, certifications, awards, statistics,
  testimonials, or client claims. Portfolio projects are presented honestly
  as concept/portfolio demos, not completed client projects.

## Stack (migrated from Vinext/Vite/Cloudflare/D1)
Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion,
Lucide React; Next.js Route Handlers, Prisma, PostgreSQL (Neon-ready),
Zod, Resend (optional, env-configured). Deployment target: Vercel + GitHub
— **not deployed or pushed without explicit approval**.

## Design (preserved from approved source)
Premium, minimal, modern. Colors: `#164EFB`, `#FFFFFF`, `#0B0C10`,
`#505662`, `#E2E4EA`, dark `#0B0E16`. DM Sans local fonts. Original 3D blue
glass ribbon logo and project images reused as supplied — not regenerated.
Rounded pill buttons, generous whitespace, restrained animation,
`prefers-reduced-motion` support.

## Sections
Sticky blurred nav (Home/Work/Services/About, Start a project, mobile
hamburger, active-section highlight) → two-column hero with exact approved
copy and floating/mouse-responsive ribbon → Selected Work with grid/list
toggle, project dialog galleries (Forma Architecture, VÉLUNE, VENTORA with
honest status, features, verified stack, live links) → 6-service accordion
→ About (four founders, Pakistan, no invented details) → dark contact
section "What do you want to build?" (name/email/company/service/budget/
timeline/description; client+server Zod validation, honeypot, rate limit,
success only after DB save, honest 503 when DB unconfigured, optional
Resend notification) → footer (verified GitHub only, no LinkedIn,
dynamic year, back to top).

## Quality bars
Responsive 320–1920px with no horizontal overflow; SEO metadata, Open
Graph, sitemap, robots, Organization JSON-LD; semantic HTML, keyboard
accessibility, optimized lazy images, local font. Lighthouse 90+ targeted
where practical — actual measured scores only.
