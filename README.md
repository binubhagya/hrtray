# HRTray website (Next.js)

Migration of the HRTray single-page HTML site to Next.js (App Router) + React + TypeScript + Tailwind CSS v4.

## Run

```bash
npm install
cp .env.example .env.local   # optional (Strapi settings)
npm run dev                  # http://localhost:3000
npm run lint && npm run typecheck
npm run build && npm start
```
Requires Node 20.9+.

## Structure

```
app/            layout, home page, blog/, api/ (contact, trial, revalidate), sitemap, robots
cms/            Strapi v5 project (see below)
app/styles/     original CSS, split per section, loaded in the Tailwind `components` layer
components/
  layout/       Header, Footer, ThemeToggle
  sections/     Hero, Features, HowItWorks, Impact, Pricing, Blog, Faq, CtaBanner (+ client sliders)
  dialogs/      TrialDialog, ContactDialog (react-hook-form), VideoModal
  providers/    UIProvider (toast + dialog openers, via useUI())
  ui/           Pill, Tags, LogoMark, RevealOnView, CountUp, ModalTriggers ...
lib/            content.ts (all copy), site.ts (metadata/social), utils.ts
public/         images/, video/ (copied unchanged from the source ZIP)
```
Server Components by default; only interactive pieces are Client Components.

## Styling approach
Tailwind's Preflight is **not** loaded, so the original CSS renders exactly as before. The original rules live in
`app/styles/*.css` (layer `components`); Tailwind utilities (layer `utilities`) replace the former inline styles and always win.
`overrides.css` must stay last (see comment inside).

## Strapi CMS (`cms/`)

Strapi v5 project that manages the site content.

| Content type | Kind | Used for |
|---|---|---|
| Blog Post (title, slug, excerpt, tag, readTime, publishedOn, cover, coverAlt, markdown body) | draft & publish | home teaser, `/blog`, `/blog/[slug]` |
| FAQ, Feature, How-it-works Step | draft & publish | home page sections (ordered by `order`) |
| Contact Submission, Trial Lead | create-only | saved from the website forms |

**Set up**
```bash
cd cms && cp .env.example .env     # fill the secrets (command in the file)
npm install
SEED_ON_BOOT=true npm run develop  # first run only: imports the current site content; admin at http://localhost:1337/admin
```
1. Create the admin user in the browser.
2. Settings -> API Tokens -> create a token (Custom: `create` on Contact Submission + Trial Lead, `find`/`findOne` on the rest, or Full access).
3. In the Next.js `.env.local` set `STRAPI_URL`, `STRAPI_API_TOKEN`, `REVALIDATE_SECRET`.
4. Optional, for instant updates: Settings -> Webhooks -> URL `https://<site>/api/revalidate`, header `x-revalidate-secret: <REVALIDATE_SECRET>`, events: entry publish/unpublish/update.

How it connects: `lib/strapi.ts` (REST client) and `lib/cms.ts` (loaders). If `STRAPI_URL` is unset, Strapi is down, or a collection is empty, the site shows the built-in copy from `lib/content.ts`, so it never renders blank. Pages refresh from Strapi every 60s (or immediately via the webhook). Public read access to the four content types is granted automatically on Strapi boot (`cms/src/index.ts`).

Deploy Strapi separately (Node host + Postgres: set `DATABASE_CLIENT=postgres`, `DATABASE_URL`). Uploaded images need persistent storage or an upload provider (S3/Cloudinary).

## Still required
1. **Strapi blog bodies** - seeded posts only contain their excerpt as body; the original site had no articles. Write the real articles in Strapi.
2. **Login** - links point to `#login` (no target in the original); add the app sign-in URL (Header.tsx).
3. **EULA / Privacy Policy** - links are `#` (Footer.tsx).
4. **Favicon / OG image** - none in the source; Open Graph uses the hero poster.
5. Pricing, stats and hero copy are still in code (`lib/content.ts`); add Strapi types for them if editors need them.

## Notes vs. the original
- The source was a single page, so there is one route (`/`); no About/Pricing/etc. pages were invented.
- Omitted dead code: the hidden demo dashboard ("Interactive dashboard (kept, hidden)"), the `display:none` trust strip, unused CSS rules, and the `prefers-color-scheme` dark rules that could never apply (the page always set `data-theme="light"`).
- Framer Motion and Lucide were not added: all animations are CSS and all icons were inline SVG in the original.
