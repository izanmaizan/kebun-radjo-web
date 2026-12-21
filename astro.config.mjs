import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kebun-radjo.vercel.app',
  trailingSlash: 'never',
  // privasi.html, bukan privasi/index.html: aplikasi dan Play Console menautkan /privasi tanpa garis miring.
  build: { format: 'file' },
  integrations: [sitemap({ filter: (p) => !p.includes('404') })],
});
