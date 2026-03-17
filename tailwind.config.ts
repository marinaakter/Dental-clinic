import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        surfaceAlt: "var(--color-surface-alt)",
        foreground: "var(--color-foreground)",
        muted: "var(--color-muted)",
        line: "var(--color-line)",
        primary: {
          DEFAULT: "var(--color-primary)",
          foreground: "var(--color-primary-foreground)"
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
          foreground: "var(--color-secondary-foreground)"
        },
        accent: "var(--color-accent)",
        success: "var(--color-success)"
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
        glow: "var(--shadow-glow)"
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        pill: "999px"
      },
      maxWidth: {
        container: "var(--container-width)"
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"]
      },
      spacing: {
        section: "var(--section-space)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top right, rgba(30, 64, 175, 0.12), transparent 30%), radial-gradient(circle at bottom left, rgba(13, 148, 136, 0.14), transparent 26%), linear-gradient(180deg, rgba(247, 250, 252, 1), rgba(255, 255, 255, 1))"
      }
    }
  },
  plugins: []
};

export default config;
