# Portfolio

A Next.js + Tailwind CSS portfolio site scaffold based on the project plan in `project-plan.md`.

## Getting Started

- Prereqs: Node 18+ and pnpm/yarn/npm.
- Install deps: `npm install` (or `yarn`, `pnpm i`).
- Run dev server: `npm run dev` and open http://localhost:3000
- Build for prod: `npm run build` then `npm start`

## Tech

- Next.js (Pages Router, TypeScript)
- Tailwind CSS (brand tokens configured in `tailwind.config.js`)
- Google Fonts via `next/font` (Inter, Source Serif 4)
- Framer Motion (subtle motion on hero)

## Structure

- `pages/` core routes (`index`, `about`, `experiments`, `case-studies/*`)
- `components/` shared UI (`Layout`, `Hero`, `CaseStudyCard`, optional `ContactForm`)
- `public/images/` asset placeholder
- `styles/globals.css` Tailwind entry + base styles

## Brand Setup

Brand colors and fonts reflect the plan:
- Colors: primary `#0A192F`, secondary `#3B82F6`, accent `#FBBF24`, neutrals.
- Fonts: Inter (sans) and Source Serif (serif), set in Tailwind and `next/font`.

## Next Steps

- Fill case study content with real copy and visuals.
- Add SVG diagrams and screenshots to `public/images` and pages.
- Replace email/social links in `components/Layout.tsx`.
- Optional: add Framer Motion transitions between routes.
- Deploy on Vercel: `vercel` (or connect repo in the Vercel dashboard).

## Notes

No packages are installed yet in this environment. Run an install locally before starting the dev server.
