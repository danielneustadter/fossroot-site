import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/data/site";

export default defineConfig({
  site: site.url,
  integrations: [sitemap()],
  build: {
    inlineStylesheets: "never",
  },
  // Emit every component script as a same-origin file: public/_headers sets
  // script-src 'self' with no 'unsafe-inline', so inlined scripts (Astro's
  // default for small ones) were silently blocked in production.
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
