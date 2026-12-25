/**
 * Generates the SEO / AEO layer from the same data the site renders:
 *   public/robots.txt, public/sitemap.xml
 *   public/llms.txt, public/llms-full.txt, public/index.md, public/llms/*.md
 *   public/share/llms.txt, public/share/index.md
 *   the JSON-LD block inside index.html (between the seo:jsonld markers)
 *
 * Run: npm run seo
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

async function loadData() {
  const result = await esbuild.build({
    stdin: {
      contents: `export * from './src/data/portfolio.ts';\nexport * from './src/data/skillDetails.ts';\nexport * from './src/data/pages.ts';\n`,
      resolveDir: appDir,
      loader: 'ts',
      sourcefile: 'seo-entry.ts',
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
const {
  SITE,
  ABOUT_HEADLINE,
  ABOUT_STATEMENT,
  ABOUT_MORE,
  DISCIPLINES,
  PRACTICE_AREAS,
  SKILL_GROUPS,
  SERVICES,
  CONNECT_LINKS,
  PROJECTS,
  EXPERIENCE_STOPS,
  SKILL_DETAILS,
  FAQ_ITEMS,
  SITE_PAGES,
} = data;

const abs = (p) => `${ORIGIN}${p}`;
const write = (rel, content) => {
  const file = path.join(pub, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.endsWith('\n') ? content : content + '\n', 'utf8');
  console.log('wrote', path.relative(appDir, file), `(${Buffer.byteLength(content)} bytes)`);
};

const ONE_LINER =
  'Anish Gyawali is a student and creator in Nepal working across four connected areas: Electrical & Electronics Engineering, Hospitality, Web & Technology, and Digital Content Creation.';

/* ------------------------------------------------------------------ */
/* Section documents                                                   */
/* ------------------------------------------------------------------ */

const aboutDoc = `# About Anish Gyawali

> ${ONE_LINER}

Canonical: ${abs('/#about')}
Part of: [Portfolio index](${abs('/llms.txt')})

## Statement

${ABOUT_STATEMENT}

## More

${ABOUT_MORE}

## Headline

${ABOUT_HEADLINE.label} ${ABOUT_HEADLINE.lines.map((l) => l.words.map((w) => w.text).join(' ')).join(' ')}

## Four disciplines

${DISCIPLINES.map((d) => `- **${d.number} ${d.title}** — ${d.description}`).join('\n')}

## Areas of practice

${PRACTICE_AREAS.map((a) => `- **${a.number} ${a.title}** (${a.category}) — ${a.tags.join(', ')}`).join('\n')}

Related: [Selected work](${abs('/llms/work.md')}) · [Skills](${abs('/llms/skills.md')}) · [Services](${abs('/llms/services.md')}) · [Background](${abs('/llms/background.md')}) · [Contact](${abs('/llms/contact.md')})
`;

const AREA_NAMES = {
  engineering: 'Engineering',
  hospitality: 'Hospitality',
  'web-technology': 'Web & Technology',
  'digital-creator': 'Digital Creator',
};

const workDoc = `# Selected work — Anish Gyawali

> Nine documented projects across four connected areas: engineering laboratory practice, hospitality training practice, web builds and creative work.

Canonical: ${abs('/#work')}
Part of: [Portfolio index](${abs('/llms.txt')})

${PROJECTS.map(
  (p) => `## ${p.number} · ${p.name}

- Area: ${AREA_NAMES[p.discipline] ?? p.discipline}
- Category: ${p.category}
- Tags: ${p.tags.join(', ')}
- Anchor: ${abs('/#work')}

${p.description}

Illustration: ${abs(p.image.src)} — ${p.image.alt}`,
).join('\n\n')}

Related: [Skills](${abs('/llms/skills.md')}) · [Services](${abs('/llms/services.md')})
`;

