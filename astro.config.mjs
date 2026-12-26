import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/site.config.ts";

export default defineConfig({
  site: site.url,
  trailingSlash: "always",
  integrations: [sitemap({ i18n: { defaultLocale: "en", locales: { en: "en", ar: "ar" } } })],
});
