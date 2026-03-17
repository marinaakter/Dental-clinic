export const DESIGN_TOKENS = {
  layout: {
    container: "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 xl:px-12",
    section: "py-section"
  },
  card:
    "rounded-xl border border-line/80 bg-surface shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-glow",
  mutedCard: "rounded-xl border border-line/70 bg-surfaceAlt/70 shadow-soft",
  eyebrow:
    "inline-flex items-center rounded-pill border border-primary/15 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.24em] text-primary",
  sectionTitle: "font-serif text-4xl leading-none text-secondary sm:text-5xl lg:text-6xl",
  sectionBody: "text-base leading-7 text-muted sm:text-lg"
} as const;
