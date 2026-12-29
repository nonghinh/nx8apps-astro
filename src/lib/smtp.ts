/** A small SMTP client for one message over a socket that is already encrypted. */

export interface Duplex { readable: ReadableStream<Uint8Array>; writable: WritableStream<Uint8Array>; close(): Promise<void> }
export interface Mail { from: string; fromName: string; to: string; replyTo: string; subject: string; text: string; html: string }

const bytes = (s: string) => new TextEncoder().encode(s);
const b64 = (s: string) => btoa(String.fromCharCode(...bytes(s)));
const wrap = (s: string) => b64(s).replace(/.{76}/g, '$&\r\n');

/** Encodes a header in pieces of 10 characters, since one encoded word may be 75 characters at most. */
const header = (s: string) => (/^[\x20-\x7e]*$/.test(s) ? s : ([...s].join('').match(/.{1,10}/gsu) ?? []).map((p) => `=?UTF-8?B?${b64(p)}?=`).join('\r\n '));

export function buildMessage(m: Mail) {
	const boundary = `b-${crypto.randomUUID()}`;
	const part = (type: string, body: string) => [`--${boundary}`, `Content-Type: ${type}; charset=utf-8`, 'Content-Transfer-Encoding: base64', '', wrap(body)];
	const name = m.fromName.replace(/["\\\r\n]/g, '');
	return [
		`From: ${/^[\x20-\x7e]*$/.test(name) ? `"${name}"` : header(name)} <${m.from}>`,
		`To: <${m.to}>`,
		// An address with other letters would need an extension; it is in the body anyway.
		...(/^[\x21-\x7e]+$/.test(m.replyTo) ? [`Reply-To: <${m.replyTo}>`] : []),
		`Subject: ${header(m.subject.replace(/[\r\n]+/g, ' '))}`,
		`Date: ${new Date().toUTCString().replace('GMT', '+0000')}`,
		`Message-ID: <${crypto.randomUUID()}@${m.from.split('@')[1]}>`,
		'MIME-Version: 1.0',
		`Content-Type: multipart/alternative; boundary="${boundary}"`,
		'',
		...part('text/plain', m.text),
		...part('text/html', m.html),
		`--${boundary}--`,
	].join('\r\n');
}

export async function smtpSend(socket: Duplex, login: { user: string; pass: string }, mail: Mail, timeout = 15000) {
	const reader = socket.readable.getReader();
	const writer = socket.writable.getWriter();
	const decoder = new TextDecoder();
	let buffer = '';

	/** Waits for one full reply. Its last line has a space after the code. */
	const expect = async (code: number, step: string) => {
		for (;;) {
			const last = /^(\d{3}) .*\r\n/m.exec(buffer);
			if (last) {
				const reply = buffer.slice(0, last.index + last[0].length).trim();
				buffer = buffer.slice(last.index + last[0].length);
				if (Number(last[1]) !== code) throw new Error(`SMTP ${step}: ${reply.slice(0, 300)}`);
				return;
			}
			const { value, done } = await reader.read();
			if (done) throw new Error(`SMTP ${step}: the connection closed`);
			buffer += decoder.decode(value, { stream: true });
		}
	};
	const say = async (line: string, code: number, step: string) => {
		await writer.write(bytes(`${line}\r\n`));
		await expect(code, step);
	};
	const talk = async () => {
		await expect(220, 'greeting');
		await say('EHLO nx8apps.com', 250, 'EHLO');
		await say('AUTH LOGIN', 334, 'AUTH');
		await say(b64(login.user), 334, 'user');
		await say(b64(login.pass), 235, 'login');
		await say(`MAIL FROM:<${mail.from}>`, 250, 'sender');
		await say(`RCPT TO:<${mail.to}>`, 250, 'recipient');
		await say('DATA', 354, 'DATA');
		// No line can start with a dot: the headers are fixed and the bodies are base64.
		await say(`${buildMessage(mail)}\r\n.`, 250, 'message');
		// The message is accepted, so a problem while saying goodbye doesn't matter.
		await writer.write(bytes('QUIT\r\n')).catch(() => {});
	};

	let timer: ReturnType<typeof setTimeout> | undefined;
	const late = new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error('SMTP: timed out')), timeout); });
	const work = talk();
	work.catch(() => {}); // Already reported when the timeout wins.
	try {
		await Promise.race([work, late]);
	} finally {
		clearTimeout(timer);
		await socket.close().catch(() => {});
	}
}
