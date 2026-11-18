import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import minifyAssets from './integrations/minify-assets.mjs';

export default defineConfig({ site: 'https://tzij.gt', integrations: [sitemap(), minifyAssets()] });
