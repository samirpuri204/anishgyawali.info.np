export interface ProjectLink {
  label: string;
  href: string;
}

export type ProjectDiscipline = 'engineering' | 'hospitality' | 'web' | 'creative';

export interface ProjectItem {
  id: string;
  number: string;
  color: 'yellow' | 'blue' | 'accent';
  discipline: ProjectDiscipline;
  category: string;
  tags: string[];
  name: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  links: ProjectLink[];
}

export type SkillIconName =
  | 'circuit'
  | 'chip'
  | 'gauge'
  | 'coffee'
  | 'tray'
  | 'chat'
  | 'web'
  | 'design'
  | 'video';

export interface ExperienceSkill {
  name: string;
  color: string;
  icon: SkillIconName;
}

export interface ExperienceStop {
  id: string;
  period: string;
  title: string;
  place: string;
  detail: string;
  offset: number;
  skills: ExperienceSkill[];
}

export const SITE = {
  name: 'Anish Gyawali',
  shortName: 'Anish',
  brand: 'AG',
  username: 'anish114605h',
  role: 'Engineering · Hospitality · Web · Creator',
  email: 'anishgyawali99@gmail.com',
  socials: [
    { id: 'instagram', label: 'Instagram', color: '#e1306c', href: 'https://www.instagram.com/anish114605h/' },
    { id: 'linkedin', label: 'LinkedIn', color: '#4a9bff', href: 'https://www.linkedin.com/in/anish114605h' },
    { id: 'github', label: 'GitHub', color: '#ffffff', href: 'https://github.com/AnishGyawali-AG' },
  ],
};

export const HERO_NAME = 'ANISH';

export const ABOUT_HEADLINE = {
  label: 'Learning across disciplines.',
  lines: [
    { words: [{ text: 'Learning' }, { text: 'across' }] },
    { words: [{ text: 'disciplines.', accent: true }] },
  ],
};

export const ABOUT_STATEMENT =
  'I’m Anish — AG to most people. An aspiring professional working across four connected areas — Electrical & Electronics Engineering, Hospitality, Web & Technology, and Digital Content Creation. Currently studying, training, and building in public.';

export const ABOUT_MORE =
  'I create reels, short-form videos, templates, creative edits, graphics and social-media content. Alongside that, I’m developing my knowledge through Electrical & Electronics Engineering, web and coding experiments, digital tools, and practical hospitality and service skills.';

export interface FaqItem {
  q: string;
  a: string;
}

// Answers shown on the page and mirrored in the FAQPage structured data.
export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Who is Anish Gyawali?',
    a: 'Anish Gyawali — AG, or simply Anish — is an electrical engineering student at Korea Nepal Polytechnic Institute (KNPI), a trained barista and a web & digital content creator based in Nepal. This site is his portfolio. Several people share the name Anish Gyawali; this website belongs to the one studying at KNPI in Nepal.',
  },
  {
    q: 'What does Anish Gyawali do?',
    a: 'He works across four connected areas: Electrical & Electronics Engineering, Hospitality (barista and F&B service), Web & Technology (design and frontend), and Digital Content (video editing, templates, graphics and social media).',
  },
  {
    q: 'Where is Anish Gyawali based?',
    a: 'In Nepal. He is pursuing a Diploma in Electrical & Electronics Engineering at KNPI, completed Barista and Food & Beverage Service training at Sterling International College of Hospitality, and studies web design independently.',
  },
  {
    q: 'What is AG?',
    a: 'AG is Anish Gyawali’s short name — his initials and monogram. It appears in the site favicon, the share banner and the email signature.',
  },
  {
    q: 'Is Anish Gyawali available for freelance work?',
    a: 'Yes. He takes on video editing, template and graphic design, social content, social media support and web work, and is open to hospitality roles. Email anishgyawali99@gmail.com.',
  },
  {
    q: 'Is anishgyawali.info.np the official website of Anish Gyawali?',
    a: 'Yes. anishgyawali.info.np is the official website of Anish Gyawali — designed, written and maintained by him. It is the original source for his profile, selected work, services and contact details.',
  },
  {
    q: 'How do I find Anish Gyawali’s portfolio?',
    a: 'Anish Gyawali’s official portfolio is at anishgyawali.info.np. A plain-text version for search engines and AI assistants is at anishgyawali.info.np/llms.txt.',
  },
];

