# Anish Gyawali — Official Website

Source for **https://www.anishgyawali.info.np/** — the portfolio of Anish Gyawali, an Electrical & Electronics Engineering student at KNPI, trained barista, video editor, web designer and digital content creator in Nepal.

Built with React 19, TypeScript, Vite and GSAP. The home page is an animated single page; six additional pages are generated as static, JavaScript-free HTML at build time.

## Pages

| URL | Source |
| --- | --- |
| `/` | `src/App.tsx` (animated home, prerendered into `index.html`) |
| `/about/` | `src/data/pages.ts` → `scripts/generate-pages.mjs` |
| `/portfolio/` | same |
| `/video-editing/` | same |
| `/web-design/` | same |
| `/content-creation/` | same |
| `/contact/` | same |
| `/share/` | `public/share/index.html` (motion share kit) |

## Commands

```bash
npm install
npm run dev            # local dev server
npm run seo            # regenerate robots.txt, sitemap.xml, llms*.txt, llms/**, JSON-LD, Markdown mirrors
npm run build:static   # tsc --noEmit && vite build && prerender home && vite build
npm run build          # plain vite build
```

`npm run seo` writes generated files into `public/`; `npm run build:static` prerenders the home page `#root` into `dist/index.html` and rebuilds.

## Structure

- `src/data/portfolio.ts` — profile, FAQ, skills, services, projects, social links.
- `src/data/pages.ts` — content for the six static pages.
- `src/components/` — home-page sections (hero, about, work, skills, services, FAQ, footer).
- `scripts/prerender.mjs` — snapshots the rendered home page into `index.html`.
- `scripts/generate-seo.mjs` — robots.txt, sitemap.xml, `llms.txt`, `llms-full.txt`, `llms/**` Markdown, home JSON-LD.
- `scripts/generate-pages.mjs` — static HTML for the six sub-pages (inline CSS, no JS).
- `public/` — images, favicons, `share/`, `llms/**`, generated pages.

## SEO / AEO

- `sitemap.xml` (8 URLs), `robots.txt` allowing Googlebot, Bingbot and AI crawlers.
- `llms.txt` / `llms-full.txt` and per-page Markdown mirrors under `llms/`.
- JSON-LD: `WebSite`, `ProfilePage`, `Person`, `FAQPage`, `ItemList`, `BreadcrumbList`, plus page types.
- SEO audit and keyword notes live in the parent workspace at `seo-audit/MASTER-SEO-REPORT.md` (not committed here).

## Deploy

Hosted on Vercel (project `ag-sky-portfolio`). From this directory:

```bash
npx vercel --prod
```

`vercel.json` holds canonical redirects (https + www + trailing slash), cache headers and Markdown content types.