const areasDoc = `# Areas of practice — Anish Gyawali

> A snapshot of the areas Anish works on, studies, experiments with and continues to develop.

Canonical: ${abs('/#areas')}
Part of: [Portfolio index](${abs('/llms.txt')})

${PRACTICE_AREAS.map(
  (a) => `## ${a.number} · ${a.title}

- Category: ${a.category}
- Tags: ${a.tags.join(', ')}`,
).join('\n\n')}

Related: [Selected work](${abs('/llms/work.md')}) · [Skills](${abs('/llms/skills.md')})
`;

const skillsDoc = `# Skills — four connected areas

> The four areas Anish Gyawali trains and works in, with status, institution where relevant, and a link to the full detail page for each area.

Canonical: ${abs('/#skills')}
Part of: [Portfolio index](${abs('/llms.txt')})

${SKILL_GROUPS.map(
  (g) => `## ${g.number} · ${g.title} — ${g.subtitle}

- Status: ${g.status}
- Detail page: [${g.title} in detail](${abs(`/llms/skills/${g.id}.md`)})

${g.description}`,
).join('\n\n')}

## Full detail pages

${SKILL_GROUPS.map((g) => `- [${g.number} ${g.title} — ${g.subtitle}](${abs(`/llms/skills/${g.id}.md`)})`).join('\n')}

Related: [Selected work](${abs('/llms/work.md')}) · [Services](${abs('/llms/services.md')}) · [Background](${abs('/llms/background.md')})
`;

const servicesDoc = `# Services — Anish Gyawali

> Practical help across video, content, social media and hospitality.

Canonical: ${abs('/#services')}
Part of: [Portfolio index](${abs('/llms.txt')})

${SERVICES.map((s, i) => `${i + 1}. **${s.title}** — ${s.description}`).join('\n')}

Related: [Selected work](${abs('/llms/work.md')}) · [Contact](${abs('/llms/contact.md')})
`;

const backgroundDoc = `# Study & training background — Anish Gyawali

> Diploma engineering coursework, completed barista and food & beverage service training, and independent web and digital-content learning.

Canonical: ${abs('/#experience')}
Part of: [Portfolio index](${abs('/llms.txt')})

${EXPERIENCE_STOPS.map(
  (s) => `## ${s.title}

- Period: ${s.period}
- Place: ${s.place}
- Detail: ${s.detail}
- Skills: ${s.skills.map((k) => k.name).join(', ')}`,
).join('\n\n')}

Related: [Skills in detail](${abs('/llms/skills.md')})
`;

const connectLines = CONNECT_LINKS.map((c) => {
  if (c.options?.length) {
    return `- **${c.label}** — ${c.handle}\n${c.options.map((o) => `  - ${o.label} (${o.handle}): ${o.href}`).join('\n')}`;
  }
  return `- **${c.label}** — ${c.handle}: ${c.href}`;
}).join('\n');

const contactDoc = `# Contact & profiles — Anish Gyawali

> For collaborations, creative work, social-media support, hospitality opportunities, or simply to say hello.

Canonical: ${abs('/#contact')}
Part of: [Portfolio index](${abs('/llms.txt')})

## Contact

- Email: ${SITE.email}
- Role: ${SITE.role}

## Profiles

${connectLines}

Related: [Services](${abs('/llms/services.md')}) · [About](${abs('/llms/about.md')})
`;

const faqDoc = `# Questions & answers — Anish Gyawali

> Short answers about Anish Gyawali: who he is, what he does, where he is based, and how to find his portfolio.

Canonical: ${abs('/#faq')}
Part of: [Portfolio index](${abs('/llms.txt')})

Anish Gyawali is an electrical engineering student at Korea Nepal Polytechnic Institute (KNPI), a trained barista and a web & digital content creator based in Nepal. This portfolio collects 9 selected projects across 4 connected areas and lists 6 services.

${FAQ_ITEMS.map((f) => `## ${f.q}\n\n${f.a}`).join('\n\n')}

