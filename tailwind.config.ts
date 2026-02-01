import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}", // optional, but harmless
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // optional, but future-proof
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0d9488",
        "primary-hover": "#0f766e",
        secondary: "#4a4a4a",
        "surface-light": "#ffffff",
        "surface-dark": "#1e293b",
        "background-light": "#f8fafc",
        "background-dark": "#0f172a",
      },
      fontFamily: {
        sans: [
          "var(--font-manrope)",
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
        ],
        serif: ["var(--font-playfair)", "ui-serif", "Georgia"],
      },
      keyframes: {
        "fade-in": { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 500ms ease-out both",
        "fade-in-up": "fade-in-up 650ms ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;