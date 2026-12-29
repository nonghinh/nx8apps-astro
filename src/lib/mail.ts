import { AwsClient } from 'aws4fetch';

export interface ContactMessage { name: string; email: string; store: string; message: string }
export type MailEnv = Partial<Record<'AWS_REGION' | 'AWS_ACCESS_KEY_ID' | 'AWS_SECRET_ACCESS_KEY' | 'FROM_EMAIL' | 'FROM_NAME' | 'TO_EMAIL', string>>;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Sends through the SES HTTP API. Env names match the previous site. */
export async function sendContactMail(m: ContactMessage, env: MailEnv) {
	if (!env.AWS_ACCESS_KEY_ID || !env.AWS_SECRET_ACCESS_KEY) throw new Error('AWS_ACCESS_KEY_ID or AWS_SECRET_ACCESS_KEY is not set');
	const from = `"${env.FROM_NAME || 'Nx8Apps Contact Form'}" <${env.FROM_EMAIL || 'delivery@nx8apps.com'}>`;
	const rows = [['Name', m.name], ['Email', m.email], ['Store', m.store], ['Message', m.message]].filter(([, v]) => v);
	const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n\n');
	const html = rows.map(([k, v]) => `<p><strong>${k}</strong><br>${esc(v).replace(/\n/g, '<br>')}</p>`).join('');
	const utf8 = (Data: string) => ({ Data, Charset: 'UTF-8' });

	const region = env.AWS_REGION || 'us-east-1';
	const aws = new AwsClient({ accessKeyId: env.AWS_ACCESS_KEY_ID, secretAccessKey: env.AWS_SECRET_ACCESS_KEY, region, service: 'ses', retries: 2 });
	const res = await aws.fetch(`https://email.${region}.amazonaws.com/v2/email/outbound-emails`, {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({
			FromEmailAddress: from,
			Destination: { ToAddresses: [env.TO_EMAIL || 'contact@nx8apps.com'] },
			ReplyToAddresses: [m.email],
			Content: { Simple: { Subject: utf8(`New message from ${m.name}`), Body: { Html: utf8(html), Text: utf8(text) } } },
		}),
	});
	if (!res.ok) throw new Error(`SES ${res.status}: ${(await res.text()).slice(0, 300)}`);
}