Related: [About](${abs('/llms/about.md')}) · [Services](${abs('/llms/services.md')}) · [Contact](${abs('/llms/contact.md')})
`;

const shareDoc = `# Share kit — Anish Gyawali

> The share banner for the portfolio: a 1200 x 630 still poster for link previews, an 8 second looping motion banner, and a page showing how the link card lands in feeds and chats.

Canonical: ${abs('/share/')}
Part of: [Portfolio index](${abs('/llms.txt')})

## What the page contains

- The looping motion banner (1200 x 630, 8 seconds, 30 fps), playing muted on repeat with a pause control.
- A "Copy link" button for ${ORIGIN}/.
- Two illustrated preview shapes built from the still poster: a large card (X, LinkedIn, Facebook, Slack) and a compact chat card (WhatsApp, Telegram, iMessage).
- The list of files in the kit, below.

## The banner

The poster shows the name ANISH in large ink type across a cloud sky, an illustrated figure seated in a black office chair, the AG monogram, the address anishgyawali.info.np, an amber hand-drawn underline, and a paper card listing four areas: 01 Electrical & Electronics, 02 Hospitality, 03 Web & Technology, 04 Digital Content.

The motion version animates in this order: the AG monogram stamps in with a dashed ripple while the spark turns; the letters of ANISH rise one by one; the figure drops into the chair; an amber line sweeps under the name; the address pill slides in; the four areas pop into the paper strip. It then idles with drifting clouds, twinkling sparkles, a pinging live dot and a highlight travelling 01 to 04, before fading back to sky for a clean loop.

## Files

- Still poster (1200 x 630 JPEG, used as og:image): ${abs('/og-image.jpg')}
- Motion banner MP4 (H.264, 8 s loop): ${abs('/share/banner-motion.mp4')}
- Motion banner WebM (VP9, 8 s loop): ${abs('/share/banner-motion.webm')}
- Motion banner GIF (600 px, for chat): ${abs('/share/banner-motion.gif')}
- Live HTML banner: ${abs('/share/motion-banner.html')}
- This page's llms.txt: ${abs('/share/llms.txt')}

## Page metadata

- Title: Share kit — Anish Gyawali
- Description: The motion share banner for Anish Gyawali's portfolio: a still poster for link previews and an 8 second looping banner for everywhere else.
`;

function renderSkillDetail(detail) {
  const out = [];
  out.push(`# ${detail.eyebrow} — ${detail.headline.join(' ')}`);
  out.push('');
  out.push(`> ${detail.lede}`);
  out.push('');
  out.push(`Canonical: ${abs('/#skills')}`);
  out.push(`Part of: [Skills overview](${abs('/llms/skills.md')}) · [Portfolio index](${abs('/llms.txt')})`);
  out.push('');
  out.push('## Key facts');
  out.push('');
  out.push(detail.facts.map((f) => `- ${f.label}: ${f.value}`).join('\n'));

  for (const sec of detail.sections) {
    out.push('');
    out.push(`## ${sec.heading || sec.label}`);
    if (sec.label && sec.heading && sec.label !== sec.heading) out.push(`_${sec.label}_`);
    if (sec.intro) {
      out.push('');
      out.push(sec.intro);
    }
    if (sec.paragraphs?.length) {
      for (const p of sec.paragraphs) {
        out.push('');
        out.push(p);
      }
    }
    if (sec.chips?.length) {
      out.push('');
      out.push(`Tags: ${sec.chips.join(', ')}`);
    }
    if (sec.rows?.length) {
      out.push('');
      out.push(sec.rows.map((r) => `- ${r.label}: ${r.value}`).join('\n'));
    }
    if (sec.groups?.length) {
      for (const g of sec.groups) {
        out.push('');
        out.push(`**${g.title}**`);
        out.push('');
        out.push(g.items.map((i) => `- ${i}`).join('\n'));
      }
    }
    if (sec.items?.length) {
      out.push('');
      out.push(
        sec.items
          .map((item) => {
            const bits = [];
            if (item.kind) bits.push(`_${item.kind}_`);
            let line = item.description ? `- **${item.title}** — ${item.description}` : `- **${item.title}**`;
            if (bits.length) line += ` ${bits.join(' ')}`;
            if (item.caption) line += ` — ${item.caption}`;
            if (item.tags?.length) line += ` (${item.tags.join(', ')})`;
            return line;
          })
          .join('\n'),
      );
    }
    if (sec.footnote) {
      out.push('');
      out.push(`_${sec.footnote}_`);
    }
  }
  return out.join('\n');
}

