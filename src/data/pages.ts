/**
 * Standalone pages generated as static HTML into public/<slug>/index.html.
 * Kept in the data layer so the SEO generator (sitemap, llms files, JSON-LD)
 * and the page builder read the same source of truth.
 */
export interface PageSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface SitePage {
  slug: string;
  path: string;
  nav: string;
  kicker: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  focus: string;
  sections: PageSection[];
  service?: { name: string; serviceType: string; description: string };
  inject?: 'projects' | 'profiles';
  related: { path: string; label: string; note: string }[];
}

export const SITE_PAGES: SitePage[] = [
  {
    slug: 'about',
    path: '/about/',
    nav: 'About',
    kicker: 'About',
    title: 'About Anish Gyawali — Engineering Student in Nepal',
    description:
      'Who Anish Gyawali is: an electrical engineering student at KNPI, trained barista and web & digital creator in Nepal. Study, training and approach.',
    h1: 'Anish Gyawali is a student, barista and digital creator in Nepal.',
    lede: 'Anish Gyawali studies Electrical & Electronics Engineering at Korea Nepal Polytechnic Institute (KNPI), trained in Barista and Food & Beverage Service at Sterling International College of Hospitality, and learns web design and frontend development on his own.',
    focus: 'Anish Gyawali Nepal · electrical engineering student Nepal · hospitality professional Nepal',
    sections: [
      {
        heading: 'What Anish Gyawali does',
        paragraphs: [
          'Four connected areas, one person. Each area is practised rather than only listed: coursework and lab work for engineering, training sessions for hospitality, self-directed study for web, and published edits for content.',
        ],
        bullets: [
          'Engineering — Electrical & Electronics: diploma coursework at KNPI covering circuits, machines, PLC, measurements, repair and workshop practice.',
          'Hospitality — Barista & F&B Service: training completed at Sterling International College of Hospitality — espresso, manual brewing, service sequence and guest care.',
          'Web & Technology — Design & Frontend: independent study of web design, UI/UX and responsive layout, applied through personal projects including this website.',
          'Digital Creator — Content, Video & Design: short-form content, CapCut video editing, image design, templates and social media work.',
        ],
      },
      {
        heading: 'Study and training',
        paragraphs: [
          'Anish is currently pursuing a Diploma in Electrical & Electronics Engineering at Korea Nepal Polytechnic Institute (KNPI). The programme is not yet completed; the practical work so far includes two-way switch wiring, motor starter control, PLC ladder logic and AutoCAD drawing practice.',
          'Hospitality training at Sterling International College of Hospitality is completed. It covered espresso extraction and dialling in, manual brewing with V60 and French press, and the service sequence on the floor.',
          'Web and technology is self-taught: HTML, CSS and JavaScript basics, interface patterns, accessibility and modern tooling, learned by rebuilding real interfaces and by building this portfolio from scratch.',
        ],
      },
      {
        heading: 'A note on the name',
        paragraphs: [
          'Several people share the name Anish Gyawali — among them a chartered accountant, a physician and a software founder. This website belongs to Anish Gyawali, an Electrical & Electronics Engineering student at Korea Nepal Polytechnic Institute (KNPI), a trained barista and a digital creator based in Nepal.',
        ],
      },
      {
        heading: 'How Anish works',
        paragraphs: [
          'He builds in public: projects are documented with the tools and steps used, and nothing is claimed that has not been tried.',
          'This website, anishgyawali.info.np, is the official website of Anish Gyawali — designed, written and maintained by him.',
          'The portfolio is the working file — projects, skills, services and answers in one place, updated as work is completed.',
        ],
      },
    ],
    related: [
      { path: '/portfolio/', label: 'Portfolio', note: 'Nine selected projects across the four areas.' },
      { path: '/video-editing/', label: 'Video editing', note: 'Short-form reels, captions and cuts in CapCut.' },
      { path: '/web-design/', label: 'Web design', note: 'Responsive layout, UI patterns and frontend basics.' },
      { path: '/content-creation/', label: 'Content creation', note: 'Content ideas, templates, graphics and social support.' },
    ],
  },
  {
    slug: 'portfolio',
    path: '/portfolio/',
    nav: 'Portfolio',
    kicker: 'Portfolio',
    title: 'Anish Gyawali Portfolio — 9 Selected Projects in Nepal',
    description:
      'The portfolio of Anish Gyawali: nine selected projects across electrical engineering, hospitality, web design and digital content, with tools and notes.',
    h1: 'Anish Gyawali’s portfolio: nine projects across four areas.',
    lede: 'Selected work by Anish Gyawali. Every project here was built, practised or documented by him — from two-way switch wiring and PLC ladder logic to espresso extraction and a short-form reel edit.',
    focus: 'Anish Gyawali portfolio · Anish Gyawali engineering portfolio · Anish Gyawali web design projects · Anish Gyawali digital creator portfolio',
    inject: 'projects',
    sections: [
      {
        heading: 'How to read the work',
        paragraphs: [
          'The projects fall into four groups: engineering practice and laboratory work, hospitality training, web and interface study, and creative content. Each entry names what was done and the tools or topics involved.',
        ],
      },
    ],
    related: [
      { path: '/about/', label: 'About Anish Gyawali', note: 'Study, training and the four areas in one place.' },
      { path: '/web-design/', label: 'Web design', note: 'The portfolio site and interface study in more detail.' },
      { path: '/video-editing/', label: 'Video editing', note: 'The reel edit and how short-form work runs.' },
      { path: '/contact/', label: 'Contact', note: 'Email and profiles for questions about any project.' },
    ],
  },
  {
    slug: 'video-editing',
    path: '/video-editing/',
    nav: 'Video editing',
    kicker: 'Video editing',
    title: 'Video Editing in Nepal — Anish Gyawali, Video Editor',
    description:
      'Video editing in Nepal by Anish Gyawali: short-form edits, Instagram Reels, clips and social-ready video cut in CapCut. Approach, tools and contact.',
    h1: 'Video editing in Nepal for reels, shorts and social clips.',
    lede: 'Anish Gyawali edits short-form video: turning recordings into vertical clips with a hook-first opening, readable captions and balanced sound — cut and finished in CapCut.',
    focus: 'video editor Nepal · professional video editing services in Nepal · Instagram Reels and short-form video editing',
    sections: [
      {
        heading: 'What a short-form edit includes',
        bullets: [
          'Cutting and pacing — a strong first few seconds, dead air removed, a rhythm that holds attention.',
          'Captions — readable on-screen text that works with the sound off.',
          'Sound — levelling voice, music and effects so the speech is never buried.',
          'Format — 9:16 vertical for Reels, Shorts and TikTok, or square and landscape where needed.',
          'Templates — reusable caption and title styles for a consistent look across posts.',
        ],
      },
      {
        heading: 'How a project runs',
        bullets: [
          'Send the footage and a one-line goal: where it will be posted, how long it should be and when you need it.',
          'A first cut comes back for review; notes are applied in a revised cut.',
          'The finished file is exported as MP4, ready to upload.',
        ],
      },
      {
        heading: 'Tools and footage',
        paragraphs: [
          'Editing is done in CapCut on mobile and desktop: cuts, captions, titles, colour touches and sound balance.',
          'Footage at 1080p or higher is ideal, shot vertically for reels. Quiet or noisy audio can be improved, but it cannot be fully rescued.',
          'A finished example is the Short-form Reel Edit in the portfolio — hook-first pacing, captions and a balanced sound mix.',
        ],
      },
    ],
    service: {
      name: 'Video editing',
      serviceType: 'Short-form video editing and Instagram Reels',
      description: 'Short-form edits, reels, clips and social-ready videos cut in CapCut.',
    },
    related: [
      { path: '/content-creation/', label: 'Content creation', note: 'Templates, graphics and social media content around the video.' },
      { path: '/portfolio/', label: 'Portfolio', note: 'The Short-form Reel Edit and the other projects.' },
      { path: '/web-design/', label: 'Web design', note: 'Where the clips can live — pages and layout.' },
      { path: '/contact/', label: 'Contact', note: 'Send footage details and get a reply by email.' },
    ],
  },
  {
    slug: 'web-design',
    path: '/web-design/',
    nav: 'Web design',
    kicker: 'Web design & frontend',
    title: 'Web Design in Nepal — Anish Gyawali, Web Designer',
    description:
      'Web design and frontend by Anish Gyawali in Nepal: responsive layouts, HTML, CSS, JavaScript basics and UI/UX study — applied in this portfolio site.',
    h1: 'Web design and frontend, learned in Nepal by building.',
    lede: 'Anish Gyawali studies web design and frontend development independently — responsive layout, UI patterns, accessibility and modern tooling — and applies it in his own projects, including this website.',
    focus: 'web designer Nepal · frontend developer Nepal · Anish Gyawali web design projects',
    sections: [
      {
        heading: 'Skills in practice',
        bullets: [
          'HTML — semantic structure, headings and landmarks that search engines and screen readers can follow.',
          'CSS — flexbox, grid and responsive breakpoints, plus small motion details.',
          'JavaScript basics — interaction, state and small interface behaviour.',
          'UI/UX patterns — spacing systems, component states and accessibility.',
          'Modern tooling — React, Vite and Next.js used across projects, deployed on Vercel.',
        ],
      },
      {
        heading: 'Web projects',
        bullets: [
          'Portfolio Website Build — this site, built from scratch: structure, responsive layout, interaction detail, structured data and deployment.',
          'UI/UX Pattern Study — interface patterns studied and rebuilt from real products: spacing systems, states and interaction detail.',
        ],
      },
      {
        heading: 'What fits best',
        paragraphs: [
          'Frontend work is best suited to landing pages, personal sites, layout and responsive fixes — work that can be delivered cleanly while studying.',
          'Larger builds are approached step by step: structure first, then layout, then the details.',
        ],
      },
    ],
    service: {
      name: 'Web design and frontend',
      serviceType: 'Responsive web design and frontend development',
      description: 'Responsive layouts, semantic HTML, CSS, JavaScript basics and UI/UX study.',
    },
    related: [
      { path: '/portfolio/', label: 'Portfolio', note: 'The website build and interface study in context.' },
      { path: '/content-creation/', label: 'Content creation', note: 'Copy, graphics and templates for the pages.' },
      { path: '/video-editing/', label: 'Video editing', note: 'Motion for reels and social posts.' },
      { path: '/contact/', label: 'Contact', note: 'Describe the page or fix you need.' },
    ],
  },
  {
    slug: 'content-creation',
    path: '/content-creation/',
    nav: 'Content creation',
    kicker: 'Digital content',
    title: 'Digital Content Creator in Nepal — Anish Gyawali',
    description:
      'Digital content creation in Nepal by Anish Gyawali: content ideas, captions, graphics, reusable templates and social media support for consistent posting.',
    h1: 'Digital content creation in Nepal: ideas, templates, graphics and posting.',
    lede: 'Anish Gyawali is a digital creator in Nepal. He makes short-form content, reusable templates, graphics and captions, and offers practical social media support for people who want to post consistently.',
    focus: 'digital creator Nepal · social media content creator Nepal · graphic designer Nepal · social media content creation in Nepal',
    sections: [
      {
        heading: 'Services',
        bullets: [
          'Video Editing — short-form edits, reels, clips and social-ready videos.',
          'Template Creation — reusable creative templates for content and posting.',
          'Social Media Content — content ideas, captions, visuals and publishing support.',
          'Social Media Support — practical support around content, engagement and platform presence.',
          'Boosting & Growth Support — content-focused support for reach and consistency.',
        ],
      },
      {
        heading: 'Graphic design and visual work',
        bullets: [
          'Images and graphics for posts, stories and thumbnails.',
          'Photo editing and visual experiments.',
          'Reusable templates so every post looks like it belongs to the same brand.',
        ],
      },
      {
        heading: 'What working together looks like',
        paragraphs: [
          'Start with the goal and the platforms. From there: a small batch of content, a review pass, and a simple template library you can reuse without starting from zero each time.',
        ],
      },
    ],
    service: {
      name: 'Digital content creation',
      serviceType: 'Content creation, graphic design and social media support',
      description: 'Content ideas, captions, visuals, reusable templates and social media support.',
    },
    related: [
      { path: '/video-editing/', label: 'Video editing', note: 'The video side of a content plan.' },
      { path: '/web-design/', label: 'Web design', note: 'The page the content points to.' },
      { path: '/portfolio/', label: 'Portfolio', note: 'Reel edit, template and visual work.' },
      { path: '/contact/', label: 'Contact', note: 'Tell Anish the platforms and the goal.' },
    ],
  },
  {
    slug: 'contact',
    path: '/contact/',
    nav: 'Contact',
    kicker: 'Contact',
    title: 'Contact Anish Gyawali — Email and Social Profiles',
    description:
      'Contact Anish Gyawali in Nepal. Email anishgyawali99@gmail.com for video editing, web and digital content work, social media support or hospitality roles.',
    h1: 'Contact Anish Gyawali.',
    lede: 'For collaborations, creative work, social-media support, web work, hospitality opportunities or simply to say hello.',
    focus: 'contact Anish Gyawali · Anish Gyawali email',
    inject: 'profiles',
    sections: [
      {
        heading: 'What to include',
        bullets: [
          'What you need — an edit, template, graphic, web page or a hospitality role.',
          'Where it will be published and by when.',
          'References, footage links or examples you like.',
          'A budget range if you have one.',
        ],
      },
      {
        heading: 'Where to find Anish',
        paragraphs: [
          'Profiles below are the verified accounts. The portfolio you are reading is the main place for work; the profiles are where new edits and posts appear first.',
        ],
      },
    ],
    related: [
      { path: '/about/', label: 'About', note: 'Background before you write.' },
      { path: '/portfolio/', label: 'Portfolio', note: 'Nine projects to point at in your message.' },
      { path: '/video-editing/', label: 'Video editing', note: 'Reels, shorts and social clips.' },
      { path: '/content-creation/', label: 'Content creation', note: 'Templates, graphics and social support.' },
    ],
  },
];
