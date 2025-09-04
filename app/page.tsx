import Hero from "../components/Hero";
import TiltCard from "../components/TiltCard";
import { caseStudies } from "../lib/caseStudies";

export default function HomePage() {
    return (
        <>
            <Hero />

            {/* Case Studies Section */}
            <section id="case-studies" className="py-20 md:py-28">
                <div className="container">
                    <div className="mx-auto max-w-4xl text-center">
                        <h2 className="font-sans text-3xl font-bold text-white-90 md:text-4xl">
                            Selected Case Studies
                        </h2>
                        <p className="mt-4 font-sans text-lg text-white/90 leading-relaxed md:text-xl">
                            High-impact projects demonstrating precision in
                            complex problem-solving, from secure voting systems
                            to global enterprise tools.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:gap-12">
                        {caseStudies.map((c) => (
                            <TiltCard
                                key={c.slug}
                                title={c.title}
                                summary={c.summary}
                                href={`/case-studies/${c.slug}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Brief About Section */}
            <section className="py-20 md:py-28 bg-white/90 backdrop-blur">
                <div className="container">
                    <div className="mx-auto max-w-3xl text-center text-slate-900">
                        <h2 className="font-sans text-3xl font-bold md:text-4xl">
                            I design invisible systems that empower people.
                        </h2>
                        <p className="mt-6 font-sans text-lg text-gray-800 leading-relaxed md:text-xl">
                            I’m Wes Piper, a senior UI engineer who builds
                            high-stakes interfaces and scalable design systems,
                            from secure election software to enterprise
                            platforms and AI-driven tools. I believe{" "}
                            <strong>
                                the frontend is where engineering meets human
                                agency
                            </strong>
                            .
                        </p>

                        {/* Added some personality and warmth */}
                        <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-700">
                            <div className="flex items-center gap-2">
                                <span className="text-secondary">✦</span>
                                <span className="font-medium">
                                    10+ Years Experience
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-amber">✦</span>
                                <span className="font-medium">
                                    50,000+ Users Impacted
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-secondary">✦</span>
                                <span className="font-medium">
                                    AI & Frontend Focused
                                </span>
                            </div>
                        </div>

                        <div className="mt-10 flex justify-center">
                            <a
                                href="/about"
                                className="inline-flex items-center rounded-2xl border-2 border-secondary px-8 py-4 font-semibold text-secondary transition-all duration-200 hover:bg-secondary hover:text-white hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                            >
                                Learn More About My Work
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
