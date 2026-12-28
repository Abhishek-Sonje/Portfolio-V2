import {
  Article,
  InternalArticle,
  ExperienceItem,
  OpenSourceContribution,
  Project,
  StackGroup,
  StackItem,
} from "../types";

export const BIO =
  "I’m a software engineer working on voice AI and command-line tools. I spend an unreasonable amount of time getting small interactions right.";

export const HERO = {
  name: "Abhishek Sonje",
  role: "Software Engineer",
  tagline: "Engineer · Craftsman · Polymath",
  avatarSrc: "/profile.webp",
};

export const RESUME_URL =
  "https://drive.google.com/file/d/1SDLsRYVLKaHJQ4XWMMzSI9Xacn3TcrqQ/view?usp=sharing";

export const PROFILE = {
  email: "work.abhishek036@gmail.com",
  github: "https://github.com/Abhishek-Sonje",
  source: "https://github.com/Abhishek-Sonje/Portfolio-V2",
  contactHeading: "Let’s build something interesting.",
};

type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "x";
  handle: string;
  description: string;
  preview: {
    avatarSrc: string;
    bannerSrc: string | null;
    bannerAlt: string;
    bannerPosition: string;
  };
};

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: PROFILE.github,
    icon: "github",
    handle: "Abhishek-Sonje",
    description:
      "Developer tools, backend systems, and open-source contributions.",
    preview: {
      avatarSrc: "/gitProfile.webp",
      bannerSrc: null,
      bannerAlt: "",
      bannerPosition: "center",
    },
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abhishek-sonje-83a333209",
    icon: "linkedin",
    handle: HERO.tagline,
    description: "Software Engineer | DSA | Solving Problems",
    preview: {
      avatarSrc: HERO.avatarSrc,
      bannerSrc: "/linkedInBanner.webp",
      bannerAlt: "",
      bannerPosition: "center",
    },
  },
  {
    label: "X",
    href: "https://x.com/Abhi_SDev",
    icon: "x",
    handle: "@Abhi_SDev",
    description: "Teaching Claude how to code",
    preview: {
      avatarSrc: HERO.avatarSrc,
      bannerSrc: "/xBanner.webp",
      bannerAlt: "",
      bannerPosition: "center",
    },
  },
] as const satisfies readonly SocialLink[];

export const NAVIGATION = [
  { href: "/#intro", label: "Home" },
  { href: "/#experience", label: "Work" },
  { href: "/#projects", label: "Projects" },
  { href: "/#articles", label: "Blog" },
  { href: RESUME_URL, label: "Resume" },
] as const;

export const VOICE_AI: InternalArticle = {
  kind: "internal",
  title: "Why Cancelling a Voice AI Response Is Harder Than It Looks",
  summary: "A late write in Bolna and a queue with no reader in LiveKit.",
  subtitle:
    "What a late write in Bolna and 301 queued frames in LiveKit taught me about cancelling asynchronous work.",
  href: "/blog/cancelling-a-voice-ai-response",
  image: "/blog/voice-ai.webp",
  socialImage: "/blog/voice-ai-social.png",
  imageAlt: "An audio waveform interrupted as a caller starts speaking",
  date: "2026-12-28",
  minutes: 7,
};

export const BENCHMARKING = {
  kind: "external",
  title: "How Benchmarking Works",
  summary: "How AI agent benchmarks are built and graded.",
  href: "https://medium.com/@code.abhishek03/how-benchmarking-works-47a39c9d325e",
  image: "/blog/BenchmarkingBannar.webp",
  imageAlt: "Benchmarking banner with a carved stone backdrop",
  publication: "Medium",
} satisfies Article;

