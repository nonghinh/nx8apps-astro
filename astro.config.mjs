// @ts-check
import { defineConfig } from 'astro/config';

// Static site for Cloudflare Pages. The contact form is a Pages Function: functions/api/contact.ts.
export default defineConfig({
	site: 'https://www.nx8apps.com',
	// Same URLs as the previous site (/partners, not /partners/).
	trailingSlash: 'never',
	build: { format: 'file' },
});
