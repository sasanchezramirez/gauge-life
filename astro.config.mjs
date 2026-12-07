import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { remarkCdnImages } from './src/lib/remark-cdn-images.mjs';

const { URL_CDN } = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');

export default defineConfig({
  site: 'https://gaugelife.me',
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath, [remarkCdnImages, URL_CDN]],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'vitesse-dark',
      },
      wrap: true,
    },
  },
  redirects: {
    '/about': '/manifiesto/',
    '/gauge-implications': '/implicaciones/',
    '/gauge-implications/poop-manager': '/implicaciones/poop-manager/',
    '/gauge-implications/jineteapp': '/implicaciones/jineteapp/',
    '/gauge-implications/cash-flow': '/implicaciones/cash-flow/',
    '/gauge-implications/25-vision': '/implicaciones/25-vision/',
    '/gauge-implications/time-calculator': '/implicaciones/time-calculator/',
  },
});
