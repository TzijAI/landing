import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import minifyAssets from './integrations/minify-assets.mjs';

export default defineConfig({ site: process.env.SITE || 'https://tzij.gt', base: process.env.BASE_PATH || '/', integrations: [sitemap(), minifyAssets()] });
