"use client";
import Link from "next/link";
import React, { useRef, useState } from "react";

type Props = {
    title: string;
    summary: string;
    href: string;
};

export default function TiltCard({ title, summary, href }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const [style, setStyle] = useState<React.CSSProperties>({});

    const onMove = (e: React.MouseEvent) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotateX = (py - 0.5) * -4; // subtler
        const rotateY = (px - 0.5) * 4; // subtler
        setStyle({
            transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        });
    };

    const onLeave = () =>
        setStyle({
            transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
        });

    return (
        <Link href={href} className="block">
            <div
                ref={ref}
                onMouseMove={onMove}
                onMouseLeave={onLeave}
                style={style}
                className="group relative rounded-xl bg-white-90 backdrop-blur p-5 transition-transform will-change-transform"
            >
                <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-secondary/10 via-transparent to-accent/10 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100" />
                <h3 className="text-lg font-semibold text-primary group-hover:text-secondary">
                    {title}
                </h3>
                <p className="mt-2 text-primary">{summary}</p>
                <span className="mt-3 inline-block text-sm text-secondary">
                    Read case study →
                </span>
            </div>
        </Link>
    );
}
