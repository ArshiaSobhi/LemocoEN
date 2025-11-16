import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050608",
        surface: {
          DEFAULT: "#0B0F14",
          muted: "#10141C",
        },
        text: {
          DEFAULT: "#F5F5F2",
          muted: "#A5A8B3",
        },
        accent: {
          gold: "#E0B878",
          faint: "#1B1F28",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-space-grotesk)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 30px rgba(224, 184, 120, 0.25)",
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at 20% 20%, rgba(224, 184, 120, 0.15), transparent 55%), radial-gradient(circle at 80% 0%, rgba(255, 255, 255, 0.05), transparent 45%)",
      },
    },
  },
  plugins: [],
};

export default config;
