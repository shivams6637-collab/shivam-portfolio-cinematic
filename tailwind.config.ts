import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050506",
        coal: "#0b0b0e",
        crimson: { DEFAULT: "#e11d2e", soft: "#ff4d5e", deep: "#7a0c17" },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        scrollcue: {
          "0%": { transform: "translateY(-100%)" },
          "60%,100%": { transform: "translateY(100%)" },
        },
      },
      animation: { scrollcue: "scrollcue 2.2s cubic-bezier(.65,0,.35,1) infinite" },
    },
  },
  plugins: [],
};
export default config;
