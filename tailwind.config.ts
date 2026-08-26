import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        red: {
          side: "#e11d2e",
          dark: "#7a0f18",
          glow: "#ff3b4e",
        },
        blue: {
          side: "#1d4fe1",
          dark: "#0f1f7a",
          glow: "#3b6bff",
        },
        ink: "#0b0b10",
      },
      fontFamily: {
        display: ["var(--font-rubik)", "Arial", "sans-serif"],
        sans: ["var(--font-rubik)", "Arial", "sans-serif"],
      },
      keyframes: {
        "punch-left": {
          "0%, 100%": { transform: "rotate(0deg)" },
          "50%": { transform: "rotate(-35deg)" },
        },
        "punch-right": {
          "0%, 100%": { transform: "rotate(0deg)" },
          "50%": { transform: "rotate(35deg)" },
        },
        "stance-idle": {
          "0%, 100%": { transform: "translateY(0) rotate(-1.5deg)" },
          "50%": { transform: "translateY(-6px) rotate(1.5deg)" },
        },
        "stance-fight": {
          "0%, 100%": { transform: "translateY(0) rotate(-5deg)" },
          "50%": { transform: "translateY(-9px) rotate(5deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
      },
      animation: {
        "punch-left": "punch-left 0.5s ease-in-out infinite",
        "punch-right": "punch-right 0.5s ease-in-out infinite 0.25s",
        "stance-idle": "stance-idle 2.6s ease-in-out infinite",
        "stance-fight": "stance-fight 0.45s ease-in-out infinite",
        "pulse-glow": "pulse-glow 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
