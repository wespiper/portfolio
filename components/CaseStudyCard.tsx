"use client";
import Link from "next/link";
import { motion } from "framer-motion";

type Props = {
    title: string;
    summary: string;
    href: string;
    index?: number;
};

export default function CaseStudyCard({
    title,
    summary,
    href,
    index = 0,
}: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.21, 0.47, 0.32, 0.98],
            }}
        >
            <Link
                href={href}
                className="group relative block overflow-hidden rounded-2xl border border-lightgray/50 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-secondary/30"
            >
                {/* Subtle accent line */}
                <div className="absolute top-0 left-0 h-1 w-16 bg-gradient-to-r from-secondary to-accent transition-all duration-300 group-hover:w-24" />

                {/* Content */}
                <div className="relative">
                    <h3 className="font-sans text-xl font-bold text-primary transition-colors group-hover:text-secondary">
                        {title}
                    </h3>

                    <p className="mt-4 font-sans text-white/90 leading-relaxed">
                        {summary}
                    </p>

                    {/* Enhanced CTA */}
                    <div className="mt-6 flex items-center text-sm font-medium text-secondary transition-all duration-200 group-hover:translate-x-1">
                        <span>Read case study</span>
                        <svg
                            className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                        </svg>
                    </div>
                </div>

                {/* Subtle background pattern on hover */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-[0.01]">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `
              linear-gradient(to right, #3B82F6 1px, transparent 1px),
              linear-gradient(to bottom, #3B82F6 1px, transparent 1px)
            `,
                            backgroundSize: "24px 24px",
                        }}
                    />
                </div>
            </Link>
        </motion.div>
    );
}
