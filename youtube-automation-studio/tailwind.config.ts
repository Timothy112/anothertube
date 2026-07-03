import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F1116",
        surface: "#171A22",
        raised: "#1E222C",
        hairline: "#2A2F3B",
        signal: "#FF4B2E",
        encode: "#3DDC84",
        cue: "#FFC24B",
        text: {
          primary: "#E9EAEF",
          secondary: "#9096A6",
          faint: "#565D6E",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        sprockets:
          "repeating-linear-gradient(90deg, #2A2F3B 0px, #2A2F3B 2px, transparent 2px, transparent 14px)",
      },
      keyframes: {
        pulseRec: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        scan: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "pulse-rec": "pulseRec 1.4s ease-in-out infinite",
        scan: "scan 2.2s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
