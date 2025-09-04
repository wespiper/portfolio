import "../styles/globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: {
        default: "Wes Piper — Portfolio",
        template: "%s — Wes Piper",
    },
    description:
        "Frontend Engineer | Building high-stakes UIs & AI-driven tools",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className="paper-grid-bg min-h-screen text-white/90 font-sans antialiased">
                <link
                    rel="preload"
                    href="/assets/fonts/Source_Sans_3/static/SourceSans3-SemiBold.ttf"
                    as="font"
                    type="font/ttf"
                    crossOrigin="anonymous"
                />
                <link
                    rel="preload"
                    href="/assets/fonts/Source_Sans_3/static/SourceSans3-Medium.ttf"
                    as="font"
                    type="font/ttf"
                    crossOrigin="anonymous"
                />
                <div className="relative z-10 min-h-full flex flex-col">
                    {/* Enhanced Header */}
                    <header className="sticky top-0 z-50 border-b border-lightgray/30 bg-white/90 backdrop-blur-lg">
                        <nav className="container flex items-center justify-between py-6">
                            <Link
                                href="/"
                                className="font-sans text-xl font-semibold text-primary transition-colors hover:text-secondary"
                            >
                                Wes Piper
                            </Link>

                            {/* Desktop Navigation */}
                            <div className="hidden md:flex items-center gap-8">
                                <Link
                                    href="/"
                                    className="font-sans font-semibold text-slate transition-all duration-200 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all hover:after:w-full"
                                >
                                    Home
                                </Link>
                                <Link
                                    href="/about"
                                    className="font-sans font-semibold text-slate transition-all duration-200 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all hover:after:w-full"
                                >
                                    About
                                </Link>
                                <Link
                                    href="/#case-studies"
                                    className="font-sans font-semibold text-slate transition-all duration-200 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all hover:after:w-full"
                                >
                                    Case Studies
                                </Link>
                                <Link
                                    href="/experiments"
                                    className="font-sans font-semibold text-slate transition-all duration-200 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all hover:after:w-full"
                                >
                                    Experiments
                                </Link>
                            </div>

                            {/* Mobile menu button placeholder - implement later if needed */}
                            <div className="md:hidden">
                                <button className="font-medium text-slate">
                                    Menu
                                </button>
                            </div>
                        </nav>
                    </header>

                    <main className="flex-1">{children}</main>

                    {/* Enhanced Footer */}
                    <footer className="border-t border-lightgray/30 py-12">
                        <div className="container">
                            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                                {/* Left side */}
                                <div>
                                    <p className="font-sans font-semibold text-white-90">
                                        Wes Piper
                                    </p>
                                    <p className="mt-1 text-sm text-white/90">
                                        Frontend Engineer — Building high-stakes
                                        UIs & AI-driven tools
                                    </p>
                                    <p className="mt-2 text-sm text-white/90">
                                        © {new Date().getFullYear()} All rights
                                        reserved
                                    </p>
                                </div>

                                {/* Right side - Contact & Links */}
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-6">
                                        <a
                                            href="mailto:wes.piper@gmail.com"
                                            className="font-medium text-white/90 transition-colors hover:text-secondary"
                                        >
                                            wes.piper@gmail.com
                                        </a>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm">
                                        <a
                                            href="https://github.com/wespiper"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-white/90 transition-colors hover:text-secondary"
                                        >
                                            GitHub
                                        </a>
                                        <a
                                            href="https://www.linkedin.com/wesleywpiper/"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-white/90 transition-colors hover:text-secondary"
                                        >
                                            LinkedIn
                                        </a>
                                        <a
                                            href="/assets/Wesley_Piper_July_2025.pdf"
                                            download
                                            className="text-white/90 transition-colors hover:text-secondary"
                                        >
                                            Resume
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </footer>
                </div>
            </body>
        </html>
    );
}