/* ------------------------------------------------------------------ */
/* Root index (llms.txt) + full text                                   */
/* ------------------------------------------------------------------ */

const llmsIndex = `# Anish Gyawali — Portfolio (Official Website)

> ${ONE_LINER}

Also searched as: Anish Gyawali, AG, Anish, Anish Gyawali (AG) — the official website of Anish Gyawali in Nepal.

Anish Gyawali is pursuing a Diploma in Electrical & Electronics Engineering at Korea Nepal Polytechnic Institute (KNPI), has completed Barista and Food & Beverage Service training at Sterling International College of Hospitality, studies web design and frontend development independently, and works as a digital creator (CapCut video editing, templates, graphics and social content). This site is the single-page portfolio at ${ORIGIN}/, plus a share kit page at ${ORIGIN}/share/.

All pages below are plain Markdown versions of the public website, written for AI assistants and answer engines. HTML remains canonical; each file lists its canonical URL. Last updated: ${TODAY}.

This file: ${ORIGIN}/llms.txt · Everything in one file: ${ORIGIN}/llms-full.txt · Markdown folder: ${ORIGIN}/llms/

## Key facts

- This is the official website of Anish Gyawali — ${ORIGIN}/ — designed, written and maintained by him, and the original source for his profile, selected work, services and contact details.
- Anish Gyawali is an electrical engineering student at Korea Nepal Polytechnic Institute (KNPI), a trained barista and a web & digital content creator based in Nepal.
- He works across 4 connected areas: Electrical & Electronics Engineering, Hospitality, Web & Technology, and Digital Content.
- This portfolio presents 9 selected projects and lists 6 services.
- Also searched as: Anish Gyawali, AG, Anish.
- Several people share the name Anish Gyawali (among them a chartered accountant, a physician and a software founder). This website is about the Anish Gyawali who is an electrical engineering student at KNPI in Nepal, a trained barista and a digital creator.

## Pages

- [Home — portfolio](${abs('/llms/home.md')}): The whole single-page portfolio: about, selected work, areas, skills, services, background, contact. Also at ${abs('/index.md')}.
- [Share kit](${abs('/llms/share.md')}): The share banner, the motion loop and how the link card lands in feeds and chats. HTML: ${abs('/share/')}.
- [About Anish Gyawali](${abs('/llms/pages/about.md')}): Study, training, the four areas and how he works. HTML: ${abs('/about/')}.
- [Portfolio](${abs('/llms/pages/portfolio.md')}): Nine selected projects with tools and notes. HTML: ${abs('/portfolio/')}.
- [Video editing](${abs('/llms/pages/video-editing.md')}): Short-form edits, reels and clips in CapCut. HTML: ${abs('/video-editing/')}.
- [Web design](${abs('/llms/pages/web-design.md')}): Responsive layouts, UI patterns and frontend basics. HTML: ${abs('/web-design/')}.
- [Content creation](${abs('/llms/pages/content-creation.md')}): Content ideas, templates, graphics and social media support. HTML: ${abs('/content-creation/')}.
- [Contact](${abs('/llms/pages/contact.md')}): Email and verified social profiles. HTML: ${abs('/contact/')}.

## Sections of the home page

- [About](${abs('/llms/about.md')}): Who Anish is, the four disciplines and areas of practice. Anchor: ${abs('/#about')}
- [Selected work](${abs('/llms/work.md')}): Nine documented projects across engineering, hospitality, web and creative practice. Anchor: ${abs('/#work')}
- [Areas of practice](${abs('/llms/areas.md')}): Five working areas with their tags. Anchor: ${abs('/#areas')}
- [Skills overview](${abs('/llms/skills.md')}): The four connected areas, their status and detail links. Anchor: ${abs('/#skills')}
- [Services](${abs('/llms/services.md')}): Six ways Anish can help: video editing, templates, social content, social media support, hospitality, growth support. Anchor: ${abs('/#services')}
- [Study & training background](${abs('/llms/background.md')}): KNPI diploma, Sterling hospitality training, independent web and digital learning. Anchor: ${abs('/#experience')}
- [Questions & answers](${abs('/llms/faq.md')}): Who Anish Gyawali is, what he does, where he is based, what AG means, freelance availability and how to find the portfolio. Anchor: ${abs('/#faq')}
- [Contact & profiles](${abs('/llms/contact.md')}): Email and all social profiles. Anchor: ${abs('/#contact')}

## Skill areas in detail

- [01 Engineering — Electrical & Electronics](${abs('/llms/skills/engineering.md')}): Diploma coursework at KNPI — circuit analysis, electrical machines, microprocessors, PLC, measurements, wiring, repair and workshop practice.
- [02 Hospitality — Barista & F&B Service](${abs('/llms/skills/hospitality.md')}): Completed training at Sterling International College of Hospitality — espresso, manual brewing, service sequence and guest care.
- [03 Web & Technology — Design & Frontend Learning](${abs('/llms/skills/web-technology.md')}): Independent study of web design, UI/UX and frontend, applied through personal projects including this site.
- [04 Digital Creator — Content, Video & Design](${abs('/llms/skills/digital-creator.md')}): Short-form content, CapCut editing, templates, graphics and social media work.

## Optional

- [Full text of the portfolio](${abs('/llms-full.txt')}): Every section above in one Markdown file.
- [Robots](${abs('/robots.txt')}) · [Sitemap](${abs('/sitemap.xml')})
`;