export const ARTICLES: Article[] = [VOICE_AI, BENCHMARKING];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "DODOX Studio",
    role: "Full-Stack Developer Intern",
    period: "Feb 2026 – Apr 2026",
    type: "Remote",
    points: [
      "Turned Figma designs into a website for Studio Mirae, an interior design client.",
      "Implemented horizontal scrolling and scroll-driven transitions.",
      "Built a stepper and a reusable SVG watermark component.",
      "Set Tailwind breakpoints for iPad Pro and desktop layouts.",
      "Added Framer Motion animations across the site.",
      "Implemented authentication and restricted routes by user role.",
      "Updated content schemas in Sanity CMS.",
    ],
    stack: [
      "Next.js",
      "React",
      "Sanity CMS",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    active: false,
    logo: "/logos/dodox.svg",
  },
  {
    company: "ACURON Technologies",
    role: "Full-Stack Engineering Intern",
    period: "Dec 2025 – Jan 2026",
    type: "Remote",
    points: [
      "Delivered features across three or more client projects.",
      "Reduced load times with lazy loading and code splitting.",
      "Worked directly with clients to turn requirements into working features.",
    ],
    stack: ["React.js", "Next.js", "Node.js", "Vercel"],
    active: false,
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Peek",
    summary: "An offline teleprompter that follows your voice.",
    subtitle: "Voice-Tracking Teleprompter for Windows",
    description:
      "Keep your script just below your webcam. Peek uses the Parakeet speech model on your PC to follow your words and hold your place when you pause. Once setup is complete, it works offline.",
    stack: ["Electron", "TypeScript", "Python"],
    github: "https://github.com/Abhishek-Sonje/peek",
    live: "https://peek-teleprompter.vercel.app/",
    highlight: "Windows beta",
    image: "/projects/peek.webp",
    imageAlt: "Peek displaying a script just above a video call on a laptop",
    languages: ["TypeScript", "Python"],
    preview: "peek",
    category: "Desktop app",
    video: "https://youtu.be/aDCmT1u1_GU",
  },
  {
    title: "ChalkAI",
    summary: "Draw on a whiteboard and get a real-time response from Gemini.",
    subtitle: "AI-Powered Whiteboard",
    description:
      "The whiteboard uses tldraw for the canvas and Gemini 2.5 Flash to interpret what you draw.",
    stack: ["Next.js", "TypeScript", "Google Gemini AI", "tldraw"],
    github: "https://github.com/Abhishek-Sonje/ChalkAI",
    live: "https://chalk-ai.vercel.app",
    highlight: "Gemini 2.5 Flash",
    image: "/projects/chalk-cover.webp",
    imageAlt: "A light bulb sketched on the ChalkAI whiteboard",
    languages: ["TypeScript"],
    preview: "chalk",
    category: "AI-powered EdTech Tool",
    video: "https://youtu.be/Fqv5-POVw6s",
  },
  {
    title: "Archie CLI",
    summary: "A CLI that updates architecture docs as a codebase changes.",
    subtitle: "AI-Powered Architecture Docs",
    description:
      "Uses a static import graph and two prompts with Gemini 1.5 Pro to update only the affected parts of ARCHITECTURE.md. Published on npm and downloaded more than 250 times.",
    stack: ["TypeScript", "Node.js", "Gemini 1.5 Pro", "npm"],
    github: "https://github.com/Abhishek-Sonje/archie",
    live: "https://archie.abhisheksonje.online",
    highlight: "250+ npm downloads",
    image: "/projects/archie-cover.webp",
    imageAlt: "Archie turning layers of code into an architecture diagram",
    languages: ["TypeScript"],
    preview: "archie",
    category: "Developer Tool",
  },
  {
    title: "Octo",
    summary: "Share a live terminal session through the browser.",
    subtitle: "Browser-Based Terminal Sharing",
    description:
      "A Go CLI runs the session in a pseudoterminal (PTY). WebSockets carry input and output, and a tunnel relay makes the session available outside the local network. The project was originally called Shelve.",
    stack: ["Go", "WebSocket", "PTY"],
    github: "https://github.com/Abhishek-Sonje/octo",
    live: null,
    highlight: "Built from scratch in WSL2",
    image: "/projects/octo-cover.webp",
    imageAlt:
      "Local and remote Octo terminals showing the same command and output",
    languages: ["Go"],
    preview: "octo",
    category: "CLI Tool",
  },
];

