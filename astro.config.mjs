import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import UnoCSS from "@unocss/astro";

export default defineConfig({
  site: process.env.SITE_URL || "https://mitone.jsonlee12138.com",
  output: "static",
  integrations: [
    UnoCSS({
      injectReset: true,
    }),
    react(),
  ],
  i18n: {
    defaultLocale: "zh",
    locales: ["zh", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
