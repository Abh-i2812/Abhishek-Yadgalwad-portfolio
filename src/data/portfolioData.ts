import abhishekSuit from '../assets/abhishek-suit.png';

export interface SkillDoor {
  id: string;
  number: string;
  title: string;
  plaqueLabel: string;
  tagline: string;
  summary: string;
  color: string;
  accentGlow: string;
  highlights: string[];
  tools: string[];
  statScore: number;
}

export interface StoryMilestone {
  id: string;
  indexLabel: string;
  category: string;
  eraLabel: string;
  headline: string;
  subtitle: string;
  isPlaceholder?: boolean;
  bullets: string[];
  tint: string;
}

export interface ProjectItem {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'Web Development' | 'Programming' | 'UI/UX Design' | 'Creative Projects' | 'Technology & Innovation';
  technologies: string[];
  highlights: string[];
  isEditablePlaceholder?: boolean;
  mockupType: 'browser' | 'mobile' | 'system' | 'design';
  accentColor: string;
  /** Replace with your actual screenshot path (e.g. '/images/project-1.png') when available */
  screenshotUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const PORTFOLIO_OWNER = {
  fullName: 'Abhishek Yadgalwad',
  firstName: 'Abhishek',
  siteTitle: 'Abhishek Yadgalwad — Portfolio',
  roleBadge: 'Computer Engineering Student',
  profession: 'Computer Engineering Student / Aspiring Developer',
  heroIntro:
    "Hi, I'm Abhishek. A Computer Engineering student passionate about technology, development, creativity and building digital experiences.",
  aboutIntro:
    "I'm a Computer Engineering student interested in software development, programming, modern web technologies and creating innovative digital projects.",
  portraitSrc: abhishekSuit,
  aboutPortraitSrc: abhishekSuit,
  portraitAlt: 'Portrait photograph of Abhishek Yadgalwad',
  availabilityStatus: 'OPEN TO COLLABORATION & INTERNSHIPS',
  locationNote: 'Computer Engineering · Builder & Learner',
  contactEmailPlaceholder: 'abhishek.yadgalwad@example.com',
  contactPlaceholderNotice:
    'Editable placeholder details are marked in src/data/portfolioData.ts so you can plug in your real links, screenshots, and credentials anytime.',
};

export const FLIPBOOK_ROLES = [
  'Web Developer',
  'Programmer',
  'UI/UX Designer',
  'Creative Builder',
  'Tech Innovator',
];

export const SKILL_DOORS: SkillDoor[] = [
  {
    id: 'web-development',
    number: '01',
    title: 'Web Development',
    plaqueLabel: 'WEB DEVELOPMENT',
    tagline: 'FROM CONCEPT TO RESPONSIVE, INTERACTIVE INTERFACES',
    summary:
      'Building fast, accessible, and expressive websites using modern React, TypeScript, CSS architecture, and fluid motion systems.',
    color: '#1E2F4D',
    accentGlow: 'rgba(130, 175, 255, 0.32)',
    highlights: [
      'Component-driven React & TypeScript architecture',
      'Responsive layouts tailored for mobile, tablet & desktop',
      'Smooth scroll choreography with GSAP & Framer Motion',
      'Semantic HTML, clean CSS systems & performance focus',
      'Interactive UI states, modals & multi-step workflows',
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
    statScore: 90,
  },
  {
    id: 'programming',
    number: '02',
    title: 'Programming',
    plaqueLabel: 'PROGRAMMING',
    tagline: 'CORE LOGIC, ALGORITHMS & STRUCTURED PROBLEM SOLVING',
    summary:
      'Strong foundation in computer engineering principles, data structures, clean problem decomposition, and writing maintainable code.',
    color: '#462B41',
    accentGlow: 'rgba(218, 154, 210, 0.28)',
    highlights: [
      'Data structures, algorithms & logical problem solving',
      'Object-oriented & modular software design patterns',
      'Type-safe JavaScript / TypeScript application logic',
      'Debugging, optimization & clean code maintainability',
      'Version control workflows & collaborative engineering',
    ],
    tools: ['TypeScript', 'JavaScript', 'C / C++', 'Python', 'Git'],
    statScore: 86,
  },
  {
    id: 'ui-ux-design',
    number: '03',
    title: 'UI/UX Design',
    plaqueLabel: 'UI/UX DESIGN',
    tagline: 'CLARITY, HIERARCHY & THOUGHTFUL MICRO-INTERACTIONS',
    summary:
      'Designing human-centered interfaces with balanced typography, clear spacing rhythms, and intuitive interaction flows.',
    color: '#5A6955',
    accentGlow: 'rgba(176, 214, 165, 0.28)',
    highlights: [
      'Visual hierarchy & expressive editorial typography',
      'Wireframing, user flows & responsive grid systems',
      'Design tokens, light/dark themes & contrast discipline',
      'Purposeful hover states, transitions & micro-feedback',
      'Prototyping interactive concepts from idea to screen',
    ],
    tools: ['Figma', 'Design Systems', 'Prototyping', 'Wireframing', 'Motion UI'],
    statScore: 84,
  },
  {
    id: 'creative-projects',
    number: '04',
    title: 'Creative Projects',
    plaqueLabel: 'CREATIVE PROJECTS',
    tagline: 'BLENDING CODE, VISUAL STORYTELLING & 3D EXPERIMENTATION',
    summary:
      'Exploring interactive web experiences, 3D CSS & spatial metaphors, and expressive digital showcases that feel memorable.',
    color: '#8C4825',
    accentGlow: 'rgba(244, 174, 128, 0.30)',
    highlights: [
      '3D CSS perspective transforms & interactive surfaces',
      'Creative front-end storytelling & kinetic typography',
      'Custom visual components, cards & spatial transitions',
      'Playful yet restrained interactive polish',
      'Iterative visual experimentation from sketch to browser',
    ],
    tools: ['CSS 3D', 'SVG Craft', 'Three.js', 'Canvas', 'Creative Coding'],
    statScore: 82,
  },
  {
    id: 'technology-innovation',
    number: '05',
    title: 'Technology & Innovation',
    plaqueLabel: 'TECH & INNOVATION',
    tagline: 'CONTINUOUS LEARNING & BUILDING FOR WHAT COMES NEXT',
    summary:
      'Staying curious across modern web ecosystems, developer tooling, AI-assisted workflows, and practical engineering solutions.',
    color: '#2A4346',
    accentGlow: 'rgba(134, 216, 212, 0.28)',
    highlights: [
      'Exploring emerging web & software engineering tools',
      'Rapid prototyping of digital concepts and utilities',
      'Bridging hardware/CS theory with modern user products',
      'Performance-minded engineering & modern build pipelines',
      'Continuous self-driven technical exploration',
    ],
    tools: ['Vite', 'Modern Web APIs', 'AI Tooling', 'Cloud Basics', 'System Thinking'],
    statScore: 85,
  },
];

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: 'education',
    indexLabel: 'EDU',
    category: 'My Education',
    eraLabel: 'ACADEMIC FOUNDATION · EDITABLE',
    headline: 'My Education',
    subtitle: 'Computer Engineering Student — [Institution Name & Graduation Year Placeholder]',
    isPlaceholder: true,
    bullets: [
      'Pursuing Computer Engineering with a focus on software development, core computing systems, and modern web technologies.',
      'Coursework placeholder: Data Structures, Algorithms, Operating Systems, Database Management, and Software Engineering.',
      'Replace this block with your exact college/university name, semester/year, and key academic highlights.',
    ],
    tint: 'rgba(167, 196, 159, 0.24)',
  },
  {
    id: 'programming-journey',
    indexLabel: 'CODE',
    category: 'My Programming Journey',
    eraLabel: 'FIRST LINES TO FULL SYSTEMS',
    headline: 'My Programming Journey',
    subtitle: 'From curiosity about how software works to building interactive web applications',
    bullets: [
      'Started by learning core programming fundamentals, logic building, and problem decomposition.',
      'Progressed into front-end engineering with HTML, CSS, JavaScript, React, and TypeScript.',
      'Focused on writing clean, structured code while pairing engineering rigor with strong visual design.',
    ],
    tint: 'rgba(162, 187, 232, 0.24)',
  },
  {
    id: 'my-projects',
    indexLabel: 'WORK',
    category: 'My Projects',
    eraLabel: 'BUILDING IN PUBLIC & LEARNING BY DOING',
    headline: 'My Projects',
    subtitle: 'Turning concepts into working digital products, tools, and interactive experiences',
    bullets: [
      'Designed and built responsive web interfaces, interactive components, and developer tools.',
      'Practiced end-to-end execution: structuring requirements, designing UI flows, coding, and testing.',
      'Easily expand this section as new personal, academic, and collaborative builds go live.',
    ],
    tint: 'rgba(229, 179, 140, 0.24)',
  },
  {
    id: 'achievements',
    indexLabel: 'MILESTONE',
    category: 'My Achievements',
    eraLabel: 'RECOGNITION & GROWTH · EDITABLE',
    headline: 'My Achievements',
    subtitle: '[Hackathons, Certifications & Academic Milestones — Editable Placeholder]',
    isPlaceholder: true,
    bullets: [
      'Placeholder slot for hackathon participations, coding competitions, or technical certifications.',
      'Placeholder slot for dean’s list, club leadership, or open-source contributions once ready to add.',
      'Kept strictly authentic—no fabricated awards or unverified claims.',
    ],
    tint: 'rgba(216, 198, 138, 0.24)',
  },
  {
    id: 'future-goals',
    indexLabel: 'NEXT',
    category: 'My Future Goals',
    eraLabel: 'LOOKING AHEAD',
    headline: 'My Future Goals',
    subtitle: 'Growing into a versatile software engineer & creative technologist',
    bullets: [
      'Collaborate on real-world software products through internships, open source, and team builds.',
      'Deepen expertise across full-stack engineering, performance optimization, and interactive UI craft.',
      'Create technology that feels effortless, purposeful, and genuinely useful to people.',
    ],
    tint: 'rgba(196, 176, 176, 0.26)',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'interactive-portfolio-architecture',
    eyebrow: 'WEB DEVELOPMENT · CREATIVE BUILD',
    title: 'Interactive Editorial Portfolio',
    subtitle: 'Cinematic 3D doors, flipbook motion & dual-theme system',
    description:
      'A personal creative and developer portfolio built around tactile spatial metaphors—featuring a 3D spiral flipbook, pull-cord light/dark switch, arched interactive skill doors, and sticky scroll storytelling.',
    category: 'Web Development',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
    highlights: [
      'Pull-cord theme switcher with smooth token transitions across every surface',
      'Interactive 3D arched doors with perspective swing & detail drawers',
      'Fully responsive experience from 390px mobile to 1440px+ desktop',
    ],
    mockupType: 'browser',
    accentColor: '#1E2F4D',
  },
  {
    id: 'project-slot-two',
    eyebrow: 'PROGRAMMING · APPLICATION BUILD [EDITABLE]',
    title: 'Algorithm & Code Visualizer',
    subtitle: 'Interactive step-by-step execution & complexity explorer',
    description:
      'Editable project showcase slot designed for a programming or DSA application. Replace with your own project title, uploaded screenshot, and repository link in portfolioData.ts.',
    category: 'Programming',
    technologies: ['TypeScript', 'React', 'Algorithms', 'State Machines'],
    highlights: [
      'Clean visual breakdown of execution steps and state transitions',
      'Keyboard-friendly controls for play, pause, and step-through debugging',
      'Ready to swap in your actual project screenshot and live link',
    ],
    isEditablePlaceholder: true,
    mockupType: 'system',
    accentColor: '#462B41',
  },
  {
    id: 'project-slot-three',
    eyebrow: 'UI/UX DESIGN · PRODUCT CONCEPT [EDITABLE]',
    title: 'Student Productivity Workspace UI',
    subtitle: 'Minimalist planner, focus timer & coursework hub',
    description:
      'Editable UI/UX showcase slot representing a clean, low-friction study and project organizer built around warm neutral surfaces, crisp typographic hierarchy, and distraction-free focus flows.',
    category: 'UI/UX Design',
    technologies: ['UI/UX', 'Design System', 'Responsive Grid', 'Interactive Motion'],
    highlights: [
      'Warm paper-inspired visual hierarchy that reduces visual fatigue',
      'Modular task & deadline cards with clear status indicators',
      'Ready for your Figma prototype link or uploaded UI screenshots',
    ],
    isEditablePlaceholder: true,
    mockupType: 'mobile',
    accentColor: '#5A6955',
  },
  {
    id: 'project-slot-four',
    eyebrow: 'TECHNOLOGY & INNOVATION · LAB [EDITABLE]',
    title: 'Creative 3D & Motion Lab',
    subtitle: 'Experimental shaders, holographic cards & cursor physics',
    description:
      'Editable showcase slot for creative coding experiments—combining CSS 3D perspective transforms, pointer-driven holographic foil lighting, and physics-inspired spring animations.',
    category: 'Creative Projects',
    technologies: ['CSS 3D', 'Framer Motion', 'GSAP', 'Interactive UI'],
    highlights: [
      'Pointer-reactive tilt and specular sheen calculations',
      'Zero-dependency lightweight rendering for silky 60fps interactions',
      'Ready to connect to your live demos or uploaded media',
    ],
    isEditablePlaceholder: true,
    mockupType: 'design',
    accentColor: '#8C4825',
  },
];

export const ABOUT_DETAILS = [
  {
    label: 'EDUCATION',
    value: 'Computer Engineering Student',
    note: '[Editable: Add your college/university & graduation year]',
  },
  {
    label: 'TECHNICAL INTERESTS',
    value: 'Software Development & Modern Web',
    note: 'Full-stack fundamentals, interactive front-end engineering & UI/UX craft',
  },
  {
    label: 'CORE SKILLS',
    value: 'React · TypeScript · Programming · UI/UX',
    note: 'Building clean, responsive, and motion-driven digital products',
  },
  {
    label: 'PERSONAL JOURNEY',
    value: 'Engineering Logic Meets Visual Craft',
    note: 'Continuously learning, experimenting, and turning ideas into working code',
  },
];
