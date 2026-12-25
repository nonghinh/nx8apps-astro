import type { APIRoute } from 'astro';
import { apps } from '../data/apps';
import { SITE, SUPPORT } from '../data/site';

export const GET: APIRoute = () => new Response(
	`# Nx8Apps\n\n> Nx8Apps makes two Shopify apps: ANG Extra menu (mega menus and mobile navigation) and ANG Photo Gallery (shoppable photo galleries and lookbooks). Support: ${SUPPORT}\n\n${apps
		.map((a) => `## ${a.name}\n\n${a.kind} for Shopify. ${a.short}\n\n- [Overview](${SITE}${a.path})\n- [Shopify App Store listing](https://apps.shopify.com/${a.handle})\n- [Help center](${a.docs})\n\nPlans (USD): ${a.plans
			.map((p) => `${p.name} $${p.price}${p.price === '0' ? '' : '/month'} (${p.features.join('; ')})`).join('. ')}.\n\n${a.faq
			.map(([q, x]) => `**${q}** ${x}`).join('\n\n')}`).join('\n\n')}\n`,
	{ headers: { 'content-type': 'text/plain; charset=utf-8' } },
);
