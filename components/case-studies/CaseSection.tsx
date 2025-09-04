"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import ParallaxImage from "./ParallaxImage";
import CaseMedia from "./CaseMedia";

type Props = {
    heading: string;
    body: string;
    imageSrc?: string;
    images?: string[];
    imageAlt?: string;
    reverse?: boolean;
    parallax?: boolean;
    hideMedia?: boolean;
};

export default function CaseSection({
    heading,
    body,
    imageSrc = "/images/placeholders/placeholder-16x9.svg",
    images,
    imageAlt = "",
    reverse = false,
    parallax = false,
    hideMedia = false,
}: Props) {
    const showMedia = !hideMedia && ((images && images.length > 0) || !!imageSrc);
    return (
        <section id={heading.toLowerCase()}>
            <div
                className={`panel rounded-2xl p-6 ${
                    showMedia ? "grid items-center gap-8 md:grid-cols-2" : ""
                } ${
                    reverse ? "md:[&>div:first-child]:order-2" : ""
                }`}
            >
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                    transition={{ duration: 0.5 }}
                >
                    <h3 className="font-sans text-xl font-bold text-primary md:text-2xl">
                        {heading}
                    </h3>
                    <p className="mt-3 text-primary leading-relaxed md:text-md whitespace-pre-line font-sans">
                        {body}
                    </p>
                </motion.div>
                {showMedia && (
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    {images && images.length > 0 ? (
                        <CaseMedia
                            sources={images}
                            alt={imageAlt}
                            parallax={parallax && images.length === 1}
                        />
                    ) : parallax ? (
                        <ParallaxImage src={imageSrc} alt={imageAlt} />
                    ) : (
                        <div className="group overflow-hidden rounded-2xl border border-lightgray/70 bg-white/60 shadow-sm backdrop-blur">
                            <Image
                                src={imageSrc}
                                alt={imageAlt}
                                width={1280}
                                height={720}
                                style={{ width: "100%", height: "auto" }}
                                className="transition-transform duration-500 will-change-transform group-hover:scale-[1.02]"
                            />
                        </div>
                    )}
                </motion.div>
                )}
            </div>
        </section>
    );
}
