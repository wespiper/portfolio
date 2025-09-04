/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#0F172A", // This is slate-900
                secondary: "#1E40AF", // This is blue-800
                accent: "#FBBF24",
                lightgray: "#F3F4F6",
                slate: {
                    DEFAULT: "#64748B",
                },
                navy: "#0A192F", // Moved the old primary to navy if you need it
                white: {
                    DEFAULT: "#F8F8F8",
                    90: "rgba(248, 248, 248, 0.9)", // 90% opacity white
                    50: "rgba(248, 248, 248, 0.5)", // 50% opacity white
                },
            },
            fontFamily: {
                sans: [
                    "SourceSans3",
                    "Source Sans 3",
                    "Source Sans Pro",
                    "ui-sans-serif",
                    "system-ui",
                    "-apple-system",
                    "BlinkMacSystemFont",
                    "Segoe UI",
                    "Roboto",
                    "Helvetica Neue",
                    "Arial",
                    "sans-serif",
                ],
                serif: [
                    "SourceSans3",
                    "Source Sans 3",
                    "Source Sans Pro",
                    "ui-serif",
                    "Georgia",
                    "Cambria",
                    "Times New Roman",
                    "serif",
                ],
                mono: [
                    "JetBrains Mono",
                    "ui-monospace",
                    "SFMono-Regular",
                    "Consolas",
                    "Liberation Mono",
                    "Menlo",
                    "monospace",
                ],
                special: [
                    "SourceSans3",
                    "Source Sans 3",
                    "Source Sans Pro",
                    "ui-sans-serif",
                    "system-ui",
                    "sans-serif",
                ],
            },
        },
    },
    plugins: [require("@tailwindcss/typography")],
};
