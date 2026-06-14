import type { Config } from "tailwindcss";

// Design tokens live here so every project derives from one source.
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0e0e10",       // near-black canvas
        fg: "#f5f3ee",       // warm off-white text
        accent: "#6366f1",   // single indigo accent — spend boldness here only
        muted: "#1a1a1e",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
