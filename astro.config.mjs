import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://loadassumptions.xyz',
  output: 'static',
  redirects: {
    '/lesesaal': '/bibliothek/',
    '/en/reading-room': '/en/library/',
    '/lesesaal/tesla-1900-problem-of-increasing-human-energy.pdf': '/bibliothek/tesla-1900-problem-of-increasing-human-energy.pdf',
    '/lesesaal/tesla-1931-our-future-motive-power.pdf': '/bibliothek/tesla-1931-our-future-motive-power.pdf',
  },
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
  integrations: [
    sitemap({
      customPages: [
        'https://loadassumptions.xyz/',
        'https://loadassumptions.xyz/en/',
      ],
    }),
  ],
});
