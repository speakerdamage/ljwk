# LJWK

Personal website built on Astro.js.

## Tech stack

|               |                                                                    |
| ------------- | ------------------------------------------------------------------ |
| Framework     | [Astro](https://astro.build) 7 (static output)                     |
| Language      | TypeScript (data, config, scripts)                                 |
| Styling       | Plain CSS with design tokens (no CSS framework)                    |
| Interactivity | Small vanilla TypeScript `<script>`s, bundled and inlined by Astro |
| Integrations  | `@astrojs/sitemap`, `@astrojs/rss`                                 |
| Dev tooling   | `@astrojs/check`, `typescript`                                     |

## Requirements

- **Node.js 22.12.0 or newer** (required by Astro 7). An `.nvmrc` is included.
- npm 9.6.5+ (or pnpm / yarn)

## Development

```bash
npm run dev
```

Open http://localhost:4321.

## Build

```bash
npm run build
```

The static site is written to `dist/`.

## Preview

```bash
npm run preview
```

Serves the production build locally.

## Type check

```bash
npm run check
```

## Project structure

```text
├── astro.config.mjs        Site URL, base path, sitemap, fonts
├── public/
│   ├── favicon.svg         Flower monogram favicon
│   ├── og-default.jpg      Default social sharing image (1200×630)
│   └── images/             All photography (WebP)
├── docs/featured.jpg       Featured image for README and the Astro catalog (not used by the site)
└── src/
    ├── assets/fonts/       Inter Tight + Instrument Serif (WOFF2, OFL)
    ├── components/         Section and UI components
    │   └── icons/IconSprite.astro
    ├── config/site.ts      Studio name, contact, hours, socials, forms, SEO
    ├── content/blog/       Blog posts (Markdown)
    ├── content.config.ts   Blog collection schema
    ├── data/               Home-page content: classes, schedule, coaches, …
    ├── layouts/            BaseLayout, PageLayout, BlogPostLayout
    ├── pages/              /, /contact, /blog, /blog/[slug], 404, rss.xml, robots.txt
    ├── styles/             tokens.css, global.css, components.css, pages.css
    ├── utils/              URL, date, post and structured-data helpers
    └── types.ts            Types for all config and data
```

Only these routes exist: `/`, `/contact`, `/blog`, `/blog/[slug]` and the 404 page. All other nav items are sections of the home page, linked with `/#classes`, `/#schedule` and so on, so they work from every page.

## Customization

**Colors.** Edit the custom properties in `src/styles/tokens.css` (`--color-ink`, `--color-stone`, `--color-muted`, `--color-line`, `--color-mist`, `--color-sand`, `--color-white`, `--glass`, `--glass-strong`). `--color-muted` is slightly darker than in the original HTML design (`#72706A` instead of `#A3A09A`) so small text meets WCAG AA contrast.

**Typography.** Fonts are declared in `astro.config.mjs` (`fonts`) and used through `--font-sans` / `--font-serif` in `tokens.css`. To switch typefaces, drop new WOFF2 files into `src/assets/fonts/`, update the `fonts` entries, and keep the CSS variable names.

**Hero.** `hero` in `src/data/home.ts`: the headline words (`serif: true` renders a word in italic serif), description, button, image and the member-count badge (remove `proof` to hide it).

**Approach pillars.** `approach.pillars` in `src/data/home.ts` is split in two: the first half is listed left of the image, the rest on the right (they stack on smaller screens).

**Focus hotspots.** Each focus area has `x` / `y` percentages that position its hotspot over the image. Adjust them if you change the photo.

**Schedule.** One entry per day; each class needs `time`, `period`, `className`, `instructor`, `duration` and can take an optional `level` and `bookingUrl`. "Reserve" falls back to `site.bookingUrl`.

**Pricing.** Each plan has `monthlyPrice` and `yearlyPrice`; set `featured: true` for the dark card. Currency and labels are in `pricing`. CTAs default to `/contact`; point `ctaUrl` at your booking or checkout page. No payment system is included.

**Retreats.** Use ISO dates (`2026-11-14`); the card formats them. Point `bookingUrl` at your booking platform.

**Images.** Put files in `public/images/` and reference them as `/images/your-file.webp`. Always write meaningful `alt` text; use `alt: ''` only for decorative images. Recommended sizes: hero 2200×1400, page heroes 2000×1125, class cards 900×720, coaches 720×960, retreats 800×1000, blog 1600×1000.

**Demo mode.** `site.isDemo` keeps the placeholder address and phone number out of the structured data. Set it to `false` once your real details are in place.

## Adding blog posts

Create a Markdown file in `src/content/blog/`. The file name becomes the URL (`my-post.md` → `/blog/my-post/`).

```md
---
title: My New Post
description: One or two sentences used on cards, in search results and social previews.
pubDate: 2026-10-01
category: Breathwork
image: /images/blog-02.webp
imageAlt: Describe the image
author: Sofia Lindqvist # optional, defaults to "Yoga Fitness Team"
tags: [breathwork, routine]
readingTime: 5 # optional, calculated automatically
draft: false # drafts show in `npm run dev` only
---

Your content here…
```

Posts are sorted newest first. The latest post is featured on `/blog`, the newest three appear on the home page and related posts are picked by category and shared tags.

## Contact form

The contact form (`src/components/ContactForm.astro`) and the newsletter form are plain HTML forms. **Out of the box they run in demo mode:** input is validated in the browser and a notice explains that nothing was sent. No data leaves the page and no API keys are included.

To connect a provider, set the endpoint in `src/config/site.ts`:

```ts
forms: {
  contactAction: 'https://formspree.io/f/your-form-id',
  newsletterAction: '',
},
```

When an endpoint is set the form submits with `method="post"` and these field names: `name`, `email`, `phone`, `topic`, `message` (plus a hidden `_gotcha` spam honeypot).

- **Formspree** — create a form, paste its endpoint as `contactAction`. `_gotcha` is Formspree's honeypot name.
- **Web3Forms** — use `https://api.web3forms.com/submit` as `contactAction` and add `<input type="hidden" name="access_key" value="YOUR_PUBLIC_KEY">` inside the form. Web3Forms access keys are designed to be public.
- **Netlify Forms** — add `name="contact"` and `data-netlify="true"` to the `<form>` element, add `<input type="hidden" name="form-name" value="contact">`, and set `contactAction` to a thank-you path such as `/contact/`. Optionally add `netlify-honeypot="_gotcha"`.
- **Your own API** — point `contactAction` at an endpoint that accepts `application/x-www-form-urlencoded` POST requests.

The newsletter form works the same way with `newsletterAction` (it sends one field, `email`) — use the form-action URL from your email provider.

## Deployment

Set `SITE_URL` to your production URL (used for canonical links, Open Graph, sitemap and RSS) on whichever host you use, or replace the demo URL fallback in `astro.config.mjs`. See `.env.example`.

- **Vercel** — import the repository; Vercel detects Astro. Build command `npm run build`, output directory `dist`. Add `SITE_URL` under _Environment Variables_.
- **Netlify** — build command `npm run build`, publish directory `dist`. Add `SITE_URL` in _Site configuration › Environment variables_.
- **Cloudflare Pages** — framework preset _Astro_, build command `npm run build`, output directory `dist`. Add `SITE_URL` (and `NODE_VERSION=22` if needed).
- **GitHub Pages** — use the official [withastro/action](https://github.com/withastro/action) workflow (see Astro's [GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/)). For a project site served from `https://<user>.github.io/<repo>/`, set `SITE_URL=https://<user>.github.io` and `BASE_PATH=/<repo>` as environment variables in the workflow's build step. All internal links and assets respect the base path.
- **Any static host** — run `npm run build` and upload the contents of `dist/`. Configure the host to serve `404.html` for missing pages.
