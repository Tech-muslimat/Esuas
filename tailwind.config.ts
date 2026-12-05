import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Segoe UI", "system-ui", "-apple-system", "sans-serif"],
        display: ["Segoe UI", "Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        eswas: {
          ivory: "#fdf8fc",
          lavender: "#f6e9f4",
          lavenderTint: "#f1dff0",
          plum: "#7a2e7e",
          teal: "#0e7c86",
          tealTint: "#e0f3f4",
          coral: "#e8664a",
          coralTint: "#fde6df",
          ink: "#2b1a2e",
          mutedInk: "#6a566d",
          border: "#ead8e8",
        },
        amber: {
          warm: "#e8664a",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        soft: "0 2px 12px -2px rgba(43, 26, 46, 0.06), 0 1px 4px -1px rgba(43, 26, 46, 0.04)",
        card: "0 6px 22px -4px rgba(122, 46, 126, 0.10), 0 2px 6px -1px rgba(43, 26, 46, 0.04)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
