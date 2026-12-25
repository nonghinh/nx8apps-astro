export const SITE = 'https://www.nx8apps.com';
export const EMAIL = 'contact@nx8apps.com';
export const SUPPORT = 'support@nx8apps.com';
export const DEVELOPER = 'https://apps.shopify.com/partners/nong-hinh';
export const START_STORE =
	'https://www.shopify.com/online?utm_source=ANG&utm_medium=comarketing&utm_campaign=home';

/** App Store link with campaign tags, so installs from this site show up in the Partner Dashboard. */
export const install = (handle: string, campaign: string) =>
	`https://apps.shopify.com/${handle}?utm_source=nx8apps.com&utm_medium=website&utm_campaign=${campaign}`;
