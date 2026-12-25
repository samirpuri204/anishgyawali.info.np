export interface SkillFact {
  label: string;
  value: string;
}

export interface SkillDetailItem {
  index?: string;
  kind?: string;
  area?: string;
  title: string;
  description?: string;
  caption?: string;
  tags?: string[];
  image?: string;
  imageAlt?: string;
}

export type SkillSectionKind =
  | 'prose'
  | 'facts'
  | 'checklists'
  | 'cards'
  | 'tools'
  | 'gallery'
  | 'tracks'
  | 'projects'
  | 'templates';

export interface SkillDetailSection {
  kind: SkillSectionKind;
  label: string;
  heading?: string;
  intro?: string;
  paragraphs?: string[];
  chips?: string[];
  rows?: SkillFact[];
  groups?: { title: string; items: string[] }[];
  items?: SkillDetailItem[];
  footnote?: string;
  columns?: 2 | 3;
}

export interface SkillDetail {
  id: string;
  eyebrow: string;
  headline: [string, string];
  lede: string;
  facts: SkillFact[];
  cover: string;
  sections: SkillDetailSection[];
}

export const SKILL_DETAILS: Record<string, SkillDetail> = {
  engineering: {
    id: 'engineering',
    cover: '/images/skills/engineering/lab.webp',
    eyebrow: 'Engineering',
    headline: ['Electrical & Electronics,', 'studied properly.'],
    lede: 'Diploma coursework at Korea Nepal Polytechnic Institute — circuits and machines on paper, then the same ideas wired, measured and tested on a bench.',
    facts: [
      { label: 'Institution', value: 'KNPI' },
      { label: 'Programme', value: 'Diploma · EEE' },
      { label: 'Status', value: 'Currently pursuing' },
      { label: 'Focus', value: 'Circuits · Machines · PLC' },
    ],
    sections: [
      {
        kind: 'prose',
        label: 'Introduction',
        paragraphs: [
          'I am pursuing a **Diploma in Electrical & Electronics Engineering** at Korea Nepal Polytechnic Institute (KNPI). The programme is **in progress** — I am not a certified engineer and the diploma is not completed.',
          'What I can show is the work: lecture-based theory in circuit analysis, devices, machines and microprocessors, paired with laboratory and workshop sessions where the same content has to actually function. Wiring that has to switch correctly, a measurement that has to be read accurately, a fault that has to be traced to its source.',
          'I care about the difference between being able to describe a circuit and being able to build, test and repair one. The practical list below is where that difference lives.',
        ],
        chips: ['Diploma in progress', 'Laboratory practice', 'Workshop practice'],
      },
      {
        kind: 'facts',
        label: 'Programme',
        rows: [
          { label: 'Programme', value: 'Diploma in Electrical & Electronics Engineering' },
          { label: 'Institution', value: 'Korea Nepal Polytechnic Institute (KNPI)' },
          { label: 'Status', value: 'Currently pursuing' },
          { label: 'Qualification', value: 'Not yet completed' },
        ],
      },
      {
        kind: 'cards',
        label: 'Subjects',
        heading: 'Coursework',
        intro: 'The core subjects that make up the diploma, and what each one actually covers.',
        columns: 2,
        items: [
          {
            index: 'ECA01',
            title: 'Electrical Circuit Analysis',
            description:
              'Network laws, steady-state and transient analysis, and the mathematics behind circuit behaviour.',
          },
          {
            index: 'EDC02',
            title: 'Electrical Devices and Circuits',
            description:
              'Semiconductor devices, diodes and transistors, and the circuits built around them.',
          },
          {
            index: 'EM03',
            title: 'Electrical Machines',
            description:
              'Transformers, DC and AC machines — construction, operating principles and characteristics.',
          },
          {
            index: 'MP04',
            title: 'Microprocessors',
            description: 'Processor architecture, instruction flow and basic interfacing concepts.',
          },
          {
            index: 'EIM05',
            title: 'Electrical Instruments & Measurements',
            description:
              'Meters, bridges and measurement technique, including accuracy and error awareness.',
          },
          {
            index: 'PLC06',
            title: 'Programmable Logic Controller',
            description:
              'Ladder logic, inputs and outputs, and sequenced control in laboratory exercises.',
          },
          {
            index: 'R&M07',
            title: 'Repair & Maintenance',
            description: 'Fault finding, appliance servicing and safe maintenance practice.',
          },
        ],
      },
      {
        kind: 'cards',
        label: 'Practical skills',
        heading: 'What I have actually done on a bench',
        intro:
          'Laboratory and workshop exposure, described as activity rather than as certified competence.',
        columns: 2,
        items: [
          {
            index: '01',
            title: 'Electrical wiring and installations',
            description:
              'Practical wiring exercises with attention to conductor selection, termination and safety.',
          },
          {
            index: '02',
            title: 'Two-way switch wiring',
            description:
              'Staircase and two-way switching circuits wired, tested and verified in the workshop.',
          },
          {
            index: '03',
            title: 'Electrical measurements and instruments',
            description:
              'Using multimeters, meters and instrument setups to read voltage, current and resistance.',
          },
          {
            index: '04',
            title: 'Motors and starters',
            description:
              'Motor connection, starter circuits and observation of starting behaviour.',
          },
          {
            index: '05',
            title: 'PLC laboratory practice',
            description:
              'Ladder logic exercises, I/O wiring and sequenced control tasks on lab PLCs.',
          },
          {
            index: '06',
            title: 'Basic troubleshooting and fault finding',
            description:
              'Working from symptom to cause — continuity checks, isolation and systematic testing.',
          },
          {
            index: '07',
            title: 'Consumer appliance repair and maintenance',
            description: 'Inspection, diagnosis and repair practice on common household appliances.',
          },
          {
            index: '08',
            title: 'Mechanical workshop activities',
            description:
              'Bench work, tool handling and fabrication basics alongside the electrical coursework.',
          },
          {
            index: '09',
            title: 'Metal cutting and basic workshop design',
            description:
              'Measuring, marking and cutting metal, plus basic design of small workshop jobs.',
          },
          {
            index: '10',
            title: 'Basic AutoCAD knowledge',
            description: 'Drawing simple electrical and mechanical layouts, dimensions and symbols.',
          },
          {
            index: '11',
            title: 'Mini-project and final-project learning',
            description:
              'Project work as part of the diploma, from planning through build and demonstration.',
          },
        ],
      },
      {
        kind: 'gallery',
        label: 'Laboratory & workshop',
        heading: 'Where the practice happens',
        intro:
          'Bench work, instruments and control practice.',
        items: [
          {
            title: 'Electrical laboratory',
            caption: 'Circuits, instruments and measurement practice.',
            image: '/images/skills/engineering/lab.webp',
          },
          {
            title: 'Mechanical workshop',
            caption: 'Bench work, metal cutting and fabrication basics.',
            image: '/images/skills/engineering/workshop.webp',
          },
          {
            title: 'Project work',
            caption: 'Mini-project and final-project assembly and testing.',
            image: '/images/skills/engineering/project.webp',
          },
        ],
      },
      {
        kind: 'projects',
        label: 'Engineering',
        heading: 'Engineering project gallery',
        intro: 'Practical exercises and project work, with the tools and setup used for each.',
        footnote: '4 projects shown',
        items: [
          {
            kind: 'Practical exercise',
            area: 'Engineering',
            title: 'Two-Way Switch Wiring',
            description:
              'Staircase lighting control wired, tested and verified as part of electrical installation practice.',
            tags: ['Electrical wiring', 'Two-way switches', 'Multimeter', '+1'],
            image: '/images/skills/engineering/wiring.webp',
          },
          {
            kind: 'Laboratory practice',
            area: 'Engineering',
            title: 'Motor Starter & Control Practice',
            description:
              'Connecting and observing motor starter circuits, including starting behaviour and control wiring.',
            tags: ['Motor starters', 'Contactor wiring', 'Electrical machines lab'],
            image: '/images/skills/engineering/starter.webp',
          },
          {
            kind: 'Laboratory practice',
            area: 'Engineering',
            title: 'PLC Ladder Logic Exercise',
            description:
              'Sequenced control tasks written and tested on laboratory PLCs with wired inputs and outputs.',
            tags: ['PLC', 'Ladder logic', 'Digital I/O', '+1'],
            image: '/images/skills/engineering/plc.webp',
          },
          {
            kind: 'Coursework practice',
            area: 'Engineering',
            title: 'AutoCAD Drawing Practice',
            description:
              'Simple electrical and mechanical layouts drawn with correct symbols, dimensions and layers.',
            tags: ['AutoCAD', 'Drafting', 'Symbols and layers'],
            image: '/images/skills/engineering/autocad.webp',
          },
        ],
      },
    ],
  },

  hospitality: {
    id: 'hospitality',
    cover: '/images/skills/hospitality/espresso.webp',
    eyebrow: 'Hospitality',
    headline: ['Coffee made properly,', 'guests looked after.'],
    lede: 'Completed practical training in Barista and Food & Beverage Service at Sterling International College of Hospitality — the craft of the bar and the discipline of the floor.',
    facts: [
      { label: 'Institution', value: 'Sterling International College' },
      { label: 'Training', value: 'Barista & F&B Service' },
      { label: 'Status', value: 'Training completed' },
      { label: 'Focus', value: 'Espresso · Brewing · Service' },
    ],
    sections: [
      {
        kind: 'prose',
        label: 'Training details',
        paragraphs: [
          'I completed training in **Barista and Food & Beverage Service** at Sterling International College of Hospitality. It is practical, hands-on training — **not a degree** and not an advanced professional qualification, and it is described as such throughout this site.',
          'The barista side is about control: grind, dose, water and time, adjusted by taste rather than guesswork. The service side is about the guest: how a table is approached, how a tray is carried, how a request is handled when it is not the one you expected.',
          'Both parts reward the same habit — do the small things correctly, every single time, even when nobody is checking.',
        ],
        chips: ['Training completed', 'Practical sessions', 'Service floor practice'],
      },
      {
        kind: 'checklists',
        label: 'Training content',
        heading: 'What the training covered',
        intro: 'Two halves of the same job — the bar and the floor.',
        groups: [
          {
            title: 'Barista Skills',
            items: [
              'Espresso preparation and extraction',
              'Coffee grinder and machine operation',
              'Coffee bean basics',
              'Hot and cold beverages',
              'Milk-based and black coffee',
              'V60 brewing',
              'French press brewing',
            ],
          },
          {
            title: 'Food & Beverage Service',
            items: [
              'Restaurant and hotel service fundamentals',
              'Customer communication and handling',
              'Tray handling',
              'Grooming and professional presentation',
              'Basic hospitality operations',
              'Food and beverage service practices',
            ],
          },
        ],
      },
      {
        kind: 'gallery',
        label: 'Gallery',
        heading: 'Practice, photographed',
        intro:
          'Espresso, manual brewing, service and training sessions.',
        items: [
          { title: 'Espresso', image: '/images/skills/hospitality/espresso.webp' },
          { title: 'V60 & French press', image: '/images/skills/hospitality/brewing.webp' },
          { title: 'Service sequence', image: '/images/skills/hospitality/service.webp' },
          { title: 'Training sessions', image: '/images/skills/hospitality/training.webp' },
        ],
      },
      {
        kind: 'projects',
        label: 'Practical work',
        heading: 'Hospitality practicals',
        intro: 'Extraction, brewing and service practice documented as projects.',
        footnote: '3 projects shown',
        items: [
          {
            kind: 'Training practice',
            area: 'Hospitality',
            title: 'Espresso Extraction Practice',
            description:
              'Dialling in grind, dose and extraction time to reach a balanced espresso shot.',
            tags: ['Espresso machine', 'Grinder', 'Scale', '+1'],
            image: '/images/skills/hospitality/espresso.webp',
          },
          {
            kind: 'Training practice',
            area: 'Hospitality',
            title: 'V60 & French Press Brewing',
            description:
              'Manual brewing with V60 and French press, controlling grind, ratio and timing.',
            tags: ['V60', 'French press', 'Kettle', '+2'],
            image: '/images/skills/hospitality/brewing.webp',
          },
          {
            kind: 'Training practice',
            area: 'Hospitality',
            title: 'Food & Beverage Service Practical',
            description:
              'Service sequence practice: greeting, tray handling, presentation and guest communication.',
            tags: ['Service sequence', 'Tray handling', 'Guest communication'],
            image: '/images/skills/hospitality/service.webp',
          },
        ],
      },
    ],
  },

  'web-technology': {
    id: 'web-technology',
    cover: '/images/skills/web/workspace.webp',
    eyebrow: 'Web & Technology',
    headline: ['Learning by building,', 'not by collecting tutorials.'],
    lede: 'Web design, UI/UX and frontend development studied independently — and applied to real pages, including this site.',
    facts: [
      { label: 'Mode', value: 'Independent learning' },
      { label: 'Focus', value: 'Design · Frontend' },
      { label: 'Current build', value: 'This portfolio' },
      { label: 'Workflow', value: 'GitHub · Vercel' },
    ],
    sections: [
      {
        kind: 'prose',
        label: 'What this section is',
        paragraphs: [
          'Web and technology is my **independent learning track**. I am not an advanced software engineer, and I do not present myself as an AI engineer. What I have is a habit of building: read the documentation, rebuild the pattern, then ship something that has to work on a real device.',
          'This portfolio is the clearest example. It is a multi-page Next.js site with a design system, dark and light themes, accessible navigation, project filtering, gallery light-boxes and a server-validated contact form — designed and implemented end to end.',
          'I learn in public and I document what breaks. That is slower than copying a template, and far more useful.',
        ],
        chips: ['Self-directed', 'Project-based', 'Accessibility-aware'],
      },
      {
        kind: 'tools',
        label: 'Currently',
        heading: 'Building this portfolio',
        items: [
          { title: 'Next.js' },
          { title: 'React' },
          { title: 'TypeScript' },
          { title: 'Tailwind CSS' },
          { title: 'Framer Motion' },
          { title: 'Figma (exploration)' },
          { title: 'Git & GitHub' },
          { title: 'Vercel' },
          { title: 'VS Code' },
          { title: 'AI tools' },
        ],
      },
      {
        kind: 'cards',
        label: 'Learning activities',
        heading: 'What I am actually studying',
        intro: 'Ten threads, each tied to something concrete rather than a course title.',
        columns: 2,
        items: [
          {
            index: '01',
            title: 'Web design',
            description:
              'Layout, spacing, type and colour decisions practised through rebuilds and original pages.',
          },
          {
            index: '02',
            title: 'UI/UX design exploration',
            description:
              'Studying interface patterns, hierarchy, flow and usability before writing code.',
          },
          {
            index: '03',
            title: 'Responsive website design',
            description:
              'Mobile-first layouts tested from small phones up to large displays, without horizontal overflow.',
          },
          {
            index: '04',
            title: 'Frontend development learning',
            description:
              'Component structure, state, styling and accessibility — learned by building this site.',
          },
          {
            index: '05',
            title: 'Modern web technologies',
            description:
              'Following how frameworks, hosting and tooling evolve, and testing what is worth adopting.',
          },
          {
            index: '06',
            title: 'AI tools exploration',
            description:
              'Using AI assistants as a learning aid for research, drafting and debugging.',
          },
          {
            index: '07',
            title: 'Digital productivity',
            description:
              'Organising notes, tasks and files so learning and project work keep moving.',
          },
          {
            index: '08',
            title: 'Technology research',
            description:
              'Reading documentation and comparing options before committing to a tool.',
          },
          {
            index: '09',
            title: 'GitHub and development workflow',
            description:
              'Version control, commits and repository hygiene for personal projects.',
          },
          {
            index: '10',
            title: 'Personal website and portfolio projects',
            description:
              'This site itself — designed, built and maintained as a working project.',
          },
        ],
      },
      {
        kind: 'projects',
        label: 'Project previews',
        heading: 'Web & technology work',
        intro: 'Builds and studies, including the site you are reading.',
        footnote: '3 projects shown',
        items: [
          {
            kind: 'Live project',
            area: 'Web & Technology',
            title: 'Anish Gyawali — Portfolio Website',
            description:
              'This website: a Next.js portfolio designed and built from scratch to present four disciplines in one place.',
            tags: ['Next.js', 'React', 'TypeScript', '+3'],
            image: '/images/skills/web/portfolio.webp',
          },
          {
            kind: 'Learning project',
            area: 'Web & Technology',
            title: 'Responsive Layout Study',
            description:
              'Rebuilding common layout patterns mobile-first, then checking them from 320px to large displays.',
            tags: ['CSS Grid', 'Flexbox', 'Tailwind CSS', '+1'],
            image: '/images/skills/web/responsive.webp',
          },
          {
            kind: 'Learning project',
            area: 'Web & Technology',
            title: 'UI/UX Pattern Study',
            description:
              'Collected and analysed interface patterns — hierarchy, spacing, states and accessibility.',
            tags: ['Design analysis', 'Accessibility', 'Figma (exploration)'],
            image: '/images/skills/web/uiux.webp',
          },
        ],
      },
      {
        kind: 'prose',
        label: 'AI tools as a learning aid',
        heading: 'AI tools as a learning aid',
        paragraphs: [
          'I use AI assistants for research, drafting and debugging — always reviewing the output and understanding the change before shipping it. The design decisions and the final implementation are mine.',
        ],
      },
    ],
  },

  'digital-creator': {
    id: 'digital-creator',
    cover: '/images/skills/creator/reel.webp',
    eyebrow: 'Digital Creator',
    headline: ['Content, cuts and', 'digital craft.'],
    lede: 'Short-form content, CapCut video editing, image design, social media management and legitimate digital services — the creative side of the same practice.',
    facts: [
      { label: 'Discipline', value: 'Content & video' },
      { label: 'Primary tool', value: 'CapCut' },
      { label: 'Platforms', value: 'Reels · TikTok · Shorts' },
      { label: 'Templates', value: 'Published' },
    ],
    sections: [
      {
        kind: 'tracks',
        label: 'Subcategories',
        heading: 'Five kinds of creative work',
        intro:
          'Each one is a practical track with a defined scope — described plainly, with no borrowed case studies.',
        columns: 2,
        items: [
          {
            index: 'A',
            title: 'Digital Content Creation',
            description:
              'Concept-first content for short-form platforms: what the piece is for, who it is for, and how it should feel.',
            tags: [
              'Short-form content',
              'Reels and social media content',
              'Visual storytelling',
              'Content planning',
              'Creative concepts',
            ],
          },
          {
            index: 'B',
            title: 'Video Editing',
            description:
              "Editing in CapCut: pacing, captions, transitions and sound, exported for each platform's format.",
            tags: [
              'Short-form video editing',
              'Social media video editing',
              'Reels and promotional videos',
              'CapCut editing',
              'CapCut templates',
            ],
          },
          {
            index: 'C',
            title: 'Image Editing & Design',
            description:
              'Static visuals that carry the same identity as the video work — covers, posts and promotional graphics.',
            tags: [
              'Social media graphics',
              'Visual content design',
              'Image editing',
              'Digital branding',
              'Promotional visuals',
            ],
          },
          {
            index: 'D',
            title: 'Social Media Management',
            description:
              'Keeping an account consistent: planning, scheduling, replying, and reviewing what performed.',
            tags: [
              'Social media account management',
              'Content planning and scheduling',
              'Audience engagement',
              'Social media marketing',
              'Business social media services',
              'Online presence development',
            ],
          },
          {
            index: 'E',
            title: 'Gaming & Digital Technology Services',
            description:
              'Legitimate digital help only: official top-ups and genuine purchases. No cracked software, pirated apps or shared accounts.',
            tags: [
              'Game top-up assistance',
              'Assistance with purchasing legitimate premium applications and subscriptions',
              'Digital product assistance',
              'Technology-related digital help and services',
            ],
          },
        ],
        footnote:
          'Legitimate services only. No cracked applications, pirated software, stolen accounts or unauthorised digital products — and no requests for account credentials.',
      },
      {
        kind: 'templates',
        label: 'CapCut templates',
        heading: 'Template gallery',
        intro:
          'Editable templates — open one, swap the clips and text, then export.',
        items: [
          {
            kind: 'Short-form',
            title: 'Short-form Opener',
            description:
              'A fast vertical opener with editable title text and a quick-cut sequence. Replace the clips and export.',
            tags: ['Editable'],
            image: '/images/skills/creator/template-01.webp',
          },
          {
            kind: 'Promotional',
            title: 'Promo Beat Cut',
            description:
              'Beat-matched promotional template for product or service announcements, with editable title slots.',
            tags: ['Editable'],
            image: '/images/skills/creator/template-02.webp',
          },
          {
            kind: 'Story',
            title: 'Caption Story',
            description:
              'Caption-led storytelling layout for talking-point clips, with clean lower thirds.',
            tags: ['Editable'],
            image: '/images/skills/creator/template-03.webp',
          },
          {
            kind: 'Visual',
            title: 'Grid Reveal',
            description:
              'A grid reveal transition set for showcasing several clips in a single short video.',
            tags: ['Editable'],
            image: '/images/skills/creator/template-04.webp',
          },
        ],
      },
      {
        kind: 'cards',
        label: 'How the work happens',
        heading: 'A short, honest process.',
        intro:
          'No elaborate agency workflow — just the steps that keep a small project moving and predictable.',
        columns: 2,
        items: [
          {
            index: '1.',
            title: 'Brief',
            description:
              'What it is for, who it is for, where it will be posted, and any brand constraints.',
          },
          {
            index: '2.',
            title: 'Concept',
            description:
              'A short direction — structure, hook, pacing and the visual approach — agreed before editing.',
          },
          {
            index: '3.',
            title: 'Build',
            description:
              'Editing or design work with clear checkpoints, so revisions happen early and cheaply.',
          },
          {
            index: '4.',
            title: 'Deliver',
            description:
              'Exports at the right aspect ratio and length, with source files where agreed.',
          },
        ],
      },
      {
        kind: 'projects',
        label: 'Creative work',
        heading: 'Digital creator projects',
        intro: 'Edits, templates and social content — including what is published today.',
        footnote: '3 projects shown',
        items: [
          {
            kind: 'Creative practice',
            area: 'Digital Creator',
            title: 'Short-form Reel Edit',
            description:
              'A vertical short-form edit with hook-first pacing, captions and sound design in CapCut.',
            tags: ['CapCut', 'Captions', 'Sound design'],
            image: '/images/skills/creator/reel.webp',
          },
          {
            kind: 'Published templates',
            area: 'Digital Creator',
            title: 'CapCut Template Set',
            description:
              'Editable CapCut templates published for others to open, customise and export.',
            tags: ['CapCut', 'Templates', 'Motion timing'],
            image: '/images/skills/creator/template-01.webp',
          },
          {
            kind: 'Creative practice',
            area: 'Digital Creator',
            title: 'Social Content Plan',
            description:
              'A working content plan: themes, formats, posting rhythm and a review loop.',
            tags: ['Content planning', 'Scheduling', 'Analytics review'],
            image: '/images/skills/creator/content.webp',
          },
        ],
      },
    ],
  },
};