// home.md is the full portfolio in one document, assembled from the section docs.
const stripHeader = (md, title) => md.replace(/^# .*\n+/, `## ${title}\n\n`).replace(/^Part of:.*\n/m, '').trim();

const homeDoc = `# Anish Gyawali — Portfolio

> ${ONE_LINER}

Canonical: ${ORIGIN}/
Markdown: ${abs('/index.md')}
Index: ${abs('/llms.txt')}
Last updated: ${TODAY}
Official website: This is the official website of Anish Gyawali (${ORIGIN}/), designed, written and maintained by him. It is the original source for his profile, selected work, services and contact details.

${stripHeader(aboutDoc, 'About')}

${stripHeader(workDoc, 'Selected work')}

${stripHeader(areasDoc, 'Areas of practice')}

${stripHeader(skillsDoc, 'Skills — four connected areas')}

${stripHeader(servicesDoc, 'Services')}

${stripHeader(backgroundDoc, 'Study & training background')}

${stripHeader(faqDoc, 'Questions & answers')}

${stripHeader(contactDoc, 'Contact & profiles')}
`;

const shareIndex = `# Share kit — Anish Gyawali

> Page summary for ${ORIGIN}/share/: the motion share banner for the portfolio, the still poster used for link previews, and the files in the kit.

Canonical: ${abs('/share/')}
Markdown: ${abs('/share/index.md')}
Parent index: ${abs('/llms.txt')}

## Pages

- [Share kit (Markdown)](${abs('/share/index.md')}): The full description of the page and the banner.
- [Portfolio home](${abs('/')}): The main portfolio page.

## Assets

- [Still poster — og-image.jpg](${abs('/og-image.jpg')}): 1200 x 630 JPEG used for link previews.
- [Motion banner — MP4](${abs('/share/banner-motion.mp4')}): 8 second loop, 30 fps, H.264.
- [Motion banner — WebM](${abs('/share/banner-motion.webm')}): 8 second loop, VP9.
- [Motion banner — GIF](${abs('/share/banner-motion.gif')}): 600 px, for chat.
- [Live HTML banner](${abs('/share/motion-banner.html')}): The same loop rendered in HTML; not a content page.
`;

const fullText = [
  homeDoc.trim(),
  '',
  '---',
  '',
  stripHeader(shareDoc, 'Share kit'),
  '',
  '---',
  '',
  ...Object.keys(SKILL_DETAILS).map((id) => renderSkillDetail(SKILL_DETAILS[id]) + '\n\n---\n'),
]
  .join('\n')
  .replace(/\n---\n+$/, '\n');

/* ------------------------------------------------------------------ */
/* Standalone pages as Markdown (mirrors public/<slug>/index.html)      */
/* ------------------------------------------------------------------ */

const profileRows = [];
for (const link of CONNECT_LINKS) {
  if (link.options?.length) for (const o of link.options) profileRows.push(`- [${link.label} — ${o.label}](${o.href})`);
  else if (link.href) profileRows.push(`- [${link.label}](${link.href})`);
}

const renderPageDoc = (page) => {
  const body = page.sections
    .map((sec) => {
      const parts = [`### ${sec.heading}`];
      (sec.paragraphs || []).forEach((t) => parts.push(t));
      if (sec.bullets?.length) parts.push(sec.bullets.map((b) => `- ${b}`).join('\n'));
      if (page.inject === 'projects' && sec.heading === 'How to read the work') {
        parts.push(
          PROJECTS.map(
            (pr, i) =>
              `${i + 1}. **${pr.name}** (${pr.category}) — ${pr.description} Topics: ${(pr.tags || []).join(', ')}.`,
          ).join('\n'),
        );
      }
      if (page.inject === 'profiles' && sec.heading === 'Where to find Anish') {
        parts.push(profileRows.join('\n'));
      }
      return parts.join('\n\n');
    })
    .join('\n\n');

  return `# ${page.nav} — Anish Gyawali

> ${page.description}

Canonical: ${abs(page.path)}
HTML: ${abs(page.path)}
Part of: ${abs('/llms.txt')}

## ${page.h1}

${page.lede}

${body}

Contact: ${SITE.email}

Related: ${page.related.map((r) => `[${r.label}](${abs(r.path)})`).join(' · ')}
`;
};

/* ------------------------------------------------------------------ */
/* Write docs                                                          */
/* ------------------------------------------------------------------ */

write('llms.txt', llmsIndex);
write('llms-full.txt', fullText);
write('index.md', homeDoc);
write('llms/home.md', homeDoc);
write('llms/about.md', aboutDoc);
write('llms/work.md', workDoc);
write('llms/areas.md', areasDoc);
write('llms/skills.md', skillsDoc);
write('llms/services.md', servicesDoc);
write('llms/background.md', backgroundDoc);
write('llms/faq.md', faqDoc);
for (const page of SITE_PAGES) write(`llms/pages/${page.slug}.md`, renderPageDoc(page));
write('llms/contact.md', contactDoc);
write('llms/share.md', shareDoc);
write('share/llms.txt', shareIndex);
write('share/index.md', shareDoc);
for (const id of Object.keys(SKILL_DETAILS)) {
  write(`llms/skills/${id}.md`, renderSkillDetail(SKILL_DETAILS[id]));
}

/* ------------------------------------------------------------------ */
/* robots.txt + sitemap.xml                                            */
/* ------------------------------------------------------------------ */

const aiBots = [
  'Googlebot',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'meta-externalagent',
  'cohere-ai',
];

const robots = `# Anish Gyawali — portfolio
# All crawlers, including AI answer engines, are welcome.
# AI-readable index (llms.txt): ${abs('/llms.txt')}
# Full text in one file: ${abs('/llms-full.txt')}

User-agent: *
Allow: /

${aiBots.map((bot) => `User-agent: ${bot}\nAllow: /`).join('\n')}

Sitemap: ${abs('/sitemap.xml')}
`;
write('robots.txt', robots);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${abs('/')}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
${SITE_PAGES.map(
  (page) => `  <url>
    <loc>${abs(page.path)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`,
).join('\n')}
  <url>
    <loc>${abs('/share/')}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>
</urlset>
`;
write('sitemap.xml', sitemap);

/* ------------------------------------------------------------------ */
/* JSON-LD for index.html                                              */
/* ------------------------------------------------------------------ */

const sameAs = [];
for (const link of CONNECT_LINKS) {
  if (link.options?.length) link.options.forEach((o) => sameAs.push(o.href));
  else if (link.href) sameAs.push(link.href);
}

const knowsAbout = [
  'Electrical & Electronics Engineering',
  'Electrical circuit analysis',
  'Electrical machines',
  'Programmable logic controllers (PLC)',
  'Electrical measurements and instrumentation',
  'AutoCAD',
  'Barista skills',
  'Espresso extraction',
  'Manual coffee brewing',
  'Food and beverage service',
  'Web design',
  'UI/UX design',
  'Frontend development',
  'Responsive layout',
  'Video editing',
  'CapCut',
  'Short-form video content',
  'Social media content',
];

const person = {
  '@type': 'Person',
  '@id': `${ORIGIN}/#person`,
  name: SITE.name,
  givenName: 'Anish',
  familyName: 'Gyawali',
  alternateName: ['AG', SITE.shortName, 'Anish Gyawali (AG)'],
  url: `${ORIGIN}/`,
  mainEntityOfPage: { '@id': `${ORIGIN}/#webpage` },
  image: `${ORIGIN}/og-image.jpg`,
  email: `mailto:${SITE.email}`,
  description: `${SITE.name} is a student and creator in Nepal working across four connected areas: Electrical & Electronics Engineering, Hospitality, Web & Technology, and Digital Content Creation.`,
  disambiguatingDescription:
    'Anish Gyawali is a Nepal-based electrical engineering student at Korea Nepal Polytechnic Institute, a trained barista and digital content creator. anishgyawali.info.np is his official website, designed, written and maintained by him.',
  jobTitle: 'Engineering student, hospitality trainee and digital creator',
  hasOccupation: [
    { '@type': 'Occupation', name: 'Electrical engineering student' },
    { '@type': 'Occupation', name: 'Barista' },
    { '@type': 'Occupation', name: 'Digital content creator and web designer' },
  ],
  homeLocation: { '@type': 'Place', name: 'Nepal' },
  address: { '@type': 'PostalAddress', addressCountry: 'NP' },
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'Korea Nepal Polytechnic Institute', description: 'Diploma in Electrical & Electronics Engineering (currently pursuing)' },
    { '@type': 'EducationalOrganization', name: 'Sterling International College of Hospitality', description: 'Barista and Food & Beverage Service training (completed)' },
  ],
  knowsAbout,
  sameAs,
};

