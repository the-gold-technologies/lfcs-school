# Little Flower Group of Schools — Website

The public website for the Little Flower Group of Schools, live at [lfcsschools.com](https://lfcsschools.com). Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

All content (page copy, images, menus, footer, SEO, news, city pages, blog posts) comes from the LFCS CMS (`cms-lfcs`). If the CMS can't be reached, the site renders the bundled copy in `src/content/cms-snapshot.json`.

---

## Pages

| Route                                                                                    | Content                                                                                                                                                                  |
| :--------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                                                                      | Home                                                                                                                                                                     |
| `/about`, `/academics`, `/admissions`, `/experience`, `/gallery`, `/careers`, `/contact` | Static pages, edited under **Pages** in the CMS                                                                                                                          |
| `/our-school`                                                                            | Campuses                                                                                                                                                                 |
| `/news-&-events`                                                                         | News & events                                                                                                                                                            |
| `/school-franchise`                                                                      | Start a School                                                                                                                                                           |
| `/school-franchise/[city]`                                                               | One dynamic page per city ("School Franchise in Azamgarh", …), from **Franchise Cities** in the CMS. The cities also fill the **Start a School** dropdown in the header. |
| `/blog`                                                                                  | Blog list. The heading is edited under **Pages → Blog** in the CMS.                                                                                                      |
| `/blog/[slug]`                                                                           | One dynamic page per blog post, from **Blog** in the CMS. Only published posts whose publish date has passed are shown.                                                  |
| `/sitemap.xml`, `/robots.txt`                                                            | Generated, including city pages and blog posts                                                                                                                           |

Every page takes its SEO (title, description, canonical URL, Open Graph image, JSON-LD schema, noindex) from the CMS. Canonical URLs are built from `SITE_URL`.

---

## Getting started

Requires Node.js 20+.

```bash
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `localhost`, not `127.0.0.1`: the dev server blocks its scripts on `127.0.0.1`, so the page loads but nothing is clickable.

### Environment variables

| Variable            | Purpose                                                                                                               |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------- |
| `CMS_URL`           | Address of the CMS, e.g. `http://localhost:3001` locally. Without it the site uses the bundled snapshot.              |
| `CMS_SHARED_SECRET` | Must match `CMS_SHARED_SECRET` in the CMS. Authorises cache refreshes and form submissions.                           |
| `SITE_URL`          | Public address of this website (`https://lfcsschools.com`), used for canonical URLs, the sitemap and structured data. |

Never commit `.env`.

---

## How content updates

- Pages fetch from the CMS and cache the result for up to an hour.
- When something is saved in the CMS, it calls this site's `/api/revalidate` with `CMS_SHARED_SECRET`, and the affected pages refresh within seconds.
- To refresh the bundled fallback copy from the CMS, run `node scripts/sync-cms-snapshot.mjs` with `CMS_URL` set.

---

## Scripts

| Script                 | Purpose                            |
| :--------------------- | :--------------------------------- |
| `npm run dev`          | Development server                 |
| `npm run build`        | Production build                   |
| `npm run start`        | Serve the production build         |
| `npm run lint`         | ESLint                             |
| `npm run format`       | Format the project with Prettier   |
| `npm run format:check` | Report files that aren't formatted |

---

## Deployment

Pushing to `main` deploys to the VPS through GitHub Actions (`.github/workflows/deploy.yml`).

When a change needs new CMS data (a new table or field), deploy the **CMS first**, then the website, so the website builds against the updated CMS.

---

## Project structure

```text
src/
├── app/                  # Routes (see Pages above)
├── components/           # Page sections, grouped by page (blog/, school-franchise/, news-&-events/, …)
├── content/
│   └── cms-snapshot.json # Fallback copy of the CMS content
└── lib/
    ├── cms.ts            # CMS fetch with cache tags
    ├── content.ts        # Content helpers (pages, cities, blog posts, …)
    ├── blogHtml.ts       # Prepares blog post HTML (heading ids for the contents list, image sizes)
    └── seo.ts            # Metadata, canonical URLs and JSON-LD
scripts/
└── sync-cms-snapshot.mjs # Refreshes cms-snapshot.json from the CMS
```
