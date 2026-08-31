import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "var(--color-surface)",
        bg: "var(--color-bg)",
        fg: "var(--color-fg)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
        accent: "var(--color-accent)",
        "accent-fg": "var(--color-accent-fg)",
        ring: "var(--color-ring)",
        danger: "var(--color-danger)",
        ok: "var(--color-ok)",
        warn: "var(--color-warn)",
        sidebar: "var(--color-sidebar)",
      },
      borderRadius: {
        card: "12px",
        btn: "8px",
        pill: "9999px",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        metric: ["2rem", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
      },
      spacing: {
        "18": "4.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
