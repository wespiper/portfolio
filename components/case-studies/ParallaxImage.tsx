"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import React, { useRef } from "react";

export default function ParallaxImage({
    src,
    alt,
    height = 720,
    width = 1280,
}: {
    src: string;
    alt: string;
    height?: number;
    width?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

    return (
        <div
            ref={ref}
            className="overflow-hidden rounded-2xl border border-lightgray/70 bg-transparent shadow-sm backdrop-blur"
        >
            <motion.div style={{ y }}>
                <Image
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    style={{ width: "100%", height: "auto" }}
                />
            </motion.div>
        </div>
    );
}
