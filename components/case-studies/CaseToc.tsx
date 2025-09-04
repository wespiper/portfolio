"use client";
import React, { useEffect, useState } from "react";

type Item = { id: string; label: string };

export default function CaseToc({ items }: { items: Item[] }) {
    const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

    useEffect(() => {
        const observers: IntersectionObserver[] = [];
        const opts: IntersectionObserverInit = {
            rootMargin: "-40% 0px -55% 0px",
            threshold: [0, 1],
        };
        items.forEach((it) => {
            const el = document.getElementById(it.id);
            if (!el) return;
            const obs = new IntersectionObserver((entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(it.id);
                });
            }, opts);
            obs.observe(el);
            observers.push(obs);
        });
        return () => observers.forEach((o) => o.disconnect());
    }, [items]);

    const handleScrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const elementPosition = element.offsetTop;
            const offsetPosition = elementPosition - 100; // 100px offset from top

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    };

    return (
        <div className="sticky top-28 md:block hidden">
            <nav aria-label="Case Study Sections" className="w-full max-w-56">
                <div className="panel rounded-2xl p-4">
                    <h3 className="font-sans text-sm font-semibold text-primary mb-3">
                        Sections
                    </h3>
                    <ul className="space-y-2">
                        {items.map((it) => (
                            <li key={it.id}>
                                <button
                                    onClick={() => handleScrollToSection(it.id)}
                                    className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-secondary/10 hover:text-secondary w-full text-left ${
                                        active === it.id
                                            ? "bg-primary/10 text-secondary"
                                            : "text-slate-600 hover:text-secondary"
                                    }`}
                                >
                                    <span
                                        className={`h-2 w-2 rounded-full transition-colors ${
                                            active === it.id
                                                ? "bg-secondary"
                                                : "bg-lightgray group-hover:bg-secondary/50"
                                        }`}
                                    />
                                    {it.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </div>
    );
}
