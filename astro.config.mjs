// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react()],
  i18n: {
    locales: ["en", "de", "es"],
    defaultLocale: "en",
  },
  redirects: {
    "/": "/en",
    "/en/home": "/en",
    "/de/home": "/de",
    "/es/home": "/es",
  },
  server: {
    allowedHosts: ["insidethe.top", "stag-web.insidethe.top", "crm.insidethe.top"],
    headers: {
      // Do not set X-Frame-Options to DENY or SAMEORIGIN if another origin must embed this app.
      // Prefer CSP frame-ancestors for fine-grained control:
      'Content-Security-Policy': "frame-ancestors 'self' insidethe.top stag-web.insidethe.top crm.insidethe.top",
    },
  }
});