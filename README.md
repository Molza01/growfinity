# Growfinity

Marketing website for Growfinity (Grow Finity Digital Solutions): React + Vite + TypeScript + Tailwind v4 frontend, Express + MongoDB backend.

## Run locally

1. Install Node 20+ and MongoDB (or use an Atlas connection string).
2. `cp .env.example .env` and set `MONGODB_URI`.
3. `npm install`
4. `npm run dev` starts the API (http://localhost:4000) and the site (http://localhost:5173, proxies `/api`).

Production: `npm run build` then `npm start`. Express serves `dist/`, the API, `sitemap.xml`, `robots.txt`, and injects per-page title/description/Open Graph tags (including per-article tags) into the HTML for crawlers. Set `SITE_URL` to the public URL and `TRUST_PROXY=1` behind a reverse proxy.

## Contact details (no placeholders are hardcoded)

Set in `.env` (frontend values are public): `VITE_WHATSAPP_NUMBER` (digits with country code, e.g. `919876543210`), `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, and `VITE_SOCIAL_INSTAGRAM/FACEBOOK/LINKEDIN/YOUTUBE`. Until set, the floating WhatsApp button routes to the contact page and the UI shows "To be added". Restart `npm run dev` / rebuild after changing them.

Optional inquiry emails: fill the `SMTP_*`, `MAIL_FROM`, `MAIL_TO` variables. Inquiries are always saved to MongoDB (`inquiries` collection) regardless.

## Content

- **Blog:** add documents to the `blogposts` collection with `isPublished: true`. Fields: `title`, `excerpt`, `content`, `category`, optional `coverImage {url, alt}`, `seo`, `tags`. The slug is generated from the title. Content supports `## Heading`, `### Subheading`, `- list`, `**bold**` and blank-line separated paragraphs. Mark development content `isSample: true` (shown with a "Sample" label).
- **Portfolio:** add documents to `projects` (`type`: `website | ad-campaign | social-creative | case-study`, `isPublished: true`). The homepage shows a designed empty state until then.
- **Team:** edit `client/src/config/team.ts`.
- **Services, process, industries copy:** `client/src/data/content.ts`. Page meta: `shared/seo.ts`.

## Structure

```
client/src   components/ sections/ pages/ config/ data/ hooks/ lib/
server/      config/ models/ routes/ controllers/ middleware/ utils/
shared/      Zod contact schema + SEO meta (used by both sides)
```

API: `POST /api/contact`, `GET /api/blog` (`page, limit, category, q`), `GET /api/blog/categories`, `GET /api/blog/:slug`, `GET /api/projects`, `GET /api/projects/:slug`, `GET /api/health`.

## Notes

- The logo is a JPEG on a light background, so it is only used on light surfaces (navbar, footer). Provide an SVG/transparent PNG to use it on dark sections.
- Vite is invoked with `--config vite.config.ts` in the npm scripts: with Vite 8, default config discovery fails to resolve the `client/` root.
