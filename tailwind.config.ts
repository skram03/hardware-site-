import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#0F172A", // Gunmetal Slate 900
          light: "#1E293B",   // Gunmetal Slate 800
          surface: "#334155", // Gunmetal Slate 700
          border: "#334155",
        },
        ambervolt: {
          DEFAULT: "#2563EB", // Precision Cobalt Primary CTA
          50: "#EFF6FF",
          100: "#DBEAFE",
          400: "#60A5FA",
          500: "#2563EB",
          600: "#1D4ED8",
          700: "#1E40AF",
        },
        volt: {
          DEFAULT: "#F59E0B", // Volt Amber Secondary Highlight
          light: "#FFFBEB",
          dark: "#B45309",
        },
        steel: {
          50: "#F8FAFC",      // Crisp White-Slate Canvas
          100: "#F1F5F9",
          200: "#E2E8F0",
          400: "#94A3B8",
          600: "#475569",
          800: "#0F172A",
        },
      },
      fontFamily: {
        heading: ["var(--font-space)", "sans-serif"],
        body: ["var(--font-plex)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