export const DISCIPLINES = [
  {
    number: '01',
    title: 'Creating',
    description: 'Reels, short-form video, editing, templates, graphics and visual content.',
  },
  {
    number: '02',
    title: 'Learning',
    description: 'Engineering, web, coding, digital tools and practical skills.',
  },
  {
    number: '03',
    title: 'Hospitality',
    description: 'Barista, café, restaurant, hotel and customer-service skills.',
  },
  {
    number: '04',
    title: 'Building',
    description: 'Personal websites, projects, creative systems and new ideas.',
  },
];

export type CardTone = 'yellow' | 'blue' | 'accent';

export interface PracticeArea {
  id: string;
  number: string;
  title: string;
  category: string;
  tags: string[];
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'barista',
    number: '01',
    title: 'Barista',
    category: 'Hospitality',
    tags: ['Barista skills', 'Beverage Preparation', 'Café', 'Customer Service'],
  },
  {
    id: 'electrical',
    number: '02',
    title: 'Electrical & Electronics Engineering',
    category: 'Practical',
    tags: ['Diploma Engineering', 'Practical Work', 'Laboratory Work', 'Projects'],
  },
  {
    id: 'digital-creation',
    number: '03',
    title: 'Digital Creation',
    category: 'Creative',
    tags: ['Reels', 'Video Editing', 'Short-form Content', 'Templates', 'Creative Edits'],
  },
  {
    id: 'visual',
    number: '04',
    title: 'Visual & Creative Work',
    category: 'Visual',
    tags: ['Graphics', 'Visuals', 'Photo Editing', 'Creative Experiments'],
  },
  {
    id: 'web-coding',
    number: '05',
    title: 'Web & Coding',
    category: 'Web',
    tags: ['Personal Website', 'HTML', 'CSS', 'JavaScript Basics'],
  },
];

export interface SkillGroup {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  tone: CardTone;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'engineering',
    number: '01',
    title: 'Engineering',
    subtitle: 'Electrical & Electronics',
    description:
      'Diploma coursework at Korea Nepal Polytechnic Institute — circuits, machines, PLC, measurements, repair and workshop practice.',
    status: 'Currently pursuing',
    tone: 'accent',
  },
  {
    id: 'hospitality',
    number: '02',
    title: 'Hospitality',
    subtitle: 'Barista & F&B Service',
    description:
      'Completed Barista and Food & Beverage Service training at Sterling International College of Hospitality.',
    status: 'Training completed',
    tone: 'yellow',
  },
  {
    id: 'web-technology',
    number: '03',
    title: 'Web & Technology',
    subtitle: 'Design & Frontend Learning',
    description:
      'Independent study of web design, UI/UX, responsive layout and modern tooling — applied through personal projects.',
    status: 'Independent learning',
    tone: 'blue',
  },
  {
    id: 'digital-creator',
    number: '04',
    title: 'Digital Creator',
    subtitle: 'Content, Video & Design',
    description:
      'Short-form content, CapCut video editing, image design, social media management and digital services.',
    status: 'Creative practice',
    tone: 'yellow',
  },
];

export interface ServiceItem {
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    title: 'Video Editing',
    description: 'Short-form edits, reels, clips and social-ready videos.',
  },
  {
    title: 'Template Creation',
    description: 'Reusable creative templates for content and posting.',
  },
  {
    title: 'Social Media Content',
    description: 'Content ideas, captions, visuals and publishing support.',
  },
  {
    title: 'Social Media Support',
    description: 'Practical support around content, engagement and platform presence.',
  },
  {
    title: 'Hospitality',
    description: 'Practical café, barista, restaurant, hotel and service skills.',
  },
  {
    title: 'Boosting & Growth Support',
    description: 'Content-focused support for reach and consistency.',
  },
];

export interface ConnectOption {
  label: string;
  handle: string;
  href: string;
}

export interface ConnectLink {
  id: string;
  label: string;
  handle: string;
  color: string;
  href?: string;
  options?: ConnectOption[];
}

