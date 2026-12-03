import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        base: {
          950: "#08090c",
          900: "#0d0f14",
          850: "#111319",
          800: "#161923",
          700: "#1e222d",
          600: "#2a2f3d",
          500: "#3a3f4f",
        },
        accent: {
          DEFAULT: "#7c8cff",
          soft: "#a5b0ff",
          glow: "rgba(124, 140, 255, 0.45)",
        },
        success: "#3ddc97",
        warn: "#ffb454",
        danger: "#ff6b7a",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 0, 0, 0.45)",
        "glow-accent": "0 0 0 1px rgba(124,140,255,0.4), 0 0 24px rgba(124,140,255,0.25)",
        "glow-success": "0 0 0 1px rgba(61,220,151,0.4), 0 0 24px rgba(61,220,151,0.2)",
        "glow-danger": "0 0 0 1px rgba(255,107,122,0.4), 0 0 24px rgba(255,107,122,0.2)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 2s ease-in-out infinite",
        fadeInUp: "fadeInUp 0.25s ease-out",
      },
    },
  },
  plugins: [],
} satisfies Config;
