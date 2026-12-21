import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#090E0C",
        forest: "#0F1815",
        gold: "#D4AF37",
        "gold-bright": "#FFE57F",
        muted: "#9FB0A6",
      },
    },
  },
  plugins: [],
};
export default config;