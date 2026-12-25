import extraIcon from '../assets/icons/extra-menu.png';
import galleryIcon from '../assets/icons/photo-gallery.png';
import ratings from './ratings.json';

export interface Plan {
	name: string;
	price: string;
	year?: string;
	summary: string;
	features: string[];
}

const EXTRA_DOCS = 'https://menudocs.nx8apps.com';
const GALLERY_DOCS = 'https://angdocs.nx8apps.com';

export const extraMenu = {
	key: 'menu' as const,
	name: 'ANG Extra menu',
	handle: 'hyper-menu',
	path: '/apps/extra-menu',
	kind: 'Mega menu app',
	short: 'Mega, tab and dropdown menus, plus a menu made for phones.',
	icon: extraIcon,
	docs: EXTRA_DOCS,
	...ratings['hyper-menu'],
	trial: 'Paid plans start with a 14-day free trial.',
	plans: [
		{
			name: 'Free', price: '0', summary: 'A full mega menu for one store.',
			features: ['Mega menu and dropdown menu', 'Products and images in the menu', 'Animations and effects', 'Mobile menu', 'Breadcrumbs from your menu', 'Email support'],
		},
		{
			name: 'Premium', price: '5.99', year: '59.90', summary: 'Several menus, languages and a mobile design of its own.',
			features: ['Everything in Free', 'Tab menu, custom HTML, contact form', 'Badges and image effects', 'Multiple menus and languages', 'Separate design for mobile', 'Live chat support'],
		},
		{
			name: 'VIP', price: '7.99', year: '79.90', summary: 'A menu per market, and numbers on every link.',
			features: ['Everything in Premium', 'Products from a collection', 'Product and image sliders', 'A menu for each market', 'Click statistics for menu links', 'Priority live chat'],
		},
	] satisfies Plan[],
	guides: [
		['Quick start', `${EXTRA_DOCS}/quick-start`, 'From an empty app to a live menu.'],
		['Import a menu from Shopify', `${EXTRA_DOCS}/import-shopify-menu`, 'Keep the links you already have.'],
		['Tab and dropdown menus', `${EXTRA_DOCS}/tab-and-tree-menus`, 'When to use each type.'],
		['Design the mobile menu', `${EXTRA_DOCS}/mobile-menu-design`, 'Set up phones apart from desktop.'],
		['Menus for each market', `${EXTRA_DOCS}/create-menus-for-each-market`, 'One menu for the US, another for Europe.'],
		['Menu analytics', `${EXTRA_DOCS}/menu-analytics`, 'See which links get clicked.'],
	] as [string, string, string][],
	faq: [
		['Is there a free mega menu app for Shopify?', 'Yes. ANG Extra menu has a Free plan with mega menus, dropdown menus, products and images in the menu, animations and a mobile menu. You can stay on it for as long as you like.'],
		['Do I need to know code?', 'No. You build the menu in a visual editor and turn it on with a switch in the Shopify theme editor. Custom CSS and HTML are there if you want them.'],
		['Will it work with my theme?', 'It works with Online Store 2.0 themes and with page builders such as PageFly, GemPages, EComposer and Shogun. If the menu lands in the wrong place on your theme, support can help you set it up.'],
		['Can I keep the menu I already have in Shopify?', 'Yes. Import it from Online Store → Navigation and every item keeps its link. The import is a copy, so your original menu stays as it is.'],
		['Can phones have a different menu from desktop?', 'Yes. The Free plan includes a mobile menu built from the same items. On Premium you can give it its own design, or publish a separate menu for phones only.'],
		['Can I show a different menu in each country?', 'Yes, on the VIP plan. Build one menu for each Shopify market and publish it there. Translations for your store languages start on Premium.'],
		['What happens to my menu if I downgrade?', 'Nothing is deleted. Features above your new plan stop showing on your store until you upgrade again.'],
	] as [string, string][],
};

