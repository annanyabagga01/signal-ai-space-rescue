export type SkillIconKey =
  | 'react'
  | 'nextjs'
  | 'typescript'
  | 'tailwind'
  | 'javascript'
  | 'python'
  | 'ai'
  | 'git'
  | 'design'
  | 'puzzle';

export type SkillCategory = 'Frontend' | 'AI & Code' | 'Craft';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  icon: SkillIconKey;
  description: string;
  xp: number;
  maxXp: number;
  levelLabel: string;
}

export type ProjectCategory = 'AI' | 'Web Apps' | 'Creative';

export type ProjectEmblemId =
  | 'truecompanion'
  | 'cineflix'
  | 'soan-booth'
  | 'neobharat'
  | 'safenest'
  | 'smartexit'
  | 'translatorbuddy'
  | 'timetravelos'
  | 'signal-ai'
  | 'portfolio-exe';

export interface ProjectItem {
  id: string;
  levelNumber: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  detailedOverview: string;
  highlights: string[];
  technologies: string[];
  xpPoints: number;
  githubUrl: string;
  liveDemoUrl?: string;
  emblem: ProjectEmblemId;
}

export interface ContactLinkItem {
  id: 'email' | 'github' | 'linkedin' | 'telegram';
  label: string;
  handle: string;
  href: string;
  actionLabel: string;
  external: boolean;
}

export interface StatusRow {
  label: string;
  value: string;
}

