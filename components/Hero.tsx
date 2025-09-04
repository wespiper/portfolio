"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative overflow-hidden">
            <div className="relative container py-20 md:py-28 lg:py-32 text-center flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.8,
                        ease: [0.21, 0.47, 0.32, 0.98],
                    }}
                    className="mx-auto max-w-3xl"
                >
                    {/* Typographic title using Source Sans 3 */}
                    <div className="mx-auto max-w-4xl text-center">
                        <h1 className="font-sans font-semibold text-white-90 text-5xl md:text-7xl tracking-tight leading-[0.95]">
                            Wes Piper
                        </h1>
                        <h2 className="font-sans font-semibold text-white-90 text-2xl md:text-4xl mt-2">
                            Frontend Engineer
                        </h2>
                        <p className="mt-5 max-w-2xl font-sans font-medium text-lg leading-relaxed text-white-90 md:text-xl">
                            Building high‑stakes UIs & AI‑driven tools.
                        </p>
                    </div>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6"
                    >
                        <Link
                            href="#case-studies"
                            className="font-sans font-semibold text-white-90 inline-flex items-center justify-center rounded-xl border border-white-90 px-6 py-3 transition-colors duration-200 hover:border-white-90 hover:bg-white-90 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                        >
                            View Case Studies
                        </Link>
                        <Link
                            download
                            href="/assets/Wesley_Piper_July_2025.pdf"
                            className="font-sans font-semibold text-white-90 inline-flex items-center justify-center rounded-xl border border-white-90 px-6 py-3 transition-colors duration-200 hover:border-white-90 hover:bg-white-90 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                        >
                            Download Resume
                        </Link>
                    </motion.div>
                    {/* Small personality badge */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="mt-6 inline-flex items-center gap-2 rounded-full border border-lightgray bg-white px-3 py-1 text-xs text-slate-900 backdrop-blur"
                    >
                        <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-secondary" />
                        Shipping high‑quality UI, thoughtfully
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
