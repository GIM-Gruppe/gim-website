import defaultTheme from "tailwindcss/defaultTheme";
import { addDynamicIconSelectors } from "@iconify/tailwind";
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./data/pages/**/*.json",
    "./content/**/*.json",
    "./utils/**/*.{js,ts}",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
    "./nuxt.config.{js,ts}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",   // 16px on xs
        sm: "1.5rem",      // 24px on sm+
        lg: "2.5rem",      // 40px on lg+
      },
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      fontFamily: {
        heading: ["Montserrat", ...defaultTheme.fontFamily.sans],
        body: ["Roboto", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        // Semantische Farbwerte aus assets/css/main.css (Hell- und Dunkelmodus)
        primary: "rgb(var(--theme-primary) / <alpha-value>)",
        secondary: "rgb(var(--theme-secondary) / <alpha-value>)",
        accent: "rgb(var(--theme-accent) / <alpha-value>)",
        brand: "rgb(var(--theme-brand) / <alpha-value>)",
        surface: "rgb(var(--theme-surface) / <alpha-value>)",
        "surface-muted": "rgb(var(--theme-surface-muted) / <alpha-value>)",
        "surface-hover": "rgb(var(--theme-surface-hover) / <alpha-value>)",
        line: "rgb(var(--theme-line) / <alpha-value>)",
        outline: "rgb(var(--theme-outline) / <alpha-value>)",
        foreground: "rgb(var(--theme-foreground) / <alpha-value>)",
        muted: "rgb(var(--theme-muted) / <alpha-value>)",
        subtle: "rgb(var(--theme-subtle) / <alpha-value>)",
        soft: "rgb(var(--theme-text-soft) / <alpha-value>)",
        medium: "rgb(var(--theme-text-medium) / <alpha-value>)",
        strong: "rgb(var(--theme-text-strong) / <alpha-value>)",
        "link-blue": "rgb(var(--theme-link-blue) / <alpha-value>)",
        "footer-surface": "rgb(var(--theme-footer) / <alpha-value>)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    addDynamicIconSelectors(),

  ],
};

export default config;
