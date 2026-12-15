import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://msibragimov.github.io',
  output: 'static',
  i18n: {
    locales: ['en', 'ru', 'ja'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
