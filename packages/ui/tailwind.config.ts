import type { Config } from "tailwindcss";

export const sharedTailwindPreset: Partial<Config> = {
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        background: "#090D16",
        foreground: "#F8FAFC",
        obsidian: {
          950: "#05070D",
          900: "#090D16",
          800: "#0F172A",
          700: "#1E293B",
          600: "#334155"
        },
        brand: {
          cyan: "#06B6D4",
          indigo: "#6366F1",
          violet: "#8B5CF6",
          emerald: "#10B981"
        },
        border: "hsl(var(--border, 217.2 32.6% 17.5%))",
        input: "hsl(var(--input, 217.2 32.6% 17.5%))",
        ring: "hsl(var(--ring, 191.6 91.4% 36.5%))",
        card: {
          DEFAULT: "rgba(15, 23, 42, 0.7)",
          foreground: "#F8FAFC"
        },
        primary: {
          DEFAULT: "#06B6D4",
          foreground: "#090D16"
        },
        secondary: {
          DEFAULT: "#1E293B",
          foreground: "#F8FAFC"
        },
        muted: {
          DEFAULT: "#1E293B",
          foreground: "#94A3B8"
        },
        accent: {
          DEFAULT: "#6366F1",
          foreground: "#F8FAFC"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"]
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow": "glow 2s ease-in-out infinite alternate"
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 15px -3px rgba(6, 182, 212, 0.3)" },
          "100%": { boxShadow: "0 0 25px 2px rgba(99, 102, 241, 0.5)" }
        }
      }
    }
  }
};

export default sharedTailwindPreset;
