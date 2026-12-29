// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://jmontalvo94.github.io",
  integrations: [sitemap()],
  // The old site had a /cv/ page; keep links to it working
  redirects: { "/cv": "/assets/pdf/montalvo_cv.pdf" },
});
