import { defineConfig, presetWind4, transformerDirectives } from "unocss";

export default defineConfig({
  presets: [presetWind4()],
  transformers: [transformerDirectives()],
  rules: [
    [
      "glass-panel",
      {
        background: "var(--glass)",
        "-webkit-backdrop-filter": "blur(26px) saturate(160%)",
        "backdrop-filter": "blur(26px) saturate(160%)",
        border: "1px solid var(--stroke-glass)",
      },
    ],
    [
      "glass-strong-panel",
      {
        background: "var(--glass-strong)",
        "-webkit-backdrop-filter": "blur(30px) saturate(180%)",
        "backdrop-filter": "blur(30px) saturate(180%)",
        border: "1px solid var(--stroke-glass)",
      },
    ],
    [
      "glass-image-panel",
      {
        background: "var(--glass-on-image)",
        "-webkit-backdrop-filter": "blur(22px) saturate(150%)",
        "backdrop-filter": "blur(22px) saturate(150%)",
        border: "1px solid var(--border-subtle)",
      },
    ],
  ],
  theme: {
    colors: {
      page: "var(--bg-page)",
      elevated: "var(--bg-elevated)",
      inset: "var(--bg-inset)",
      glass: "var(--glass)",
      "glass-strong": "var(--glass-strong)",
      "glass-image": "var(--glass-on-image)",
      stroke: "var(--stroke-glass)",
      hairline: "var(--border-subtle)",
      ink: {
        DEFAULT: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        tertiary: "var(--text-tertiary)",
      },
      accent: {
        DEFAULT: "var(--accent)",
        hover: "var(--accent-hover)",
        soft: "var(--accent-soft)",
        on: "var(--on-accent)",
      },
      ok: {
        DEFAULT: "var(--ok)",
        soft: "var(--ok-soft)",
      },
      err: {
        DEFAULT: "var(--error)",
        soft: "var(--error-soft)",
      },
    },
  },
  shortcuts: {
    glass: "glass-panel rounded-[20px] min-w-0",
    "glass-strong": "glass-strong-panel rounded-[22px] min-w-0",
    "btn-primary":
      "inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-accent text-accent-on font-semibold text-[15px] hover:bg-accent-hover transition-transform transition-colors cursor-pointer select-none no-underline disabled:opacity-55 disabled:cursor-not-allowed",
    "btn-secondary":
      "inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full glass-panel text-ink font-semibold text-[15px] hover:border-white/25 transition-transform transition-colors cursor-pointer select-none no-underline",
    chip: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium border border-stroke bg-glass text-ink-secondary",
    tabular: "font-mono [font-variant-numeric:tabular-nums]",
  },
});
