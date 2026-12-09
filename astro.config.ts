import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import { satteri } from "@astrojs/markdown-satteri"
import { inlineExpressiveCode, ecOptions } from "./src/lib/expressive-code"
import { temmlMath } from "./src/lib/math"
import { calloutDirective } from "./src/lib/callout"
import { externalLinks } from "./src/lib/external-links"
import { headingNamespace } from "./src/lib/heading-namespace"
import { headingAnchors } from "./src/lib/heading-anchors"
import { imageSize } from "./src/lib/image-size"
import astroExpressiveCode from "astro-expressive-code"

export default defineConfig({
  site: "https://blog.bmcyver.dev",
  prefetch: false, // cloudflare 503 error workaround
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) =>
        !/\/blog\/[^/]+\/[^/]+\/?$/.test(page) &&
        !/\/authors\/[^/]+\/?$/.test(page) &&
        !page.includes("/tags/"),
    }),
    astroExpressiveCode(ecOptions),
  ],
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { directive: true, math: true },
      mdastPlugins: [calloutDirective, inlineExpressiveCode, temmlMath],
      hastPlugins: [externalLinks, headingNamespace, headingAnchors, imageSize],
    }),
  },
  devToolbar: {
    enabled: false,
  },
  server: {
    host: true,
  },
})