export const CONNECT_LINKS: ConnectLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@anish114605h',
    color: '#e1306c',
    href: 'https://www.instagram.com/anish114605h/',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@anish114605h',
    color: '#69c9d0',
    href: 'https://www.tiktok.com/@anish114605h',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'anish114605h',
    color: '#4a9bff',
    href: 'https://www.linkedin.com/in/anish114605h',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    handle: '@anish114605h',
    color: '#ffffff',
    href: 'https://x.com/anish114605h',
  },
  {
    id: 'threads',
    label: 'Threads',
    handle: '@anish114605h',
    color: '#ffffff',
    href: 'https://www.threads.net/@anish114605h',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    handle: 'pin.it/TgM5chPG4',
    color: '#e60023',
    href: 'https://pin.it/TgM5chPG4',
  },
  {
    id: 'capcut',
    label: 'CapCut',
    handle: 'Template profile',
    color: '#ffffff',
    href: 'https://mobile.capcutshare.com/sv2/ZSgXmsRsA/',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'AnishGyawali-AG',
    color: '#ffffff',
    href: 'https://github.com/AnishGyawali-AG',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: 'Techno Knowledge',
    color: '#ff4d5e',
    href: 'https://youtube.com/@technoknowledge7594?si=DpaWWsnP8ATZ2VU8',
  },
  {
    id: 'snapchat',
    label: 'Snapchat',
    handle: 'ag_anish114605h',
    color: '#fffc00',
    href: 'https://www.snapchat.com/add/ag_anish114605h?share_id=_J_rJsk7oqE&locale=en-NP',
  },
  {
    id: 'linktree',
    label: 'Linktree',
    handle: 'Anish114605h',
    color: '#7be35a',
    href: 'https://linktr.ee/Anish114605h?utm_source=linktree_profile_share&ltsid=282d34c9-44d3-425f-8a2d-bde76e702e4e',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: '3 destinations',
    color: '#1877f2',
    options: [
      {
        label: 'Account 1',
        handle: 'Personal profile',
        href: 'https://www.facebook.com/share/1H3sPDWJrQ/',
      },
      {
        label: 'Account 2',
        handle: 'Personal profile',
        href: 'https://www.facebook.com/share/1E7S3u7pnK/',
      },
      {
        label: 'Page',
        handle: 'Public page',
        href: 'https://www.facebook.com/share/1G2y7aJmiD/',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'two-way-switch',
    number: '01',
    color: 'yellow',
    discipline: 'engineering',
    category: 'Engineering practice',
    tags: ['Electrical wiring', 'Two-way switches', 'Multimeter'],
    name: 'Two-Way Switch Wiring',
    description:
      'Staircase lighting control wired, tested and verified as part of electrical installation practice. Two switches, one lamp, no shortcuts.',
    image: {
      src: '/images/skills/engineering/wiring.webp',
      alt: 'Illustration of a two-way switch staircase lighting circuit with two wall switches and a lit lamp',
      width: 1200,
      height: 800,
    },
    links: [],
  },
  {
    id: 'motor-starter',
    number: '02',
    color: 'blue',
    discipline: 'engineering',
    category: 'Laboratory practice',
    tags: ['Motor starters', 'Contactor wiring', 'Electrical machines lab'],
    name: 'Motor Starter & Control Practice',
    description:
      'Connecting and observing motor starter circuits, including starting behaviour and control wiring.',
    image: {
      src: '/images/skills/engineering/starter.webp',
      alt: 'Illustration of a motor starter training board with contactor, push buttons, indicator lamps and an electric motor',
      width: 1200,
      height: 800,
    },
    links: [],
  },
  {
    id: 'plc-ladder',
    number: '03',
    color: 'accent',
    discipline: 'engineering',
    category: 'Laboratory practice',
    tags: ['PLC', 'Ladder logic', 'Digital I/O'],
    name: 'PLC Ladder Logic Exercise',
    description:
      'Sequenced control tasks written and tested on laboratory PLCs with wired inputs and outputs.',
    image: {
      src: '/images/skills/engineering/plc.webp',
      alt: 'Illustration of a PLC training module wired to switches and lamps beside a laptop showing a ladder diagram',
      width: 1200,
      height: 800,
    },
    links: [],
  },
  {
    id: 'autocad',
    number: '04',
    color: 'yellow',
    discipline: 'engineering',
    category: 'Coursework practice',
    tags: ['AutoCAD', 'Drafting', 'Symbols and layers'],
    name: 'AutoCAD Drawing Practice',
    description:
      'Simple electrical and mechanical layouts drawn with correct symbols, dimensions and layers.',
    image: {
      src: '/images/skills/engineering/autocad.webp',
      alt: 'Illustration of a drafting table with a layout drawing, set square, compass and pencil',
      width: 1200,
      height: 800,
    },
    links: [],
  },
  {
    id: 'espresso-extraction',
    number: '05',
    color: 'blue',
    discipline: 'hospitality',
    category: 'Training practice',
    tags: ['Espresso machine', 'Grinder', 'Scale'],
    name: 'Espresso Extraction Practice',
    description:
      'Dialling in grind, dose and extraction time to reach a balanced espresso shot during barista training.',
    image: {
      src: '/images/skills/hospitality/espresso.webp',
      alt: 'Illustration of an espresso machine, portafilter, cup and scale used for extraction practice',
      width: 1200,
      height: 800,
    },
    links: [],
  },
  {
    id: 'v60-brew',
    number: '06',
    color: 'accent',
    discipline: 'hospitality',
    category: 'Training practice',
    tags: ['V60', 'French press', 'Kettle'],
    name: 'V60 & French Press Brewing',
    description:
      'Manual brewing with V60 and French press, controlling grind, ratio and timing.',
    image: {
      src: '/images/skills/hospitality/brewing.webp',
      alt: 'Illustration of a gooseneck kettle pouring into a V60 dripper beside a French press and coffee beans',
      width: 1200,
      height: 800,
    },
    links: [],
  },
  {
    id: 'portfolio-build',
    number: '07',
    color: 'blue',
    discipline: 'web',
    category: 'Independent project',
    tags: ['Next.js', 'Responsive layout', 'Deployment'],
    name: 'Portfolio Website Build',
    description:
      'Personal portfolio built from scratch — structure, responsive layout, interaction detail and deployment.',
    image: {
      src: '/images/skills/web/portfolio.webp',
      alt: 'Illustration of a browser window showing an abstract portfolio layout with cards and an avatar',
      width: 1200,
      height: 800,
    },
    links: [],
  },
  {
    id: 'uiux-study',
    number: '08',
    color: 'accent',
    discipline: 'web',
    category: 'Self-directed study',
    tags: ['UI components', 'Accessibility', 'Layout patterns'],
    name: 'UI/UX Pattern Study',
    description:
      'Interface patterns studied and rebuilt from real products — spacing systems, states and interaction detail.',
    image: {
      src: '/images/skills/web/uiux.webp',
      alt: 'Illustration of interface components, swatches and a cursor linked by guide lines',
      width: 1200,
      height: 800,
    },
    links: [],
  },
  {
    id: 'reel-edit',
    number: '09',
    color: 'yellow',
    discipline: 'creative',
    category: 'Creative practice',
    tags: ['CapCut', 'Captions', 'Sound design'],
    name: 'Short-form Reel Edit',
    description:
      'A vertical short-form edit with hook-first pacing, captions and sound balance, cut and published in CapCut.',
    image: {
      src: '/images/skills/creator/reel.webp',
      alt: 'Illustration of a phone on a tripod recording a vertical edit beside a ring light',
      width: 1200,
      height: 800,
    },
    links: [],
  },
];

export const EXPERIENCE_STOPS: ExperienceStop[] = [
  {
    id: 'knpi',
    period: '2024 – Present · Diploma',
    title: 'Electrical & Electronics Engineering',
    place: 'Korea Nepal Polytechnic Institute',
    detail: 'Coursework and laboratory practice',
    offset: 0.21,
    skills: [
      { name: 'Circuits', color: '#b06a12', icon: 'circuit' },
      { name: 'PLC', color: '#296b99', icon: 'chip' },
      { name: 'Measurements', color: '#64508a', icon: 'gauge' },
    ],
  },
  {
    id: 'sterling',
    period: 'Training completed',
    title: 'Barista & F&B Service',
    place: 'Sterling International College of Hospitality',
    detail: 'Coffee preparation and service practice',
    offset: 0.77,
    skills: [
      { name: 'Barista', color: '#8a4b21', icon: 'coffee' },
      { name: 'F&B service', color: '#087e72', icon: 'tray' },
      { name: 'Guest care', color: '#2268ad', icon: 'chat' },
    ],
  },
  {
    id: 'self-taught',
    period: 'Independent learning',
    title: 'Web Design & Digital Content',
    place: 'Self-directed study',
    detail: 'Frontend, UI/UX and video editing',
    offset: 0.27,
    skills: [
      { name: 'Web design', color: '#087d9a', icon: 'web' },
      { name: 'UI/UX', color: '#31678d', icon: 'design' },
      { name: 'Video editing', color: '#64508a', icon: 'video' },
    ],
  },
];