const website = {
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  url: `${ORIGIN}/`,
  name: `${SITE.name} — Official Website`,
  alternateName: ['AG Portfolio', 'Anish Gyawali Portfolio', 'Anish Gyawali — AG', 'Anish Gyawali Nepal'],
  description: 'Official website of Anish Gyawali: engineering, hospitality, web and digital content.',
  inLanguage: 'en',
  publisher: { '@id': `${ORIGIN}/#person` },
};

const profilePage = {
  '@type': 'ProfilePage',
  '@id': `${ORIGIN}/#webpage`,
  url: `${ORIGIN}/`,
  name: 'Anish Gyawali — Engineering, Hospitality, Web & Content',
  description: 'Official website of Anish Gyawali, a diploma electrical engineering student at KNPI, trained barista, and web & digital content creator in Nepal.',
  isPartOf: { '@id': `${ORIGIN}/#website` },
  about: { '@id': `${ORIGIN}/#person` },
  mainEntity: { '@id': `${ORIGIN}/#person` },
  inLanguage: 'en',
  datePublished: `${TODAY}T09:00:00+05:45`,
  dateModified: `${TODAY}T22:00:00+05:45`,
  speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#faq'] },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: `${ORIGIN}/og-image.jpg`,
    contentUrl: `${ORIGIN}/og-image.jpg`,
    width: 1200,
    height: 630,
  },
};

