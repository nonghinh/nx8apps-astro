// Cloudflare Pages Function for POST /api/contact. The rest of the site is static.
import { connect } from 'cloudflare:sockets';
import { sendContactMail, type MailEnv } from '../../src/lib/mail';

const reply = (status: number, success: boolean, message: string) => Response.json({ success, message }, { status });

export const onRequestPost = async ({ request, env }: { request: Request; env: MailEnv }) => {
	const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
	if (!body || typeof body !== 'object') return reply(400, false, 'Invalid request');

	const one = (k: string, max: number) => String(body[k] ?? '').trim().slice(0, max);
	const line = (k: string, max: number) => one(k, max).replace(/[\r\n]+/g, ' ');
	const m = { name: line('name', 50), email: line('email', 200), store: line('store', 200), message: one('message', 2000) };

	// Hidden field: only bots fill it. Answer as if it worked.
	if (one('company', 100)) return reply(200, true, 'Message sent');
	if (!m.name || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(m.email) || m.message.length < 10) {
		return reply(400, false, 'Check your name, email and message');
	}
	try {
		await sendContactMail(m, env, (hostname, port) => connect({ hostname, port }, { secureTransport: 'on', allowHalfOpen: false }));
		return reply(200, true, 'Message sent');
	} catch (e) {
		console.error('Contact form:', e instanceof Error ? e.message : e);
		return reply(502, false, 'The message could not be sent');
	}
};
