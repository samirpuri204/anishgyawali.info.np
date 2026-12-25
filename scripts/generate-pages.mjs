/**
 * Builds the static sub-pages (/about/, /portfolio/, /video-editing/,
 * /web-design/, /content-creation/, /contact/) into public/<slug>/index.html.
 *
 * Each page is self-contained HTML with its own title, description, canonical,
 * Open Graph tags and JSON-LD, so crawlers get the full text without JavaScript.
 *
 * Run: npm run pages   (also called by npm run seo)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(here, '..');
const pub = path.join(appDir, 'public');
const ORIGIN = 'https://www.anishgyawali.info.np';
const TODAY = '2026-12-25';
const MODIFIED = `${TODAY}T10:00:00+05:45`;

async function loadData() {
  const result = await esbuild.build({
    stdin: {
      contents: `export * from './src/data/portfolio.ts';\nexport * from './src/data/pages.ts';\n`,
      resolveDir: appDir,
      loader: 'ts',
      sourcefile: 'pages-entry.ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
  });
  const code = result.outputFiles[0].text;
  return import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
}

const data = await loadData();
const { SITE, SITE_PAGES, PROJECTS, CONNECT_LINKS } = data;

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const CSS = `
@font-face{font-family:"Archivo Black";src:url("/share/fonts/archivo-black-latin-400-normal.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Sans";src:url("/share/fonts/instrument-sans-latin-400-normal.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Sans";src:url("/share/fonts/instrument-sans-latin-500-normal.woff2") format("woff2");font-weight:500;font-display:swap}
@font-face{font-family:"Instrument Sans";src:url("/share/fonts/instrument-sans-latin-600-normal.woff2") format("woff2");font-weight:600;font-display:swap}
:root{--ink:#151515;--navy:#19364d;--paper:#fffdf6;--cream:#fbf6e6;--yellow:#f5ca62;--amber:#edb23c;--sky:#e4f2ff;--muted:#425e74;--line:#19364d29;--mono:ui-monospace,"SFMono-Regular",Consolas,monospace}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;color:var(--ink);font:500 17px/1.6 "Instrument Sans",Arial,sans-serif;background:linear-gradient(180deg,var(--sky) 0%,#f4faff 42%,#fffdf6 100%);min-height:100svh;-webkit-font-smoothing:antialiased}
a{color:var(--navy);text-underline-offset:.18em}
a:hover{color:#0f2435}
.skip{position:absolute;left:-9999px;top:0;background:var(--navy);color:#fff;padding:10px 16px;border-radius:0 0 10px 0;z-index:10}
.skip:focus{left:0}
.wrap{width:min(980px,92vw);margin-inline:auto}
header.site{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:22px 0 8px;flex-wrap:wrap}
.brand{display:inline-flex;align-items:center;gap:12px;text-decoration:none;color:var(--ink)}
.mark{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:11px;background:var(--navy);color:var(--paper);font:400 14px/1 "Archivo Black",sans-serif;letter-spacing:-.04em}
.brand b{font:600 16px/1.2 "Instrument Sans",sans-serif;letter-spacing:-.01em}
.brand small{display:block;color:var(--muted);font:600 10px/1.4 var(--mono);letter-spacing:.12em;text-transform:uppercase}
nav.site{display:flex;gap:6px;flex-wrap:wrap}
nav.site a{padding:9px 14px;border-radius:999px;text-decoration:none;font-weight:600;font-size:15px;color:var(--navy)}
nav.site a:hover,nav.site a:focus-visible{background:#ffffffb3}
nav.site a[aria-current="page"]{background:var(--navy);color:var(--paper)}
main{padding:8px 0 40px}
.crumbs{display:flex;gap:8px;align-items:center;color:var(--muted);font:600 11px/1.4 var(--mono);letter-spacing:.1em;text-transform:uppercase;margin:26px 0 0}
.crumbs a{color:var(--muted)}
.kicker{margin:26px 0 0;color:var(--navy);font:600 12px/1.4 var(--mono);letter-spacing:.14em;text-transform:uppercase}
h1{margin:14px 0 0;font:400 clamp(38px,6.2vw,68px)/.98 "Archivo Black","Arial Black",sans-serif;letter-spacing:-.045em;text-wrap:balance;max-width:18ch}
h1.wide{max-width:28ch;font-size:clamp(34px,5vw,56px);line-height:1.02}
.lede{margin:22px 0 0;max-width:64ch;color:var(--muted);font-size:clamp(18px,1.7vw,21px);line-height:1.5;text-wrap:pretty}
.rule{margin:34px 0 0;border:0;height:1px;background:var(--line)}
section.block{margin:40px 0 0;max-width:72ch}
section.block h2{font:400 clamp(26px,2.6vw,34px)/1.08 "Archivo Black",sans-serif;letter-spacing:-.035em;margin:0 0 14px}
section.block p{margin:0 0 14px;color:#1d2b36}
ul.bullets{margin:8px 0 0;padding:0;list-style:none;display:grid;gap:10px}
ul.bullets li{position:relative;padding-left:24px;color:#1d2b36}
ul.bullets li::before{content:"";position:absolute;left:2px;top:.62em;width:9px;height:9px;border-radius:2px;background:var(--amber);transform:rotate(45deg)}
ol.proj{margin:18px 0 0;padding:0;list-style:none;display:grid;gap:14px}
ol.proj li{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:18px 20px;box-shadow:0 14px 30px -24px #19364d66}
ol.proj .top{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}
ol.proj .num{color:var(--muted);font:600 11px/1.4 var(--mono);letter-spacing:.1em}
ol.proj h3{margin:0;font:600 19px/1.25 "Instrument Sans",sans-serif;letter-spacing:-.01em}
ol.proj .cat{color:var(--muted);font:600 11px/1.4 var(--mono);letter-spacing:.08em;text-transform:uppercase}
ol.proj p{margin:8px 0 0;color:#2a3b48}
ol.proj .tags{margin:10px 0 0;display:flex;gap:6px;flex-wrap:wrap}
ol.proj .tags span{font:600 11px/1 var(--mono);letter-spacing:.04em;color:var(--navy);background:#19364d12;border-radius:999px;padding:6px 10px}
ul.profiles{margin:14px 0 0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 22px}
ul.profiles a{font-weight:600}
ul.profiles span{color:var(--muted);font-size:14px;word-break:break-all;display:block}
.cta{margin:44px 0 0;display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.cta a{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;text-decoration:none;font-weight:600;border:1px solid var(--navy)}
.cta a.primary{background:var(--navy);color:var(--paper)}
.cta a.ghost{background:var(--paper);color:var(--navy)}
.cta a:hover{text-decoration:underline}
h2.related-title{font:400 clamp(22px,2.2vw,28px)/1.1 "Archivo Black",sans-serif;letter-spacing:-.03em;margin:48px 0 14px}
.related{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.related a{display:block;padding:16px 18px;border-radius:16px;border:1px solid var(--line);background:#ffffffcc;text-decoration:none;color:var(--ink)}
.related a:hover{border-color:var(--navy)}
.related b{display:block;font-weight:600;font-size:17px;color:var(--navy)}
.related span{display:block;color:var(--muted);font-size:14px;line-height:1.45;margin-top:2px}
footer.site{margin-top:56px;border-top:1px solid var(--line);padding:22px 0 34px;color:var(--muted);font-size:14px}
footer.site .row{display:flex;gap:10px 22px;flex-wrap:wrap;justify-content:space-between;align-items:center}
footer.site nav{display:flex;gap:14px;flex-wrap:wrap}
footer.site a{color:var(--muted)}
@media (max-width:680px){header.site{padding-top:16px}nav.site a{padding:8px 11px;font-size:14px}ul.profiles,.related{grid-template-columns:minmax(0,1fr)}h1{max-width:100%}}
@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
`;

function navHtml(activeSlug) {
  const items = [
    { path: '/', label: 'Home', slug: '' },
    { path: '/about/', label: 'About', slug: 'about' },
    { path: '/portfolio/', label: 'Portfolio', slug: 'portfolio' },
    { path: '/contact/', label: 'Contact', slug: 'contact' },
  ];
  return items
    .map(
      (i) =>
        `<a href="${i.path}"${i.slug === activeSlug ? ' aria-current="page"' : ''}>${esc(i.label)}</a>`,
    )
    .join('');
}

function footerNavHtml() {
  return [
    '<a href="/">Home</a>',
    ...SITE_PAGES.map((p) => `<a href="${p.path}">${esc(p.nav)}</a>`),
    '<a href="/share/">Share kit</a>',
  ].join('');
}

function projectList() {
  return PROJECTS.map(
    (p, i) => `<li>
      <div class="top"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(p.name)}</h3><span class="cat">${esc(p.category)}</span></div>
      <p>${esc(p.description)}</p>
      <div class="tags">${(p.tags || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    </li>`,
  ).join('\n');
}

function profileList() {
  const rows = [];
  for (const link of CONNECT_LINKS) {
    if (link.options?.length) {
      for (const o of link.options) rows.push({ label: `${link.label} — ${o.label}`, href: o.href });
    } else if (link.href) rows.push({ label: link.label, href: link.href });
  }
  return rows
    .map(
      (r) =>
        `<li><a href="${esc(r.href)}" rel="me noopener" target="_blank">${esc(r.label)}</a><span>${esc(r.href.replace(/^https?:\/\//, '').split('?')[0])}</span></li>`,
    )
    .join('\n');
}

function jsonLd(page, html) {
  const url = `${ORIGIN}${page.path}`;
  const pageType =
    page.slug === 'about' ? 'AboutPage' : page.slug === 'contact' ? 'ContactPage' : page.slug === 'portfolio' ? 'CollectionPage' : 'WebPage';
  const graph = [
    {
      '@type': pageType,
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'Anish Gyawali — Official Website' },
      about: { '@id': `${ORIGIN}/#person` },
      mainEntity: page.service ? { '@id': `${url}#service` } : { '@id': `${ORIGIN}/#person` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      datePublished: MODIFIED,
      dateModified: MODIFIED,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: page.nav, item: url },
      ],
    },
  ];
  if (page.service) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.service.name,
      serviceType: page.service.serviceType,
      description: page.service.description,
      url,
      provider: { '@id': `${ORIGIN}/#person` },
      areaServed: { '@type': 'Country', name: 'Nepal' },
    });
  }
  if (page.inject === 'projects') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#projects`,
      name: 'Selected projects by Anish Gyawali',
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: p.name,
          description: p.description,
          genre: p.category,
          keywords: (p.tags || []).join(', '),
          creator: { '@id': `${ORIGIN}/#person` },
        },
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function renderPage(page) {
  const url = `${ORIGIN}${page.path}`;
  const blocks = page.sections
    .map((s) => {
      const parts = [`<h2>${esc(s.heading)}</h2>`];
      (s.paragraphs || []).forEach((p) => parts.push(`<p>${esc(p)}</p>`));
      if (s.bullets?.length) {
        parts.push(`<ul class="bullets">${s.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`);
      }
      const injectAfter = page.inject === 'projects' && s.heading === 'How to read the work' ? `<ol class="proj">${projectList()}</ol>` : '';
      const injectProfiles = page.inject === 'profiles' && s.heading === 'Where to find Anish' ? `<ul class="profiles">${profileList()}</ul>` : '';
      return `<section class="block">${parts.join('\n')}${injectAfter}${injectProfiles}</section>`;
    })
    .join('\n');

  const related = page.related
    .map(
      (r) =>
        `<a href="${r.path}"><b>${esc(r.label)}</b><span>${esc(r.note)}</span></a>`,
    )
    .join('\n');

  const aboutBlock = `
    <div class="cta">
      <a class="primary" href="mailto:${SITE.email}">Email ${esc(SITE.email)}</a>
      <a class="ghost" href="/portfolio/">See the portfolio</a>
    </div>`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="author" content="Anish Gyawali" />
    <meta name="theme-color" content="#19364d" />
    <link rel="canonical" href="${url}" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml" />
    <link rel="icon" href="/favicon-16.png" sizes="16x16" type="image/png" />
    <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
    <link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png" />
    <link rel="icon" href="/favicon-96.png" sizes="96x96" type="image/png" />
    <link rel="icon" href="/favicon-144.png" sizes="144x144" type="image/png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="alternate" type="text/markdown" href="/llms/pages/${page.slug}.md" />
    <link rel="alternate" type="text/plain" title="llms.txt — site guide for AI assistants" href="/llms.txt" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Anish Gyawali — Official Website" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:image" content="${ORIGIN}/og-image.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Anish Gyawali — official website, portfolio in Nepal" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.title)}" />
    <meta name="twitter:description" content="${esc(page.description)}" />
    <meta name="twitter:image" content="${ORIGIN}/og-image.jpg" />
    <style>${CSS}</style>
    <script type="application/ld+json">
${jsonLd(page)}
    </script>
  </head>
  <body>
    <a class="skip" href="#main">Skip to content</a>
    <div class="wrap">
      <header class="site">
        <a class="brand" href="/" aria-label="Anish Gyawali — home">
          <span class="mark" aria-hidden="true">AG</span>
          <span><b>Anish Gyawali</b><small>Engineering · Hospitality · Web · Creator</small></span>
        </a>
        <nav class="site" aria-label="Main">${navHtml(page.slug)}</nav>
      </header>

      <main id="main">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">${esc(page.nav)}</span>
        </nav>
        <p class="kicker">${esc(page.kicker)}</p>
        <h1 class="${page.h1.length > 60 ? 'wide' : ''}">${esc(page.h1)}</h1>
        <p class="lede">${esc(page.lede)}</p>
        <hr class="rule" />

${blocks}

${aboutBlock}

        <h2 class="related-title">Related pages</h2>
        <div class="related">
${related}
        </div>
      </main>

      <footer class="site">
        <div class="row">
          <span>© ${new Date().getFullYear()} Anish Gyawali · Official website · Nepal</span>
          <nav aria-label="Footer">${footerNavHtml()}</nav>
        </div>
      </footer>
    </div>
  </body>
</html>
`;
}

for (const page of SITE_PAGES) {
  const dir = path.join(pub, page.slug);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'index.html');
  const html = renderPage(page);
  fs.writeFileSync(file, html, 'utf8');
  console.log('wrote', path.relative(appDir, file), `(${Buffer.byteLength(html)} bytes)`);
}
