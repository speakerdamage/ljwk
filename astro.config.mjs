// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Site URL used for canonical links, Open Graph tags, the sitemap and RSS.
 * Set SITE_URL in your hosting provider (or a local .env file) — or replace
 * the fallback below with your real domain.
 */
const site = process.env.SITE_URL ?? 'https://yoga-fitness-seven.vercel.app';

/**
 * Optional sub-path, e.g. "/yoga-fitness" for a GitHub Pages project site.
 * Leave unset when the site is served from the domain root.
 */
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  fonts: [
    //ljwk fonts
    {
      provider: fontProviders.google(),
      name: "Playfair Display",
      cssVariable: "--font-playfair-display",
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
      options: {
        variants: [
          {
          weight: '400 800',
          style: 'italic',
          display: 'swap',
          },
        ]
      },
    },
    {
      provider: fontProviders.google(),
      name: "Jost",
      cssVariable: "--font-jost",
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
          weight: '400 800',
          style: 'normal',
          display: 'swap',
          },
        ],
      },
    },
  ],
});
