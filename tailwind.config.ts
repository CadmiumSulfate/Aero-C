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
        obsidian: "#050505",
        surface: "#0A0A0C",
        "aero-blue": "#0050FF",
        "aero-cyan": "#00D6FF",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "SF Pro Text",
          "Segoe UI",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(circle at 50% 45%, #050815 0%, #050505 68%)",
        "aero-gradient": "linear-gradient(135deg, #0050FF 0%, #00D6FF 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
