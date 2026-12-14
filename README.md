# SYLOG Engineering – Corporate Website

React 18 · Vite 5 · React Router 6 · Tailwind 3 · Framer Motion · EmailJS. No backend, no database.

## Run
```bash
npm install
cp .env.example .env     # then fill in values
npm run dev              # local development
npm run build            # production build + static prerender into dist/
```
`npm run build` renders every public page to static HTML (`dist/<route>/index.html`), then generates `sitemap.xml` and `robots.txt`. The browser hydrates the pages afterwards.

## Contact form (EmailJS)
1. Create an EmailJS account, add an **Email Service** connected to the owner-approved business mailbox.
2. Create a **Template** using these variables: `{{from_name}}`, `{{first_name}}`, `{{last_name}}`, `{{organization}}`, `{{business_email}}`, `{{phone}}`, `{{area_of_interest}}`, `{{project_description}}`. Set Reply-To to `{{reply_to}}`.
3. Put Service ID, Template ID and Public Key in `.env` (locally) and in Vercel → Settings → Environment Variables.
4. Send a test inquiry before launch. Until all three variables exist the form shows an honest "not connected" message and sends nothing.
5. In EmailJS, restrict allowed domains and enable its rate limits.
Spam protection: hidden honeypot field + client-side limit (1 per 30 s, 3 per hour).

## Deploy (Vercel)
Push to GitHub → import in Vercel → framework Vite, build `npm run build`, output `dist`. Add the env vars above. `vercel.json` sets caching and security headers.

## SEO / launch indexing
`robots.txt` **blocks all crawlers by default** (staging safety). On launch approval set `VITE_ALLOW_INDEXING=true` and `VITE_SITE_URL=<real domain>` and redeploy. Page titles/descriptions live in `src/data/seo.js` and `src/data/services.js` / `markets.js`. Titles from the SYLOG document are marked "approved"; the others follow the same pattern and need owner confirmation. Social sharing image: `public/images/og-default.jpg`.

## Updating content (all in `src/data/`)
- `company.js` – intro, about, values, lifecycle, why SYLOG, technology, **contact details** (`contact.email/phone/address/mapEmbedUrl`) and `social` links. Everything stays hidden until filled in.
- `services.js`, `markets.js` – approved copy, offerings, images, SEO.
- `articles.js` – add an article with `published: true` and **Insights** appears in the menu, footer and sitemap automatically.
- `projects.js` + `site.js` – add approved projects (`approved: true`) and set `publication.experience = true` to publish **Experience**.
Unpublished pages return the 404 page and are excluded from the sitemap.

## Images
Photos in `public/images/` (WebP, 900 px + full-size variants) come from the illustrative images in the SYLOG document. **Confirm image rights before launch** and do not present them as SYLOG projects. Third-party software screenshots in the document were deliberately not used. Register new images in `src/lib/imageMeta.js`. Logo: `src/assets/logos/` (margins trimmed only; emblem unchanged).

## Not included / needs owner input
Verified contact details, legal entity name, privacy policy page, analytics consent, approved biographies/projects/articles, Google Maps address, domain purchase.
