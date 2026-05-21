import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Geist", "Inter", "sans-serif"],
        mono: ["var(--font-geist-mono)", "JetBrains Mono", "monospace"]
      },
      colors: {
        background: "#020617",
        foreground: "#dce1fb",
        obsidian: {
          950: "#020617",
          900: "#070d1f",
          850: "#0c1324",
          800: "#151b2d",
          750: "#191f31",
          700: "#23293c",
          650: "#2e3447"
        },
        neon: {
          cyan: "#22d3ee",
          cyanSoft: "#8aebff",
          indigo: "#6366f1",
          amber: "#ffb957",
          rose: "#fb7185"
        }
      },
      boxShadow: {
        glow: "0 0 28px rgba(34, 211, 238, 0.22)",
        panel: "inset 0 1px 0 rgba(255,255,255,0.06)"
      },
      borderRadius: {
        xl: "1rem"
      }
    }
  },
  plugins: []
};

export default config;
