import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        secondary: "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        destructive: "hsl(var(--destructive))",
        "destructive-foreground": "hsl(var(--destructive-foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        popover: "hsl(var(--popover))",
        "popover-foreground": "hsl(var(--popover-foreground))",
        surface: "hsl(var(--card) / <alpha-value>)",
        "muted-bg": "hsl(var(--muted) / <alpha-value>)",
        "text-primary": "hsl(var(--foreground) / <alpha-value>)",
        "text-secondary": "hsl(var(--muted-foreground) / <alpha-value>)",
        "text-muted": "hsl(var(--muted-foreground) / <alpha-value>)",
      },
      boxShadow: {
        soft: "0 18px 60px -35px rgb(15 23 42 / 0.45)",
        hover: "0 28px 80px -42px rgb(15 23 42 / 0.65)",
      },
      borderRadius: {
        md: "var(--radius-md)",
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
