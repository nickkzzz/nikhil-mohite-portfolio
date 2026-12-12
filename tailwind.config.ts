import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#101010",
          card: "#171615",
          elevated: "#1F1D1B",
        },
        ivory: {
          DEFAULT: "#E6D5BD",
          bright: "#F3E8D8",
          muted: "#B5A58E",
        },
        ember: {
          DEFAULT: "#D5360C",
          hover: "#E84317",
          deep: "#8C2206",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-space)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "ember-radial":
          "radial-gradient(circle at 75% 30%, rgba(213, 54, 12, 0.22) 0%, rgba(23, 22, 21, 0.85) 50%, rgba(16, 16, 16, 1) 100%)",
        "editorial-grid":
          "linear-gradient(to right, rgba(230, 213, 189, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(230, 213, 189, 0.04) 1px, transparent 1px)",
      },
      animation: {
        "marquee-left": "marqueeLeft 28s linear infinite",
        "marquee-right": "marqueeRight 32s linear infinite",
      },
      keyframes: {
        marqueeLeft: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeRight: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
