export type CaseStudy = {
  slug: string
  title: string
  subtitle?: string
  summary: string
  sections: {
    context: string
    challenge: string
    solution: string
    impact: string
  }
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'electionguard',
    title: 'ElectionGuard (Microsoft Partnership)',
    subtitle: 'Designing Democracy: Building a Secure, Accessible Voting Interface',
    summary:
      'Secure, accessible voting interface meeting federal standards and enabling verified pilot programs.',
    sections: {
      context:
        'Elections are among the most high-stakes environments for UI design. Microsoft’s ElectionGuard project required interfaces that were both bulletproof secure and universally accessible, meeting federal standards and ensuring every citizen could participate.',
      challenge:
        'As Lead Frontend Engineer, I was responsible for architecting the voting interface: it had to be intuitive for voters of all abilities, while resilient against errors and misuse.',
      solution: [
        'Designed fail-safe UI patterns that prevented common ballot mistakes.',
        'Implemented accessibility-first design, ensuring compliance with Section 508 and WCAG standards.',
        'Built the frontend in React + TypeScript, collaborating with state officials, auditors, and Microsoft engineers.',
        'Applied invisible design philosophy: if voters noticed the interface, it meant we had failed.',
      ].join('\n'),
      impact:
        'The result was a secure, accessible system that passed audits and was adopted in pilot programs across the U.S. It reinforced my belief that good design is invisible but indispensable.',
    },
  },
  {
    slug: 'pbs-distribution-pim',
    title: 'PBS Distribution — Product Information Management (PIM)',
    subtitle: 'From Chaos to Clarity: Architecting a Unified Enterprise System',
    summary:
      'Unified PIM built from scratch to support 100+ staff with consistent, reliable operations.',
    sections: {
      context:
        'PBS Distribution managed hundreds of thousands of products across fragmented tools, slowing workflows and introducing errors. A unified PIM system was critical.',
      challenge:
        'As the sole UI engineer, I was tasked with building the system from scratch — creating a scalable frontend architecture that could support 100+ staff across departments.',
      solution: [
        'Architected a modular component library & design system.',
        'Consolidated six disparate data sources into a single source of truth.',
        'Built complex cross-entity search & relationship filtering.',
        'Led code reviews, mentored peers, and created developer-friendly extensibility.',
      ].join('\n'),
      impact:
        'The platform is now used daily by 100+ staff, improving efficiency and accuracy across departments, and showcasing my leadership through designing infrastructure that empowers others.',
    },
  },
  {
    slug: 'foreign-policy',
    title: 'Foreign Policy — Digital Engagement Platform',
    subtitle: 'Designing for Growth: Subscriptions, Retention, and Performance',
    summary:
      'Subscription and engagement uplift via rebuilt flows, accessibility, and performance work.',
    sections: {
      context:
        'Foreign Policy needed to modernize its digital presence to increase subscriptions and engagement with its global readership.',
      challenge:
        'As part of a flat dev team, I took leadership on frontend initiatives to rebuild the subscription flow, optimize performance, and make content more engaging.',
      solution: [
        'Rebuilt subscription services in React + Angular.',
        'Redesigned onboarding using A/B testing + data-driven UX.',
        'Drove accessibility compliance (WCAG 2.1 AA/AAA).',
        'Optimized global performance with lazy loading + CDN distribution.',
        'Mentored peers on frontend best practices and modern tooling.',
      ].join('\n'),
      impact:
        'The result: a 40% increase in subscriptions, 25% higher retention, and 35% faster performance — proof that invisible design can deliver visible business impact.',
    },
  },
  {
    slug: 'signal-box',
    title: 'Signal Box — AI Orchestration Engine',
    subtitle: 'Coordinating AI Agents with Reliability and Consensus',
    summary:
      'Research prototype for multi-agent orchestration emphasizing consensus, reliability, and auditability.',
    sections: {
      context:
        'As AI agents proliferate, orchestrating them into reliable, collaborative systems is a major challenge. Single-agent pipelines fail in correctness, resilience, and explainability.',
      challenge:
        'I founded Signal Box to explore multi-agent orchestration with a focus on quality-first, reality-first operation — not simulations, but real-world calls and consensus.',
      solution: [
        'Designed a core orchestration engine with: 5-factor confidence evaluation; Byzantine fault-tolerant team protocols; Bayesian consensus with proofs; reliability patterns (circuit breakers, adaptive timeouts).',
        'Built a modular pipeline for flexible adoption.',
        'Focused on correctness + auditability over raw speed.',
      ].join('\n'),
      impact:
        'The result: a functioning research prototype published on GitHub/PyPI, demonstrating new paradigms for trustworthy AI orchestration and positioning as a testbed for future low-latency local models.',
    },
  },
  {
    slug: 'scribe-tree-writer',
    title: 'Scribe Tree Writer — AI as Thinking Partner',
    subtitle: 'Transforming AI from Answer Machine to Socratic Partner',
    summary:
      'Prototype enforcing Socratic, bounded enhancement to strengthen thinking rather than replace it.',
    sections: {
      context:
        'AI tools like ChatGPT risk creating an illusion of knowledge — polished outputs that weaken critical thinking. Educators and students face a hidden crisis: over-reliance leading to dependency.',
      challenge:
        'I designed Scribe Tree Writer to test a new philosophy: Bounded Enhancement for Learning. The system constrains AI into being a Socratic partner, guiding thought instead of replacing it.',
      solution: [
        'Architected a full-stack prototype (React, TypeScript, Python, PostgreSQL).',
        'Designed AI responses to ask questions, not give answers.',
        'Introduced reflection gates: students must articulate thinking before receiving guidance.',
        'Built adaptive levels of support — deeper reflection unlocked more nuanced questioning.',
        'Made learning visible by logging intellectual growth, not just outputs.',
      ].join('\n'),
      impact:
        'The result: a working model for AI that strengthens, not weakens, human cognition. It attracted educator interest for pilot studies and was published as an open framework for collaboration.',
    },
  },
]

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((c) => c.slug === slug) || null
}

export function getAllCaseStudies() {
  return caseStudies
}