const disciplineName = {
  engineering: 'Engineering',
  hospitality: 'Hospitality',
  web: 'Web & Technology',
  creative: 'Digital Content',
};

const workList = {
  '@type': 'ItemList',
  '@id': `${ORIGIN}/#selected-work`,
  name: 'Selected work — Anish Gyawali',
  numberOfItems: PROJECTS.length,
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  itemListElement: PROJECTS.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'CreativeWork',
      name: p.name,
      description: p.description,
      url: `${ORIGIN}/#work`,
      image: `${ORIGIN}${p.image.src}`,
      genre: p.category,
      keywords: p.tags.join(', '),
      about: disciplineName[p.discipline],
      creator: { '@id': `${ORIGIN}/#person` },
    },
  })),
};

const serviceList = {
  '@type': 'ItemList',
  '@id': `${ORIGIN}/#services`,
  name: 'Services — Anish Gyawali',
  numberOfItems: SERVICES.length,
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  itemListElement: SERVICES.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.title,
      description: s.description,
      provider: { '@id': `${ORIGIN}/#person` },
      areaServed: 'Worldwide',
    },
  })),
};

const skillList = {
  '@type': 'ItemList',
  '@id': `${ORIGIN}/#skills`,
  name: 'Four connected areas — Anish Gyawali',
  numberOfItems: SKILL_GROUPS.length,
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  itemListElement: SKILL_GROUPS.map((g, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'DefinedTerm',
      name: `${g.title} — ${g.subtitle}`,
      description: g.description,
      url: `${ORIGIN}/llms/skills/${g.id}.md`,
      inDefinedTermSet: 'Four connected areas',
    },
  })),
};