export const PORTFOLIO_DATA = {
  brand: {
    logo: 'ANNANYA.EXE',
    copyrightName: 'Annanya Bagga',
    year: '2026',
  },

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    kicker: 'PLAYER 01',
    name: 'ANNANYA BAGGA',
    subtitle: 'Frontend Developer | AI Enthusiast | Creative Builder',
    description:
      'I build thoughtful digital experiences, experiment with AI, and turn creative ideas into interactive products.',
    primaryCta: {
      label: 'EXPLORE LEVELS',
      href: '#projects',
    },
    secondaryCta: {
      label: 'CONTACT PLAYER',
      href: '#contact',
    },
    playerCard: {
      // Replace this path with your own photo anytime (e.g. '/my-photo.jpg' in /public)
      photoUrl: '/assets/aistudio/Snapchat-76444236_0453a0a4.jpg',
      photoAlt: 'Monochrome portrait of Annanya Bagga',
      playerName: 'Annanya',
      level: 'Developer',
      status: 'Open to Opportunities',
      playerCode: 'P-01',
    },
    highlightsStrip: [
      { label: 'Levels Built', value: '10 Projects' },
      { label: 'Equipped Skills', value: '10 Power-Ups' },
      { label: 'Core Focus', value: 'Frontend & AI' },
      { label: 'Current Mode', value: 'Open to Build' },
    ],
  },

  about: {
    sectionTitle: 'PLAYER BIO',
    heading: 'About the player',
    bio: "Hey, I'm Annanya, a developer and student who enjoys building modern web experiences and exploring the possibilities of AI. I love experimenting with new technologies, participating in hackathons, and turning ideas into projects that people can actually use.",
    // Replace this path with your own workspace or portrait photo anytime
    profileImageUrl: '/src/assets/images/about_player_workspace_1795862940043.jpg',
    profileImageAlt: 'Monochrome view of Annanya Bagga creative developer desk setup',
    statusPanelTitle: 'PLAYER STATUS',
    statusRows: [
      { label: 'Name', value: 'Annanya Bagga' },
      { label: 'Class', value: 'Frontend & AI Builder' },
      { label: 'Playstyle', value: 'Hackathons & Rapid Prototyping' },
      { label: 'Current Quest', value: 'Interactive Web & Applied AI' },
      { label: 'Availability', value: 'Open to Internships & Collabs' },
    ] as StatusRow[],
  },

  skillsSection: {
    sectionTitle: 'POWER-UPS UNLOCKED',
    heading: 'Equipped Abilities',
    subtitle:
      'Core technologies, engineering habits, and design instincts leveled up through real-world builds and hackathons.',
  },

  skills: [
    {
      id: 'react',
      name: 'React',
      category: 'Frontend',
      icon: 'react',
      description: 'Modular component architecture, custom hooks, and fluid stateful interfaces.',
      xp: 940,
      maxXp: 1000,
      levelLabel: 'LVL 09',
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      category: 'Frontend',
      icon: 'nextjs',
      description: 'Full-stack React routing, server rendering, and production-ready web performance.',
      xp: 860,
      maxXp: 1000,
      levelLabel: 'LVL 08',
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'Frontend',
      icon: 'typescript',
      description: 'Strict type modeling for predictable codebases and cleaner refactoring.',
      xp: 890,
      maxXp: 1000,
      levelLabel: 'LVL 09',
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      category: 'Frontend',
      icon: 'tailwind',
      description: 'Precision responsive systems, dark/light themes, and clean spatial rhythm.',
      xp: 950,
      maxXp: 1000,
      levelLabel: 'LVL 09',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'AI & Code',
      icon: 'javascript',
      description: 'Modern ES2022+, async workflows, browser APIs, and interactive DOM craft.',
      xp: 920,
      maxXp: 1000,
      levelLabel: 'LVL 09',
    },
    {
      id: 'python',
      name: 'Python',
      category: 'AI & Code',
      icon: 'python',
      description: 'Rapid prototyping, automation scripts, data processing, and AI tooling.',
      xp: 840,
      maxXp: 1000,
      levelLabel: 'LVL 08',
    },
    {
      id: 'ai-api',
      name: 'AI API Integration',
      category: 'AI & Code',
      icon: 'ai',
      description: 'Connecting LLMs, structured outputs, and smart workflows into usable products.',
      xp: 900,
      maxXp: 1000,
      levelLabel: 'LVL 09',
    },
    {
      id: 'git',
      name: 'Git & GitHub',
      category: 'AI & Code',
      icon: 'git',
      description: 'Branching workflows, pull requests, collaborative hackathon shipping, and CI.',
      xp: 880,
      maxXp: 1000,
      levelLabel: 'LVL 08',
    },
    {
      id: 'ui-ux',
      name: 'UI/UX Design',
      category: 'Craft',
      icon: 'design',
      description: 'Visual hierarchy, wireframing, micro-interactions, and mobile-first ergonomics.',
      xp: 870,
      maxXp: 1000,
      levelLabel: 'LVL 08',
    },
    {
      id: 'problem-solving',
      name: 'Problem Solving',
      category: 'Craft',
      icon: 'puzzle',
      description: 'Deconstructing ambiguous ideas into practical, shippable technical solutions.',
      xp: 930,
      maxXp: 1000,
      levelLabel: 'LVL 09',
    },
  ] as SkillItem[],

  projectsSection: {
    sectionTitle: 'WORLD MAP',
    heading: 'Choose Your Level',
    subtitle:
      'Ten playable stages across AI products, web applications, and experimental creative interfaces. Select any level to inspect details or launch.',
  },

  projects: [
    {
      id: 'truecompanion',
      levelNumber: 'LVL 01',
      title: 'TrueCompanion',
      category: 'AI',
      shortDescription: 'AI-powered companion project.',
      detailedOverview:
        'An empathetic, conversational AI companion designed around natural check-ins, contextual memory, and calm minimal interaction patterns.',
      highlights: [
        'Context-aware conversation flow powered by modern AI APIs',
        'Distraction-free interface tuned for mobile and desktop sessions',
        'Structured prompt engineering for supportive, grounded responses',
      ],
      technologies: ['React', 'TypeScript', 'AI API', 'Tailwind CSS'],
      xpPoints: 1400,
      githubUrl: 'https://github.com/annanyabagga01/TrueCompanion',
      liveDemoUrl: 'https://truecompanion-23a602.he2.app/',
      emblem: 'truecompanion',
    },
    {
      id: 'cineflix',
      levelNumber: 'LVL 02',
      title: 'Cineflix',
      category: 'AI',
      shortDescription:
        'Movie discovery platform with analytics and AI-powered features.',
      detailedOverview:
        'A sleek cinema discovery web app blending rich catalog browsing, watch-taste analytics, and AI-assisted mood recommendations.',
      highlights: [
        'Smart film curation and natural-language mood search',
        'Visual breakdown of genres, ratings, and viewing habits',
        'Fast responsive grid built for effortless browsing on phones',
      ],
      technologies: ['Next.js', 'TypeScript', 'AI API', 'Tailwind CSS'],
      xpPoints: 1550,
      githubUrl: 'https://github.com/annanyabagga01/Cineflix',
      liveDemoUrl: 'https://cineflix-1.ai.studio/',
      emblem: 'cineflix',
    },
    {
      id: 'soan-booth',
      levelNumber: 'LVL 03',
      title: 'SoAn Booth',
      category: 'Creative',
      shortDescription: 'Interactive digital photobooth experience.',
      detailedOverview:
        'A playful browser-based digital photobooth letting users capture multi-frame strips, switch monochrome and retro frames, and download keepsakes instantly.',
      highlights: [
        'Real-time camera capture with timed arcade countdown',
        'Customizable photo strip layouts and monochrome filters',
        'Zero-install browser export ready for instant sharing',
      ],
      technologies: ['React', 'Canvas API', 'Tailwind CSS', 'JavaScript'],
      xpPoints: 1200,
      githubUrl: 'https://github.com/annanyabagga01/SoAn-Booth',
      liveDemoUrl: 'https://soan-photobooth.netlify.app/',
      emblem: 'soan-booth',
    },
    {
      id: 'neobharat-2050',
      levelNumber: 'LVL 04',
      title: 'NeoBharat 2050',
      category: 'Creative',
      shortDescription: 'Futuristic technology and India-focused concept.',
      detailedOverview:
        'An interactive vision of India in 2050 exploring clean transit, digital public infrastructure, sustainable cities, and frontier research.',
      highlights: [
        'Editorial storytelling paired with futuristic interactive modules',
        'Data-inspired civic scenarios spanning climate, space, and mobility',
        'Fluid scroll choreography with crisp monochrome-inspired visual framing',
      ],
      technologies: ['Next.js', 'React', 'Framer Motion', 'UI/UX Design'],
      xpPoints: 1350,
      githubUrl: 'https://github.com/annanyabagga01/NeoBharat-2050',
      liveDemoUrl: 'https://neobharat-2050.netlify.app/',
      emblem: 'neobharat',
    },
    {
      id: 'safenest-ai',
      levelNumber: 'LVL 05',
      title: 'SafeNest AI',
      category: 'AI',
      shortDescription: 'AI-powered safety-focused application concept.',
      detailedOverview:
        'A calm, rapid-response personal safety assistant concept using AI triage, quick-action triggers, and accessible guidance when seconds matter.',
      highlights: [
        'One-tap emergency workflow designed for high-stress clarity',
        'AI-assisted situational guidance and structured safety checklists',
        'High-contrast mobile-first UI for immediate legibility',
      ],
      technologies: ['React', 'TypeScript', 'Python', 'AI API'],
      xpPoints: 1500,
      githubUrl: 'https://github.com/annanyabagga01/SafeNest-AI',
      emblem: 'safenest',
    },
    {
      id: 'smartexit',
      levelNumber: 'LVL 06',
      title: 'SmartExit',
      category: 'Web Apps',
      shortDescription: 'A smart project focused on simplifying user experiences.',
      detailedOverview:
        'A friction-reducing utility built to streamline everyday transitions, queues, and exit workflows through clear visual cues and minimal steps.',
      highlights: [
        'Eliminates unnecessary steps with an intuitive linear user journey',
        'Clean state management for predictable, rapid interactions',
        'Built with accessibility and mobile thumb ergonomics at the core',
      ],
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'UI/UX Design'],
      xpPoints: 1150,
      githubUrl: 'https://github.com/annanyabagga01/SmartExit',
      emblem: 'smartexit',
    },
    {
      id: 'translatorbuddy',
      levelNumber: 'LVL 07',
      title: 'TranslatorBuddy',
      category: 'Web Apps',
      shortDescription: 'A language translation project.',
      detailedOverview:
        'A fast, conversational translation companion designed to bridge everyday phrases, tone nuances, and clear side-by-side readability across languages.',
      highlights: [
        'Instant language swap and clear dual-pane comparison',
        'Tone-aware phrasing helpers for natural everyday communication',
        'Compact single-column mobile interface for travel and study',
      ],
      technologies: ['React', 'TypeScript', 'AI API', 'Tailwind CSS'],
      xpPoints: 1250,
      githubUrl: 'https://github.com/annanyabagga01/TranslatorBuddy',
      emblem: 'translatorbuddy',
    },
    {
      id: 'timetravelos',
      levelNumber: 'LVL 08',
      title: 'TimeTravelOS',
      category: 'Creative',
      shortDescription: 'A creative operating system-inspired project.',
      detailedOverview:
        'A browser-native retro-futuristic desktop environment letting visitors explore eras of computing through draggable windows, apps, and tactile UI details.',
      highlights: [
        'Windowed desktop metaphor with era-inspired visual transitions',
        'Playful system utilities and interactive nostalgia easter eggs',
        'Responsive adaptation that translates cleanly to touch screens',
      ],
      technologies: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
      xpPoints: 1450,
      githubUrl: 'https://github.com/annanyabagga01/TimeTravelOS',
      emblem: 'timetravelos',
    },
    {
      id: 'signal-ai',
      levelNumber: 'LVL 09',
      title: 'SIGNAL-AI',
      category: 'AI',
      shortDescription:
        'A project focused on reducing information noise and improving signal clarity.',
      detailedOverview:
        'An intelligent filtering and distillation tool that turns scattered updates and long streams into crisp, high-signal takeaways.',
      highlights: [
        'Noise-reduction pipeline surfacing key facts and next actions',
        'Clean typographic hierarchy engineered for rapid scanning',
        'Modular architecture built for custom information feeds',
      ],
      technologies: ['Next.js', 'Python', 'AI API', 'TypeScript'],
      xpPoints: 1600,
      githubUrl: 'https://github.com/annanyabagga01/SIGNAL-AI',
      emblem: 'signal-ai',
    },
    {
      id: 'portfolio-exe',
      levelNumber: 'LVL 10',
      title: 'Portfolio.exe',
      category: 'Web Apps',
      shortDescription: 'This retro gaming portfolio itself.',
      detailedOverview:
        'A strict monochrome arcade developer portfolio blending pixel typography, CRT scanlines, 3D hover physics, dual-theme architecture, and smooth Framer Motion transitions.',
      highlights: [
        'Strict black-and-white palette with dual Dark/Light mode persistence',
        'Centralized single-file data architecture for effortless updates',
        'Custom desktop pixel cursor and prefers-reduced-motion accessibility',
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      xpPoints: 1800,
      githubUrl: 'https://github.com/annanyabagga01/Annanya-Bagga-Portfolio',
      liveDemoUrl: 'https://annanya-bagga-portfolio.ai.studio',
      emblem: 'portfolio-exe',
    },
  ] as ProjectItem[],

  contact: {
    sectionTitle: 'FINAL STAGE',
    heading: "Let's build something cool.",
    description:
      "Have an idea, project, or opportunity? Let's connect and create something meaningful.",
    emailAddress: 'annanyabagga01@gmail.com',
    links: [
      {
        id: 'email',
        label: 'Email',
        handle: 'annanyabagga01@gmail.com',
        href: 'mailto:annanyabagga01@gmail.com',
        actionLabel: 'Send Mail',
        external: false,
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/annanyabagga01',
        href: 'https://github.com/annanyabagga01',
        actionLabel: 'View Repos',
        external: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'linkedin.com/in/annanyabagga24',
        href: 'https://linkedin.com/in/annanyabagga24',
        actionLabel: 'Connect',
        external: true,
      },
      {
        id: 'telegram',
        label: 'Telegram',
        handle: 't.me/annanya_bagga',
        href: 'https://t.me/annanya_bagga',
        actionLabel: 'Message',
        external: true,
      },
    ] as ContactLinkItem[],
  },
};
