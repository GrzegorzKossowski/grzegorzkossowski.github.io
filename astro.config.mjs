import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: 'https://kossowski.eu', // Własna domena (github.io przekierowuje tu 301)
  base: '/', // Jeśli to Twoja główna strona (uzytkownik.github.io), zostaw '/'
  prefetch: true,
  vite: {
    plugins: [tailwindcss()]
  }
});