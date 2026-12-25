import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

// Update a date when that page's content changes: search engines ignore dates that move on every build.
const pages: [string, string][] = [
	['/', '2026-12-25'],
	['/apps/extra-menu', '2026-12-25'],
	['/apps/photo-gallery', '2026-12-25'],
	['/documentation', '2026-12-25'],
	['/partners', '2026-12-25'],
	['/contact', '2026-12-25'],
	['/privacy-policy', '2025-08-20'],
];

export const GET: APIRoute = () => new Response(
	`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
		.map(([p, d]) => `<url><loc>${SITE}${p}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`,
	{ headers: { 'content-type': 'application/xml' } },
);
