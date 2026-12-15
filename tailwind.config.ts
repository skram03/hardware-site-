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
          DEFAULT: "#0F5C45",
          light: "#0B4635",
          surface: "#156E53",
          border: "#1E7D60",
        },
        ambervolt: {
          DEFAULT: "#F28C28",
          50: "#FFF6EC",
          100: "#FFE8CF",
          400: "#F6A552",
          500: "#F28C28",
          600: "#D97516",
          700: "#B85E0C",
        },
        steel: {
          50: "#FFFFFF",
          100: "#F4F8F6",
          200: "#DCE7E2",
          400: "#8AA39B",
          600: "#476058",
          800: "#0D3B2E",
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
