import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://automatethis.ca',
  redirects: { '/about/': { destination: '/team/', status: 301 } },
  integrations: [react(), mdx(), sitemap({
    // Insights is hidden until there are posts to list.
    filter: page => page !== 'https://automatethis.ca/blog/',
  })],
  vite: {
    plugins: [tailwindcss()],
  },
});
