import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        background: "#090a0f",
        foreground: "#f8fafc",
        card: {
          DEFAULT: "rgba(16, 18, 27, 0.85)",
          foreground: "#f8fafc",
          border: "rgba(255, 255, 255, 0.08)",
        },
        surface: {
          50: "#181b2a",
          100: "#141724",
          200: "#10121b",
          300: "#0c0e16",
          DEFAULT: "#121520",
        },
        brand: {
          purple: "#130924",
          violet: "#8b5cf6",
          violetDark: "#6d28d9",
          violetLight: "#a78bfa",
          cyan: "#06b6d4",
          cyanLight: "#22d3ee",
          pink: "#ec4899",
          pinkLight: "#f472b6",
        },
        border: "rgba(255, 255, 255, 0.08)",
        muted: {
          DEFAULT: "#94a3b8",
          foreground: "#64748b",
        },
        accent: {
          DEFAULT: "#8b5cf6",
          foreground: "#f8fafc",
        },
        status: {
          success: "#10b981",
          warning: "#f59e0b",
          error: "#ef4444",
          info: "#3b82f6",
        },
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        "pulse-subtle": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        "glow-violet": {
          "0%, 100%": { filter: "drop-shadow(0 0 15px rgba(139, 92, 246, 0.35))" },
          "50%": { filter: "drop-shadow(0 0 25px rgba(139, 92, 246, 0.6))" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "pulse-subtle": "pulse-subtle 3s ease-in-out infinite",
        "glow-violet": "glow-violet 4s ease-in-out infinite",
        "float": "float 5s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow": "radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.15) 0%, rgba(6, 182, 212, 0.05) 40%, transparent 70%)",
        "card-glass": "linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