export const photoGallery = {
	key: 'gallery' as const,
	name: 'ANG Photo Gallery',
	handle: 'ang-photo-gallery',
	path: '/apps/photo-gallery',
	kind: 'Photo gallery and lookbook app',
	short: 'Galleries and lookbooks with products tagged on the photos.',
	icon: galleryIcon,
	docs: GALLERY_DOCS,
	...ratings['ang-photo-gallery'],
	trial: 'You can move between plans at any time.',
	plans: [
		{
			name: 'Free', price: '0', summary: 'One gallery to try on your store.',
			features: ['1 gallery, 15 photos', 'Grid, masonry, stack and list layouts', 'Lightbox and captions', 'Optimized photos, lazy loading', 'Email support'],
		},
		{
			name: 'Basic', price: '3.99', year: '39.90', summary: 'Photos that link straight to products.',
			features: ['5 galleries, 150 photos', 'Product tags and Shop the look', 'Slider layout', 'Category filters', 'Live chat support'],
		},
		{
			name: 'Pro', price: '12.99', year: '129.90', summary: 'No limits on galleries or photos.',
			features: ['Unlimited galleries and photos', 'Everything in Basic', 'Translations', 'Load more as shoppers scroll', 'Priority support'],
		},
	] satisfies Plan[],
	guides: [
		['Quick start', `${GALLERY_DOCS}/quick-start`, 'Your first gallery in about five minutes.'],
		['Gallery layouts', `${GALLERY_DOCS}/gallery-layouts`, 'What each of the five layouts is good for.'],
		['Tag products in a photo', `${GALLERY_DOCS}/tag-products-in-the-photo`, 'Put a price on what shoppers see.'],
		['Shop the look', `${GALLERY_DOCS}/shop-the-look`, 'One photo, its products beside it.'],
		['Category filters', `${GALLERY_DOCS}/gallery-filters`, 'Let shoppers switch between groups.'],
		['Upload photos', `${GALLERY_DOCS}/upload-photos`, 'From your computer, products or Shopify Files.'],
	] as [string, string, string][],
	faq: [
		['Is ANG Photo Gallery free?', 'There is a Free plan with one gallery and 15 photos in grid, masonry, stack or list layout, with a lightbox. Paid plans add product tags, the slider layout and more photos.'],
		['How do I add a photo gallery to a Shopify page?', 'Create the gallery in the app, click Add to theme, and place the gallery block in the Shopify theme editor. Later changes you save in the app show on your store within a few seconds.'],
		['Can shoppers buy from a photo?', 'Yes, on Basic and Pro. Tag products on a photo and shoppers see the price and a buy button. The button can add to cart, open the product page or go to checkout.'],
		['Will photos slow my store down?', 'The app compresses each photo and serves a size that fits the screen. Photos further down the page load only when shoppers scroll to them.'],
		['What is a Shop the look gallery?', 'A photo on one side and the products in it on the other, each with its price and a buy button. It suits an outfit, a lookbook or a room.'],
		['Where can my photos come from?', 'Your computer, up to 20 at a time, your Shopify Files, or the images already on your products.'],
	] as [string, string][],
};

export const apps = [extraMenu, photoGallery];
export type App = typeof extraMenu | typeof photoGallery;

export const ratingsChecked = new Date(`${ratings.checked}T12:00:00Z`).toLocaleDateString('en-US', {
	month: 'long', year: 'numeric', timeZone: 'UTC',
});

/** Public five-star reviews on the App Store, each one complete and word for word, typos included.
    Copied on 2026-12-25. Don't shorten or join sentences: pick a shorter review instead. */
export const reviews = [
	{ by: "TAKA Jewellery", from: "Singapore", app: extraMenu, text: "Menu feels fast and smooth on website, less buggy compared to competitors. New Shopify users can give this a try. Free plan works for most basic store navigation." },
	{ by: "Cash&Nico", from: "United States", app: extraMenu, text: "Amazing app. It has so much functionality and the customization options are vast. Also, customer support is excellent - always fast, knowledgeable, and nice. Highly recommend!" },
	{ by: "Patty Q's Jewelry Inc", from: "United States", app: extraMenu, text: "This app was the easiest to navigate with all the features I was looking for, at the best price! The support team is also extremely helpful and quick." },
	{ by: "Simple Shapes", from: "United States", app: photoGallery, text: "Great app for photo gallery with lots of customization options. The best part is the superb support they provide. Highly recommended!" },
	{ by: "Displayshop.nl", from: "Netherlands", app: extraMenu, text: "Amazing app. Easy to use and great support. Had a couple issues when publishing, but support helped us out very fast. And most importantly, the menu looks very good." },
	{ by: "Adam Young Eyewear", from: "Türkiye", app: extraMenu, text: "This is the best & easy to use menu app i have ever seen. And thanks to Max from live support for helped me a lot :)" },
	{ by: "Schuhbidu24", from: "Germany", app: extraMenu, text: "Easy to use app and superb service and support. I requested a little customizing which was not supported out of the box. The developer incorporated my wishes immediately." },
	{ by: "Animus Medicus GmbH", from: "Germany", app: extraMenu, text: "I tested a lot of menu apps. this one is the best for us" },
	{ by: "Fattal Online", from: "Lebanon", app: extraMenu, text: "This is a great app with lots of useful features. The support team are very knowledgeable and they respond almost instantly!" },
	{ by: "Drummers Paradise", from: "Australia", app: extraMenu, text: "This is an absolutely fantastic app, and the support is 100%. Would definitely recommend to anybody!" },
];
