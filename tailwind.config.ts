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
        background: "#F8FAFC",
        foreground: "#0F172A",
        brand: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8"
        },
        obsidian: {
          950: "#F8FAFC",
          900: "#F1F5F9",
          850: "#E2E8F0",
          800: "#CBD5E1",
          750: "#FFFFFF",
          700: "#E5E7EB",
          650: "#F8FAFC"
        },
        neon: {
          cyan: "#2563EB",
          cyanSoft: "#3B82F6",
          indigo: "#6366f1",
          amber: "#D97706",
          rose: "#E11D48"
        }
      },
      boxShadow: {
        glow: "0 10px 24px rgba(37, 99, 235, 0.16)",
        panel: "0 12px 32px rgba(15, 23, 42, 0.06)"
      },
      borderRadius: {
        xl: "1rem"
      }
    }
  },
  plugins: []
};

export default config;
