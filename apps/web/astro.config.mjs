import vercel from "@astrojs/vercel";
// @ts-check
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import varlockAstroIntegration from "@varlock/astro-integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // PLACEHOLDER: set your real domain (also site.url in src/data/site.js)
  site: "https://example.com",
  output: "static",
  // Hide the Astro dev toolbar at the bottom of the page during npm run dev
  devToolbar: { enabled: false },
  adapter: vercel(),
  integrations: [
    react(),
    mdx(),
    sitemap(),
    varlockAstroIntegration({ ssrInjectMode: "resolved-env" }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
