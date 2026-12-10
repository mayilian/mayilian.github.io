import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://davidmayilian.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  redirects: {
    // Old URLs from the al-folio/Jekyll site
    '/blog/2023/the-missing-pirate-manual-amazon-copy/': '/blog/2023/the-missing-pirate-manual-amazon/',
    '/blog/page/2/': '/blog/',
    '/blog/page/3/': '/blog/',
    '/blog/page/4/': '/blog/',
  },
});
