// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import starlightLinksValidator from "starlight-links-validator";

export default defineConfig({
  // the address of the docs, used for the sitemap and the canonical and hreflang tags
  // TODO: replace with the real address once the hosting is decided
  site: "https://astro-localized-routes.example",
  integrations: [
    starlight({
      title: "astro-localized-routes",
      description: "Translated URLs for every page of your Astro site, from a single page file.",
      logo: { src: "../assets/logo.svg" },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/genzzo/astro-localized-routes",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/genzzo/astro-localized-routes/edit/main/docs/",
      },
      // lets long code blocks fold lines that aren't the point, e.g. ```js collapse={1-5}
      expressiveCode: {
        plugins: [pluginCollapsibleSections()],
      },
      // English is served at the root (`/guides/...`), the other locales under their prefix
      // (`/fr/guides/...`); untranslated pages fall back to English with a notice
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        es: { label: "Español", lang: "es" },
        fr: { label: "Français", lang: "fr" },
        ar: { label: "العربية", lang: "ar", dir: "rtl" },
      },
      plugins: [
        // pages are translated progressively, so translated pages can link to English fallbacks
        starlightLinksValidator({ errorOnFallbackPages: false }),
      ],
      customCss: [
        "@fontsource/ibm-plex-sans-arabic/400.css",
        "@fontsource/ibm-plex-sans-arabic/600.css",
        "./src/styles/custom.css",
      ],
      sidebar: [
        {
          label: "Start here",
          translations: { es: "Empieza aquí", fr: "Commencer ici", ar: "ابدأ هنا" },
          items: [
            "getting-started/why",
            "getting-started/installation",
            "getting-started/quick-start",
          ],
        },
        {
          label: "Guides",
          translations: { es: "Guías", fr: "Guides", ar: "الأدلة" },
          items: [
            "guides/translating-urls",
            "guides/current-locale",
            "guides/linking-to-pages",
            "guides/language-switcher",
            "guides/error-pages",
            "guides/hiding-original-routes",
            "guides/missing-translations",
            "guides/other-integrations",
            "guides/migrating-from-astro-i18n",
          ],
        },
        {
          label: "Reference",
          translations: { es: "Referencia", fr: "Référence", ar: "المرجع" },
          items: ["reference/configuration", "reference/runtime-api", "reference/errors"],
        },
        {
          label: "Concepts",
          translations: { es: "Conceptos", fr: "Concepts", ar: "المفاهيم" },
          items: ["concepts/how-it-works", "concepts/compatibility"],
        },
      ],
    }),
  ],
});
