import { defineConfig } from "astro/config";

// Static output is Cloudflare Pages-friendly: the production site is generated in /dist.
export default defineConfig({
  output: "static",
  build: {
    format: "directory",
  },
});