export const STACK_ITEMS: StackItem[] = [
  {
    name: "TypeScript",
    icon: "https://skillicons.dev/icons?i=ts",
    url: "https://www.typescriptlang.org/",
  },
  {
    name: "JavaScript",
    icon: "https://skillicons.dev/icons?i=js",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    name: "Python",
    icon: "https://skillicons.dev/icons?i=python",
    url: "https://www.python.org/",
  },
  {
    name: "Java",
    icon: "https://skillicons.dev/icons?i=java",
    url: "https://www.java.com/",
  },
  {
    name: "Go",
    icon: "https://skillicons.dev/icons?i=go",
    url: "https://go.dev/",
  },
  {
    name: "Node.js",
    icon: "https://skillicons.dev/icons?i=nodejs",
    url: "https://nodejs.org/",
  },
  {
    name: "Bun",
    icon: "https://skillicons.dev/icons?i=bun",
    url: "https://bun.sh/",
  },
  {
    name: "Zustand",
    icon: "https://user-images.githubusercontent.com/958486/218346783-72be5ae3-b953-4dd7-b239-788a882fdad6.svg",
    url: "https://github.com/pmndrs/zustand",
  },
  {
    name: "React.js",
    icon: "https://skillicons.dev/icons?i=react",
    url: "https://react.dev/",
  },
  {
    name: "Next.js",
    icon: "https://skillicons.dev/icons?i=nextjs",
    url: "https://nextjs.org/",
  },
  {
    name: "Tailwind CSS",
    icon: "https://skillicons.dev/icons?i=tailwind",
    url: "https://tailwindcss.com/",
  },
  {
    name: "Express.js",
    icon: "https://skillicons.dev/icons?i=express",
    url: "https://expressjs.com/",
  },
  {
    name: "PostgreSQL",
    icon: "https://skillicons.dev/icons?i=postgres",
    url: "https://www.postgresql.org/",
  },
  {
    name: "Redis",
    icon: "https://skillicons.dev/icons?i=redis",
    url: "https://redis.io/",
  },
  {
    name: "MongoDB",
    icon: "https://skillicons.dev/icons?i=mongodb",
    url: "https://www.mongodb.com/",
  },
  {
    name: "Git",
    icon: "https://skillicons.dev/icons?i=git",
    url: "https://git-scm.com/",
  },
  {
    name: "Docker",
    icon: "https://skillicons.dev/icons?i=docker",
    url: "https://www.docker.com/",
  },
  {
    name: "Postman",
    icon: "https://skillicons.dev/icons?i=postman",
    url: "https://www.postman.com/",
  },
  {
    name: "Vercel",
    icon: "https://skillicons.dev/icons?i=vercel",
    url: "https://vercel.com/",
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    label: "Frontend",
    items: [
      "React.js",
      "Next.js 15+",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
    ],
  },
  {
    label: "Backend",
    items: ["Node.js", "Bun", "Express.js", "Fastify"],
  },
  {
    label: "Databases & CMS",
    items: [
      "PostgreSQL",
      "Drizzle ORM",
      "ClickHouse",
      "Redis",
      "MongoDB",
      "Sanity CMS",
    ],
  },
  {
    label: "AI & Cloud",
    items: ["Google Gemini API", "Anthropic Claude API", "Vercel", "Docker"],
  },
  {
    label: "Tools",
    items: [
      "Git / GitHub",
      "Postman",
      "Go",
      "Python",
      "Java",
      "C",
      "Electron",
      "WebSocket",
    ],
  },
];

export const OPEN_SOURCE: OpenSourceContribution[] = [
  {
    org: "LiveKit",
    repo: "livekit/agents",
    summary: "Audio cleanup when speech recognition stops",
    brand: "livekit",
    logo: "/logos/livekit.webp",
    prUrl: "https://github.com/livekit/agents/pull/9569",
  },
  {
    org: "Bolna",
    repo: "bolna-ai/bolna",
    summary: "Keeping interrupted speech out of the next reply",
    brand: "bolna",
    logo: "/logos/bolna.jpg",
    prUrl: "https://github.com/bolna-ai/bolna/pull/1451",
  },
  {
    org: "Sugar Labs",
    repo: "sugarlabs/musicblocks",
    summary: "MIDI timing and instrument playback in Music Blocks",
    brand: "sugar",
    logo: "/logos/sugarLabs.svg",
    prUrl:
      "https://github.com/sugarlabs/musicblocks/pulls?q=is%3Apr+author%3AAbhishek-Sonje",
  },
  {
    org: "Dreamshift",
    repo: "dreamshiftdev/dreamshift",
    summary: "Preserving unread prompts when an agent stops",
    brand: "dreamshift",
    logo: "/logos/dreamshift.webp",
    prUrl: "https://github.com/dreamshiftdev/dreamshift/pull/8074",
  },
  {
    org: "GitNexus",
    repo: "abhigyanpatwari/GitNexus",
    summary: "Tracing calls to methods assigned on an instance",
    brand: "nexus",
    prUrl: "https://github.com/abhigyanpatwari/GitNexus/pull/4823",
  },
];
