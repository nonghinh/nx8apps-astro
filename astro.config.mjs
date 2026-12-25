// @ts-check
import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// The contact endpoint reads process.env, which Vercel fills in production.
if (existsSync('.env')) process.loadEnvFile('.env');

export default defineConfig({
	site: 'https://www.nx8apps.com',
	// Same URLs as the previous site (/partners, not /partners/).
	trailingSlash: 'never',
	build: { format: 'file' },
	adapter: vercel(),
});
