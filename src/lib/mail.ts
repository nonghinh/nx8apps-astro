import nodemailer from 'nodemailer';
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';

export interface ContactMessage { name: string; email: string; store: string; message: string }

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Sends through SES, over the SDK or SMTP. Env names match the previous site. */
export async function sendContactMail(m: ContactMessage) {
	const env = process.env;
	const from = { name: env.FROM_NAME || 'Nx8Apps Contact Form', address: env.FROM_EMAIL || 'delivery@nx8apps.com' };
	const to = env.TO_EMAIL || 'contact@nx8apps.com';
	const subject = `New message from ${m.name}`;
	const rows = [['Name', m.name], ['Email', m.email], ['Store', m.store], ['Message', m.message]].filter(([, v]) => v);
	const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n\n');
	const html = rows.map(([k, v]) => `<p><strong>${k}</strong><br>${esc(v).replace(/\n/g, '<br>')}</p>`).join('');

	if (env.EMAIL_PROVIDER === 'smtp') {
		await nodemailer.createTransport({
			host: env.SMTP_HOST || 'email-smtp.us-east-1.amazonaws.com',
			port: Number(env.SMTP_PORT || 587),
			secure: env.SMTP_SECURE === 'true',
			auth: { user: env.SMTP_USERNAME || '', pass: env.SMTP_PASSWORD || '' },
		}).sendMail({ from, to, replyTo: m.email, subject, text, html });
		return;
	}
	const utf8 = (Data: string) => ({ Data, Charset: 'UTF-8' });
	await new SESClient({
		region: env.AWS_REGION || 'us-east-1',
		credentials: { accessKeyId: env.AWS_ACCESS_KEY_ID || '', secretAccessKey: env.AWS_SECRET_ACCESS_KEY || '' },
	}).send(new SendEmailCommand({
		Source: `"${from.name}" <${from.address}>`,
		Destination: { ToAddresses: [to] },
		ReplyToAddresses: [m.email],
		Message: { Subject: utf8(subject), Body: { Html: utf8(html), Text: utf8(text) } },
	}));
}