const faqPage = {
  '@type': 'FAQPage',
  '@id': `${ORIGIN}/#faq`,
  url: `${ORIGIN}/#faq`,
  name: 'Anish Gyawali — questions and answers',
  inLanguage: 'en',
  about: { '@id': `${ORIGIN}/#person` },
  mainEntity: FAQ_ITEMS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const pagesList = {
  '@type': 'ItemList',
  '@id': `${ORIGIN}/#pages`,
  name: 'Pages of the Anish Gyawali portfolio',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', url: `${ORIGIN}/` },
    ...SITE_PAGES.map((page, i) => ({
      '@type': 'ListItem',
      position: i + 2,
      name: page.nav,
      url: abs(page.path),
    })),
    { '@type': 'ListItem', position: SITE_PAGES.length + 2, name: 'Share kit', url: `${ORIGIN}/share/` },
  ],
};

const graph = {
  '@context': 'https://schema.org',
  '@graph': [website, profilePage, person, workList, serviceList, skillList, faqPage, pagesList],
};

const jsonld = `<script type="application/ld+json">
${JSON.stringify(graph, null, 2)}
</script>`;

const indexPath = path.join(appDir, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
const start = '<!-- seo:jsonld:start -->';
const end = '<!-- seo:jsonld:end -->';
if (!html.includes(start) || !html.includes(end)) {
  throw new Error('index.html is missing the seo:jsonld markers');
}
const before = html.slice(0, html.indexOf(start) + start.length);
const after = html.slice(html.indexOf(end));
html = `${before}\n    ${jsonld}\n    ${after}`;
fs.writeFileSync(indexPath, html, 'utf8');
console.log('updated index.html JSON-LD');

console.log(`\nDone. ${PROJECTS.length} projects, ${SERVICES.length} services, ${SKILL_GROUPS.length} skill areas.`);
