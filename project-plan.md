# Portfolio Site Project Plan

Perfect — let's do this in three layers:
1. Deep Handoff Document (technical + content plan for portfolio site)
2. Brand Guide (colors, typography, voice, design principles) 
3. Visual Artifact Concepts (diagrams, UI mockups, accents)

This way you'll have a roadmap that keeps implementation fast but polished — no over-engineering, but with enough craft to impress a team like P-1 AI.

---

## 1. 🛠️ Portfolio Site Handoff Document

### Tech Stack
- **Framework**: Next.js (fast, supports static export, SEO friendly)
- **Styling**: Tailwind CSS (rapid development, clean defaults)
- **Deployment**: Vercel (1-click deployment, free SSL, preview links)
- **Fonts**: Google Fonts (Inter + Source Serif Pro)

### Project Structure

```
/portfolio
├─ /pages
│  ├─ index.tsx              // landing page
│  ├─ about.tsx              // about/values
│  ├─ case-studies/
│  │  ├─ electionguard.tsx
│  │  ├─ kiewit.tsx
│  │  ├─ foreign-policy.tsx
│  │  ├─ pbsd.tsx
│  │  └─ scribe-tree.tsx
│  └─ experiments.tsx        // optional sandbox projects
├─ /components
│  ├─ Layout.tsx             // nav + footer shell
│  ├─ CaseStudyCard.tsx      // summary view
│  ├─ Hero.tsx               // landing hero
│  └─ ContactForm.tsx        // optional
├─ /public
│  └─ images/                // screenshots, logos
└─ tailwind.config.js
```

### Page Content Plan

#### Landing Page
- **Hero statement**: "Wesley Piper — Frontend Engineer | Building high-stakes UIs & AI-driven tools"
- Featured case studies (cards linking to detail pages)
- **Call to action**: "Download Resume" + links (GitHub, LinkedIn)

#### About Page
- Short bio (career + AI research interests)
- Headshot / personal touch
- Highlight belief in UI excellence as critical to adoption

#### Case Studies
- Each project gets its own page (use the drafts we wrote)
- **Layout**: Title → Context → Challenge → Solution → Impact → Screenshots/visuals

#### Experiments Page (optional)
- Sandbox of personal AI projects (Scribe Tree, landscape AI idea)
- Shows curiosity + forward-thinking without needing polish

#### Global Layout
- **Clean nav**: [Home] [Case Studies] [About] [Experiments]
- Footer with email + links

### Implementation Priorities
1. Stand up Next.js + Tailwind boilerplate
2. Build global layout shell (Layout.tsx)
3. Implement Landing + Case Study pages
4. Add visuals/screenshots
5. Polish with motion/animations (Framer Motion)
6. Deploy to Vercel → connect custom domain

---

## 2. 🎨 Brand Guide

### Brand Identity
- **Core message**: Precision, clarity, excellence
- **Tone**: Minimalist, professional, human
- **Visual style**: Crisp lines, whitespace, typography-driven design

### Colors
- **Primary**: Deep Navy `#0A192F` (trust, authority)
- **Secondary**: Electric Blue `#3B82F6` (innovation, energy)
- **Accent**: Amber `#FBBF24` (focus, highlights)
- **Neutrals**:
  - White `#FFFFFF`
  - Light Gray `#F3F4F6`
  - Slate `#64748B`

*(This echoes an "industrial intelligence" vibe — aligns with AI + engineering.)*

### Typography
- **Headings**: Inter (sans-serif, modern, clean)
- **Body**: Source Serif Pro (serif, adds sophistication + readability)
- **Code/Labels**: JetBrains Mono (optional, gives technical polish)

### Design Principles
1. **Whitespace over clutter** — everything should feel breathable
2. **Typographic hierarchy** — large headings, clean body text
3. **Proof-driven visuals** — screenshots, numbers, diagrams > filler stock images
4. **Motion sparingly** — fade/slide transitions only where it enhances comprehension

---

## 3. 🖼️ Visual Artifact Concepts

To make the site feel crafted, here are visuals we can generate or design to complement case studies:

### For Case Studies
- **ElectionGuard** → Diagram showing secure vote flow (UI → verification → tally)
- **Kiewit Intranet** → World map visualization with nodes representing 50,000 users
- **Foreign Policy** → Before/after subscription funnel graph (+40%, +25%)
- **PBS PIM** → Entity-relationship diagram (Products ↔ Items ↔ Titles)
- **Scribe Tree** → Socratic dialogue mockup (AI asking questions, not giving answers)

### For Site Accents
- Abstract geometric illustrations (grids, nodes, connections) using brand colors
- Subtle background textures (blueprint grid pattern, architectural sketches)
- Personal logo/mark → stylized "WP" monogram in the brand palette

### Deliverables
- Simple SVG diagrams (lightweight, responsive)
- Screenshots of real work (blur/redact sensitive info as needed)
- Optional animated accent: e.g., nodes connecting on page load

---

## ✅ Summary

With this, you'd have a clear runway: build the site in 7 days, with a consistent look & feel, backed by content and visuals that signal craftsmanship + proof of impact.

---

*Would you like me to start drafting the actual case study visuals (e.g., ER diagram for PBS, vote flow for ElectionGuard) as SVG/PNG assets so you can drop them into the site?*
