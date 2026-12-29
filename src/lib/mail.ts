import { smtpSend, type Duplex } from './smtp';

export interface ContactMessage { name: string; email: string; store: string; message: string }
export type MailEnv = Partial<Record<
	'SMTP_HOST' | 'SMTP_USERNAME' | 'SMTP_PASSWORD' | 'AWS_REGION' | 'AWS_ACCESS_KEY_ID' | 'AWS_SECRET_ACCESS_KEY' | 'FROM_EMAIL' | 'FROM_NAME' | 'TO_EMAIL',
	string
>>;
type Connect = (host: string, port: number) => Duplex;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Sends through Amazon SES over SMTP, on the port that is encrypted from the start. */
export async function sendContactMail(m: ContactMessage, env: MailEnv, connect: Connect) {
	// On this project the AWS_* pair holds the SES SMTP login, not an API key: the API rejects it.
	const user = env.SMTP_USERNAME || env.AWS_ACCESS_KEY_ID;
	const pass = env.SMTP_PASSWORD || env.AWS_SECRET_ACCESS_KEY;
	if (!user || !pass) throw new Error('The SMTP login is not set');

	const rows = [['Name', m.name], ['Email', m.email], ['Store', m.store], ['Message', m.message]].filter(([, v]) => v);
	const host = env.SMTP_HOST || `email-smtp.${env.AWS_REGION || 'us-east-1'}.amazonaws.com`;
	await smtpSend(connect(host, 465), { user, pass }, {
		fromName: env.FROM_NAME || 'Nx8Apps Contact Form',
		from: env.FROM_EMAIL || 'delivery@nx8apps.com',
		to: env.TO_EMAIL || 'contact@nx8apps.com',
		replyTo: m.email,
		subject: `New message from ${m.name}`,
		text: rows.map(([k, v]) => `${k}: ${v}`).join('\n\n'),
		html: rows.map(([k, v]) => `<p><strong>${k}</strong><br>${esc(v).replace(/\n/g, '<br>')}</p>`).join(''),
	});
}
