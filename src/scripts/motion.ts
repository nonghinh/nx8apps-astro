// Movement while the page scrolls. Two kinds:
//  1. Things come up into place the first time they scroll in, one after another inside a group.
//  2. [data-scroll] follows the scroll position itself: "land" tips the live demo flat,
//     "drift" slides a row of the template wall, "grow" lets a panel reach full size.
// Nothing here runs with reduced motion, and without JavaScript everything is simply in place.

/** Each group arrives together; its children follow each other. */
const GROUPS = [
	'.head', '.split', '.top', '.types', '.bento', '.steps', '.uses', '.prices', '.plans', '.guides', 'dl.more',
	'goal-picker', '.goals', 'menu-looks', '.photos', '.faq', '.phonebox', '.copy', '.pills', 'review-row',
];
const EASE = 'cubic-bezier(0.16, 0.84, 0.3, 1)';

function arrivals() {
	const items = GROUPS.flatMap((g) => [...document.querySelectorAll<HTMLElement>(`main ${g}`)])
		.flatMap((group) => [...group.children] as HTMLElement[])
		// A child that is a group itself would move twice.
		.filter((el) => !GROUPS.some((g) => el.matches(g)));
	const far = innerWidth < 700 ? 36 : 64;
	const waiting = new Set<Element>();
	let first = true;

	const seen = new IntersectionObserver((entries) => {
		const now = entries.filter((e) => e.isIntersecting);
		if (first) {
			// Whatever is on screen at the start stays as it is, so the first view never blinks.
			first = false;
			for (const e of entries) {
				if (e.isIntersecting) seen.unobserve(e.target);
				else { waiting.add(e.target); e.target.classList.add('waiting'); }
			}
			return;
		}
		const order = new Map<Element | null, number>();
		for (const e of now) {
			const el = e.target as HTMLElement;
			seen.unobserve(el);
			if (!waiting.delete(el)) continue;
			if (e.boundingClientRect.bottom < 0) {
				el.classList.remove('waiting'); // already scrolled past
				continue;
			}
			const n = order.get(el.parentElement) ?? 0;
			order.set(el.parentElement, n + 1);
			el.classList.remove('waiting');
			el.animate(
				[{ opacity: 0, translate: `0 ${far}px`, scale: 0.96 }, { opacity: 1, translate: '0 0', scale: 1 }],
				{ duration: 800, delay: Math.min(n, 5) * 90, easing: EASE, fill: 'backwards' },
			);
		}
		// Reaches far above the window, so a fast scroll can't skip past anything and leave it hidden.
	}, { rootMargin: '99999px 0px -10% 0px' });
	items.forEach((el) => seen.observe(el));
}

function follow() {
	const parts = [...document.querySelectorAll<HTMLElement>('[data-scroll]')].map((el) => ({ el, kind: el.dataset.scroll, area: el.closest<HTMLElement>('[data-scroll-area]') ?? el.parentElement!, near: false }));
	const clamp = (n: number) => Math.min(1, Math.max(0, n));
	let queued = false;
	const draw = () => {
		queued = false;
		const h = innerHeight;
		// Read everything first, then write, so the browser lays out once.
		const at = parts.map((p) => (p.near ? p.area.getBoundingClientRect() : null));
		parts.forEach((p, i) => {
			const r = at[i];
			if (!r) return;
			if (p.kind === 'land') {
				const left = 1 - clamp(scrollY / (h * 0.42));
				p.el.style.transform = left ? `perspective(1600px) rotateX(${(left * 11).toFixed(2)}deg) scale(${(1 - left * 0.045).toFixed(4)})` : '';
			} else if (p.kind === 'grow') {
				const left = 1 - clamp((h - r.top) / (h * 0.7));
				p.el.style.transform = left ? `translateY(${(left * 60).toFixed(1)}px) scale(${(1 - left * 0.1).toFixed(4)})` : '';
			} else {
				const through = clamp((h - r.top) / (h + r.height)) - 0.5;
				p.el.style.transform = `translate3d(${(through * Number(p.el.dataset.by)).toFixed(2)}%, 0, 0)`;
			}
		});
	};
	const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
	const near = new IntersectionObserver((entries) => {
		for (const e of entries) for (const p of parts) if (p.area === e.target) p.near = e.isIntersecting;
		ask();
	}, { rootMargin: '120px' });
	new Set(parts.map((p) => p.area)).forEach((a) => near.observe(a));
	addEventListener('scroll', ask, { passive: true });
	addEventListener('resize', ask);
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
	arrivals();
	follow();
}
