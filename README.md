# nx8apps.com

Website for Nx8Apps and its two Shopify apps. Astro, static pages, hosted on Cloudflare Pages (build command `npm run build`, output `dist`). Only `/api/contact` runs on the server, as the Pages Function in `functions/api/contact.ts`.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # types
npm run build    # output in dist
npm run ratings  # refresh App Store ratings, then review the diff
```

## Where things are

| What | File |
| --- | --- |
| Plans, prices, FAQ, guide links, reviews | `src/data/apps.ts` |
| Ratings and the date they were checked | `src/data/ratings.json` |
| Emails, App Store links, campaign tags | `src/data/site.ts` |
| Colors, type, buttons | `src/styles/global.css` |
| Page titles, social tags, structured data | `src/layouts/Base.astro` and the top of each page |
| Dates in the sitemap | `src/pages/sitemap.xml.ts` |

## Rules worth keeping

- The two Shopify badges are official files. Don't recolor or crop them, use one Built for Shopify badge per page, and remove `BuiltBadge.astro` if ANG Extra menu loses the status.
- Reviews are quoted word for word from the App Store. Remove one if it disappears there.
- Ratings are shown as text but left out of the structured data: Google doesn't allow marking up ratings collected on another site.
- Violet is ANG Extra menu, pink is ANG Photo Gallery. The class `pink` on a page or section switches every accent below it; `sun`, `mint` and `rosy` only tint single cards.
- The ready-made menus in `Templates.astro` are the ones released in the app. Pictures live in `src/assets/templates`, copied from `web/database/data/full-menu-templates/thumbnails` in the app repo. Add a new one only after it is live for merchants.

## The live menu

`public/demo` is a sample store running the real ANG Extra menu storefront files, shown in a frame by `src/components/LiveMenu.astro`. It makes no outside requests and is marked noindex.

- To update the app: copy `app-v2.js`, `app-v2.css`, `carousel-v2.*` and `countdown.*` from `theme-app-extension/assets` in the menu app, then hover through all five menus.
- After a visible change, retake `src/assets/demo/desktop.webp` (1360 x 800, New In open) and `mobile.webp` (390 x 800). They show until the live store is ready, so they must match it.

## Contact form

Mail goes out through Amazon SES over SMTP, port 465. Set the variables from `.dev.vars.example` in the Pages project under Settings > Variables and secrets, with the login as secrets, then deploy again. The login is the SMTP user name and password from the SES console, not an AWS API key. `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` are read when the `SMTP_*` pair is missing, because the live project keeps the SMTP login under those names.

`npm run dev` doesn't run the function. To try the form locally, copy `.dev.vars.example` to `.dev.vars`, then:

```sh
npm run build && npx wrangler pages dev dist
```
