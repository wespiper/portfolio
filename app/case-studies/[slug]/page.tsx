import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
    caseStudies,
    getCaseStudyBySlug,
    getAllCaseStudies,
} from "../../../lib/caseStudies";
import CaseStudyLayout from "../../../components/case-studies/CaseStudyLayout";
import CaseSection from "../../../components/case-studies/CaseSection";
import CaseToc from "../../../components/case-studies/CaseToc";
import { getSectionImagesFor } from "../../../lib/caseImages";

type Props = { params: { slug: string } };

export function generateStaticParams() {
    return getAllCaseStudies().map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
    const study = getCaseStudyBySlug(params.slug);
    if (!study) return { title: "Case Study" };
    return { title: `${study.title} — Case Study` };
}

export default function CaseStudyPage({ params }: Props) {
    const study = getCaseStudyBySlug(params.slug);
    if (!study) return notFound();
    const sectionImages = getSectionImagesFor(study.slug);
    const toc = [
        { id: "situation", label: "Situation" },
        { id: "task", label: "Task" },
        { id: "action", label: "Action" },
        { id: "result", label: "Result" },
    ];
    const linksMap: Record<string, { label: string; href: string }[]> = {
        electionguard: [
            {
                label: "Inside Microsoft’s plan to fix America’s broken voting system",
                href: "https://www.fastcompany.com/90392603/inside-microsofts-plan-to-fix-americas-broken-voting-system",
            },
            {
                label: "GitHub",
                href: "https://github.com/Election-Tech-Initiative/electionguard",
            },
        ],
        "foreign-policy": [
            { label: "Foreign Policy", href: "https://foreignpolicy.com/" },
        ],
        "signal-box": [
            {
                label: "GitHub — Signal Box Core",
                href: "https://github.com/wespiper/signal-box-core/",
            },
        ],
        "scribe-tree-writer": [
            {
                label: "GitHub — Scribe Tree Writer",
                href: "https://github.com/wespiper/scribe-tree-writer",
            },
        ],
    };
    const links = linksMap[study.slug];
    const hideMediaAll =
        study.slug === "signal-box" || study.slug === "scribe-tree-writer";
    return (
        <CaseStudyLayout
            title={study.title}
            subtitle={study.subtitle}
            summary={study.summary}
            headerMeta={links ? { links } : undefined}
        >
            <div className="flex flex-col md:flex-row md:gap-12">
                <aside className="w-full md:w-64 md:flex-shrink-0">
                    <CaseToc items={toc} />
                </aside>
                <main className="flex-1 min-w-0 gap-4 md:gap-6 flex flex-col">
                    <CaseSection
                        heading="Situation"
                        body={study.sections.context}
                        imageAlt={`${study.title} — situation`}
                        parallax={!hideMediaAll}
                        images={sectionImages?.situation}
                        hideMedia={hideMediaAll}
                    />
                    <CaseSection
                        heading="Task"
                        body={study.sections.challenge}
                        imageAlt={`${study.title} — task`}
                        reverse
                        images={sectionImages?.task}
                        hideMedia={hideMediaAll}
                    />
                    <CaseSection
                        heading="Action"
                        body={study.sections.solution}
                        imageAlt={`${study.title} — action`}
                        images={sectionImages?.action}
                        hideMedia={hideMediaAll}
                    />
                    <CaseSection
                        heading="Result"
                        body={study.sections.impact}
                        imageAlt={`${study.title} — result`}
                        reverse
                        images={sectionImages?.result}
                        hideMedia={hideMediaAll}
                    />
                </main>
            </div>
        </CaseStudyLayout>
    );
}
