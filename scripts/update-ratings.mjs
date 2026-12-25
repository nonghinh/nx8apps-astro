// Refreshes src/data/ratings.json from the public App Store listings.
// Run `npm run ratings`, check the diff, then commit.
import { readFile, writeFile } from 'node:fs/promises';

const file = new URL('../src/data/ratings.json', import.meta.url);
const data = JSON.parse(await readFile(file, 'utf8'));

for (const handle of ['hyper-menu', 'ang-photo-gallery']) {
	const res = await fetch(`https://apps.shopify.com/${handle}`, { headers: { 'user-agent': 'Mozilla/5.0' } });
	if (!res.ok) throw new Error(`${handle}: HTTP ${res.status}`);
	const html = await res.text();
	const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
	const r = blocks.find((b) => b.aggregateRating)?.aggregateRating;
	if (!r) throw new Error(`${handle}: no rating found on the listing`);
	data[handle] = { rating: Number(r.ratingValue), count: Number(r.ratingCount) };
	console.log(handle, data[handle]);
}
const d = new Date();
data.checked = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
await writeFile(file, JSON.stringify(data, null, 2) + '\n');
