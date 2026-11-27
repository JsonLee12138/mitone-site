import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["dist/**", ".astro/**", ".agents/**", "**/*.astro", "src/data/**"],
  },
  lint: {
    ignorePatterns: ["dist/**", ".astro/**", ".agents/**", "**/*.astro", "src/data/**"],
  },
});
