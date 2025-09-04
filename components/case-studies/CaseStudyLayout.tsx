import React from "react";

type HeaderMeta = {
    links?: { label: string; href: string }[];
};

export default function CaseStudyLayout({
    title,
    subtitle,
    summary,
    headerMeta,
    children,
}: {
    title: string;
    subtitle?: string;
    summary?: string;
    headerMeta?: HeaderMeta;
    children: React.ReactNode;
}) {
    return (
        <article className="relative">
            <header className="mt-12 md:mt-20">
                <div className="container py-10">
                    <div className="panel rounded-2xl p-6 md:p-8">
                        <h1 className="font-special text-white/90text-3xl font-bold text-primary md:text-4xl">
                            {title}
                        </h1>
                        {subtitle && (
                            <h2 className="mt-2 font-sans text-xl font-bold text-primary md:text-2xl">
                                {subtitle}
                            </h2>
                        )}
                        {summary && (
                            <p className="mt-3 max-w-3xl text-primary md:text-lg font-sans leading-relaxed">
                                {summary}
                            </p>
                        )}
                        {/* Meta grid removed per request; keep only links below */}
                        {headerMeta?.links && headerMeta.links.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-3">
                                {headerMeta.links.map((l) => (
                                    <a
                                        key={l.href}
                                        href={l.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center rounded-xl border border-lightgray bg-white/70 px-4 py-2 text-sm text-primary backdrop-blur transition-colors hover:border-secondary"
                                    >
                                        {l.label}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="container py-10 md:py-14">{children}</div>
        </article>
    );
}
