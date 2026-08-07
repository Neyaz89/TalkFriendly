import type { Config } from "tailwindcss";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const animate = require("tailwindcss-animate");

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ─── Enhanced Brand palette ───────────────────────────────────────
        background: "#F7F4EF",
        card: "#FFFFFF",
        primary: {
          DEFAULT: "#B8936E",
          50:  "#FAF7F3",
          100: "#F4EDE2",
          200: "#E8DABC",
          300: "#D9BE94",
          400: "#C8A881",
          500: "#B8936E",
          600: "#9D7851",
          700: "#7D5F3F",
          800: "#5D472F",
          900: "#3E2F20",
        },
        secondary: {
          DEFAULT: "#EDE6DB",
          50:  "#FDFCFA",
          100: "#F7F2EA",
          200: "#EDE6DB",
          300: "#DDD2C0",
          400: "#CCBDA5",
          500: "#BAA78A",
        },
        text: {
          DEFAULT: "#2A2419",
          muted:   "#6B6052",
          light:   "#8F8275",
        },
        muted: "#6B6052",
        accent: {
          sage: "#A8B5A0",
          terracotta: "#D4896B",
          gold: "#E4BC6F",
          cream: "#FAF7F0",
          lavender: "#C5B8D6",
          teal: "#7EB4B3",
        },
        // ─── Mood colours ─────────────────────────────────────────────────
        mood: {
          critical: "#D4896B",
          low:      "#E4BC6F",
          okay:     "#D9BE94",
          good:     "#A8B5A0",
          excellent:"#7EB4B3",
        },
        // ─── Radix / shadcn semantic tokens ───────────────────────────────
        border:      "hsl(var(--border))",
        input:       "hsl(var(--input))",
        ring:        "hsl(var(--ring))",
        foreground:  "hsl(var(--foreground))",
        destructive: {
          DEFAULT:    "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        accent: {
          DEFAULT:    "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT:    "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
      },

      fontFamily: {
        sans:    ["Inter", "system-ui", "sans-serif"],
        display: ["Inter", "system-ui", "sans-serif"],
      },

      borderRadius: {
        lg:   "var(--radius)",
        md:   "calc(var(--radius) - 2px)",
        sm:   "calc(var(--radius) - 4px)",
        xl:   "16px",
        "2xl":"20px",
        "3xl":"24px",
      },

      boxShadow: {
        card:       "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "card-hover":"0 4px 16px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)",
        soft:       "0 2px 8px rgba(0,0,0,0.06)",
        medium:     "0 4px 20px rgba(0,0,0,0.08)",
        large:      "0 8px 40px rgba(0,0,0,0.10)",
      },

      animation: {
        "fade-in":    "fadeIn 0.4s ease-out",
        "slide-up":   "slideUp 0.4s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
        "scale-in":   "scaleIn 0.3s ease-out",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        shimmer:      "shimmer 1.5s infinite",
        float:        "float 3s ease-in-out infinite",
        "spin-slow":  "spin 3s linear infinite",
      },

      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%":   { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)",    opacity: "1" },
        },
        slideDown: {
          "0%":   { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)",      opacity: "1" },
        },
        scaleIn: {
          "0%":   { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)",    opacity: "1" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.7" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition:  "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)"  },
          "50%":      { transform: "translateY(-8px)" },
        },
      },

      spacing: {
        "18":  "4.5rem",
        "88":  "22rem",
        "128": "32rem",
      },
    },
  },
  plugins: [animate],
};

export default config;
