export const metadata = { title: "About" };

export default function AboutPage() {
    return (
        <section className="container mx-auto my-12 md:my-20 max-w-3xl px-6 py-20 md:py-28 rounded-xl md:rounded-2xl backdrop-blur bg-white-90">
            <header className="mb-8">
                <h1
                    id="about-heading"
                    className="text-4xl md:text-5xl font-bold text-primary mb-6"
                >
                    About
                </h1>
                <p className="text-xl md:text-2xl leading-relaxed text-primary font-medium">
                    I&apos;m a senior UI engineer who builds high-stakes
                    interfaces and scalable design systems. From secure election
                    software to enterprise platforms and AI-driven tools, I make
                    complexity disappear so people can do their best work.
                </p>
            </header>

            <article className="prose prose-slate max-w-none">
                <p className="text-lg leading-relaxed text-primary mb-6">
                    For over a decade, I&apos;ve designed and shipped user
                    interfaces where correctness, clarity, and performance are
                    non-negotiable. My path runs from{" "}
                    <strong className="font-semibold text-primary">
                        secure voting systems with Microsoft (ElectionGuard)
                    </strong>{" "}
                    to architecting an{" "}
                    <strong className="font-semibold text-primary">
                        enterprise Product Information Management platform at
                        PBS Distribution
                    </strong>
                    , to rebuilding a digital subscription experience at Foreign
                    Policy that drove{" "}
                    <strong className="font-semibold text-primary">
                        +40% conversions, +25% retention, and 35% faster
                        performance
                    </strong>
                    . Across every project, the goal is constant:{" "}
                    <em className="italic text-primary">
                        empower people through invisible design
                    </em>
                    .
                </p>

                <blockquote
                    cite="https://en.wikipedia.org/wiki/Don_Norman"
                    className="border-l-4 border-primary pl-6 py-4 my-8 rounded-r-lg"
                >
                    <p className="text-lg italic text-primary mt-0 mb-4">
                        Good design is actually a lot harder to notice than poor
                        design, in part because good designs fit our needs so
                        well that the design is invisible, serving us without
                        drawing attention to itself.
                    </p>
                    <footer className="text-sm text-primary">
                        — Donald A. Norman,{" "}
                        <cite className="not-italic font-medium">
                            The Design of Everyday Things
                        </cite>
                    </footer>
                </blockquote>

                <p className="text-lg leading-relaxed text-primary mb-6">
                    That idea shapes how I lead. I prefer leadership that&apos;s
                    felt rather than seen: architecture that lowers cognitive
                    load, patterns that make teams faster, and design systems
                    that raise the floor for every contributor. At PBS
                    Distribution, I created a modular frontend and component
                    library so developers of any experience level could
                    contribute confidently, consolidating six data sources into
                    a single, coherent system. At Foreign Policy, in a flat
                    team, I led initiatives and mentored peers on modern
                    frontend practices, accessibility, and data-driven UX.
                </p>

                <p className="text-lg leading-relaxed text-primary mb-6">
                    I&apos;m equally motivated by the frontier where UI meets
                    AI. My research projects push on that edge:{" "}
                    <strong className="font-semibold text-primary">
                        Signal Box
                    </strong>
                    , an orchestration engine for multi-agent collaboration
                    focused on reliability and consensus; and{" "}
                    <strong className="font-semibold text-primary">
                        Scribe Tree Writer
                    </strong>
                    , which reframes AI as a Socratic thinking partner rather
                    than an answer machine. Both explore a principle I care
                    about: technology should{" "}
                    <em className="italic text-primary">amplify</em> human
                    judgment, not replace it.
                </p>

                <section aria-labelledby="principles-heading" className="my-4">
                    <h2
                        id="principles-heading"
                        className="text-2xl md:text-3xl font-semibold text-primary mb-6"
                    >
                        Principles I Build By
                    </h2>
                    <ul className="space-y-4">
                        <li className="flex flex-col sm:flex-row sm:items-start">
                            <strong className="font-semibold text-primary sm:w-48 flex-shrink-0">
                                Invisible strength:
                            </strong>
                            <span className="text-primary sm:ml-4">
                                Systems should feel obvious to use and hard to
                                misuse.
                            </span>
                        </li>
                        <li className="flex flex-col sm:flex-row sm:items-start">
                            <strong className="font-semibold text-primary sm:w-48 flex-shrink-0">
                                Design systems first:
                            </strong>
                            <span className="text-primary sm:ml-4">
                                Reusable, documented components scale teams and
                                quality.
                            </span>
                        </li>
                        <li className="flex flex-col sm:flex-row sm:items-start">
                            <strong className="font-semibold text-primary sm:w-48 flex-shrink-0">
                                Accessibility as a baseline:
                            </strong>
                            <span className="text-primary sm:ml-4">
                                WCAG-driven habits, not afterthoughts.
                            </span>
                        </li>
                        <li className="flex flex-col sm:flex-row sm:items-start">
                            <strong className="font-semibold text-primary sm:w-48 flex-shrink-0">
                                Evidence over ego:
                            </strong>
                            <span className="text-primary sm:ml-4">
                                A/B tests, performance budgets, and measurable
                                outcomes.
                            </span>
                        </li>
                        <li className="flex flex-col sm:flex-row sm:items-start">
                            <strong className="font-semibold text-primary sm:w-48 flex-shrink-0">
                                Human agency:
                            </strong>
                            <span className="text-primary sm:ml-4">
                                The frontend is where engineering meets people,
                                treat it with care.
                            </span>
                        </li>
                    </ul>
                </section>

                <section aria-labelledby="now-heading" className="my-12">
                    <h2
                        id="now-heading"
                        className="text-2xl md:text-3xl font-semibold text-primary mb-6"
                    >
                        Now
                    </h2>
                    <p className="text-lg leading-relaxed text-primary">
                        I&apos;m refining large-scale UI architecture, advancing
                        design systems, and exploring practical AI-assisted
                        workflows that keep humans in control. If you&apos;re
                        building something ambitious, especially where
                        correctness, clarity, and velocity all matter, I&apos;d
                        love to help make it feel effortless.
                    </p>
                </section>
            </article>
        </section>
    );
}
