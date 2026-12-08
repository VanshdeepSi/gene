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
        bureau: {
          base: "#05070A",
          surface: "#070A0F",
          card: "#0A0E15",
          cardPaper: "#11161F",
          teal: "#00E5FF",
          "teal-dim": "#06333D",
          red: "#FF2A4B",
          "red-dark": "#4D0814",
          amber: "#F5A623",
          paper: "#EAE3D2",
          "paper-dark": "#C2B9A5",
          muted: "#8B95A5",
          border: "rgba(255, 255, 255, 0.08)",
          line: "rgba(255, 255, 255, 0.08)",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains)", "Courier New", "monospace"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      animation: {
        "scan-line": "scanline 9s linear infinite",
        "redaction-reveal": "redact 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-subtle": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glitch: "glitch 0.45s cubic-bezier(0.36, 0.07, 0.19, 0.97) both",
        fadeIn: "fadeIn 0.35s ease-out forwards",
        "spin-slow": "spin 24s linear infinite",
        "spin-reverse": "spinReverse 32s linear infinite",
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        redact: {
          "0%": { transform: "scaleX(1)", transformOrigin: "left" },
          "100%": { transform: "scaleX(0)", transformOrigin: "right" },
        },
        glitch: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "20%": { transform: "translate3d(-4px, 1px, 0)" },
          "40%": { transform: "translate3d(4px, -1px, 0)" },
          "60%": { transform: "translate3d(-3px, -1px, 0)" },
          "80%": { transform: "translate3d(3px, 1px, 0)" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        spinReverse: {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
      },
      boxShadow: {
        "teal-glow": "0 0 36px -8px rgba(0, 229, 255, 0.38)",
        "red-glow": "0 0 36px -8px rgba(255, 42, 75, 0.42)",
        "amber-glow": "0 0 28px -8px rgba(245, 166, 35, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
