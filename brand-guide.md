# Wesley Piper — Mini Brand Guide

## Mission

To craft interfaces that make complex systems clear, usable, and trusted.
I build technology that balances rigor with human-centered design — whether it’s securing democratic processes, scaling enterprise systems, or exploring how AI can support cognition. My mission is to demonstrate that _frontend excellence is not decoration — it’s critical infrastructure_.

## Vision

To be recognized as an engineer who:

-   **Delivers at 0→1** — taking ambitious, high-stakes projects from idea to adoption.
-   **Elevates the user interface** as the key differentiator in complex products, from enterprise platforms to AI-driven tools.
-   **Bridges frontier technology and human experience** — shaping how people interact with AI, data, and systems that impact the physical and digital world.
-   **Builds with clarity and trust** — ensuring interfaces are accessible, performant, and verifiable, especially where it matters most.

## Core Brand Pillars

1. Proof-Driven Excellence — measurable results (e.g., +40% subscriptions, 50k employee adoption, secure voting pilots).
2. 0→1 Builder — not afraid of ambiguity; thrive on turning blank-slate projects into real systems.
3. UI as Infrastructure — usability and trust are just as mission-critical as backend reliability.
4. Curiosity at the Edge — active exploration of AI, multimodal systems, and future-facing ideas (Scribe Tree, landscape AI).

## How to Apply This Across the Site

-   **Landing Page Hero** → should state the mission clearly, e.g.:
    “I design and build high-stakes interfaces that transform complex systems into tools people trust.”
-   **Case Studies** → each one ties back to a pillar (ElectionGuard = Trust, Kiewit = 0→1, Foreign Policy = Proof of impact, PBSd = UI as infrastructure, Scribe Tree = Curiosity).
-   **Visual Identity** → use the blueprint grid, clean typography, and diagrams to echo the “engineering clarity” theme.
-   **Voice** → concise, confident, proof-driven (numbers, impact), with just enough humanity to avoid feeling sterile.

## Identity

-   **Essence:** Precision. Clarity. Engineering-grade UI.
-   **Voice:** Minimal, confident, human. Avoid hype. Show proof.

## Palette

-   **Deep Navy** `#0A192F` — primary background / headings
-   **Electric Blue** `#3B82F6` — primary accents / links / CTAs
-   **Amber** `#FBBF24` — highlight accents / badges
-   **Slate** `#64748B` — secondary text
-   **Light Gray** `#F3F4F6` — panels & dividers
-   **White** `#FFFFFF` — content surfaces

## Typography

-   **Headings:** Inter, Weight 600–800
-   **Body:** Source Serif Pro, Weight 400–600
-   **Optional Mono:** JetBrains Mono for code snippets

## Spacing & Radius

-   **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64
-   **Radii:** 8 for UI elements; 16–24 for cards/hero
-   **Shadows:** soft, subtle (avoid heavy drop shadows)

## Motion

-   Use micro-animations only; 150–250ms ease-in-out
-   Fade/slide on in-view; hover transitions on cards/links

## Component Guidance

-   **Nav:** simple text links; underline on hover
-   **Buttons:** solid Electric Blue; focus-visible ring; radius 12–16
-   **Cards:** white surfaces on Deep Navy or Light Gray backgrounds
-   **Charts/Diagrams:** use navy/blue/amber accents; keep labels clear

## Accessibility

-   Maintain 4.5:1 contrast for body text
-   Keyboard focus visible; skip-to-content link
-   Provide alt text for all images

## Tailwind Snippet (palette)

```ts
// tailwind.config.ts
export default {
    theme: {
        extend: {
            colors: {
                navy: "#0A192F",
                blue: "#3B82F6",
                amber: "#FBBF24",
                slate: "#64748B",
                graylight: "#F3F4F6",
                white: "#FFFFFF",
            },
            borderRadius: {
                xl: "1rem",
                "2xl": "1.25rem",
            },
        },
    },
};
```
