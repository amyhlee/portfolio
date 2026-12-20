import type {
  About,
  Contact,
  HeroContent,
  PortfolioData,
  Project,
  SiteContent,
  Skills,
} from "@/types/portfolio";
import { resumeKnowledge, yearsOfExperience } from "./resume-knowledge";

export const siteData: SiteContent = {
  url: "https://amylee.vercel.app",
  name: resumeKnowledge.personalInfo.name,
  title: "Amy Lee | Senior Fullstack & Frontend Engineer",
  description:
    "Senior full-stack engineer in New York building LLM and voice AI products, design systems, and payments across healthcare, media, and fintech.",
};

export const aboutData: About = {
  mission:
    "I build AI products end to end, from LLM-powered and voice features to design systems and payments. I've worked at both ends of the spectrum, improving large, established codebases and taking new products from zero to an MVP in days. I keep going until I find the best solution, not just the first one that works, and I do my best work under pressure.",
  bio: [
    "At GNOMI, I lead frontend architecture and AI product development, partner with the founders on the roadmap, and am on call for every product in production. I built a custom AI agent workflow that takes features from Jira ticket and Figma design to tested code, with every architectural decision coming back to me, and it made delivery 5x faster. With it I've shipped an 18-locale AI finance web app and a Safari extension with LLM page analysis and ElevenLabs voice chat, and delivered an MCP documentation platform in 24 hours for an enterprise partnership.",
    "Before GNOMI, I was the sole engineer at a stealth AI fintech startup, where I worked directly with the founder to ship a full-stack subscription MVP in 7 days. At Refinery29, I was part of the team that migrated thousands of articles to Payload CMS with zero data loss, and I integrated AI text-to-speech into articles as the sole engineer.",
    "At Axios, I led the performance team that raised Lighthouse scores from 30 to 90, and I drove a 40% improvement in Google search rankings. I started my career at GetWell, contributing to bedside dashboards used in US hospitals across 50M+ patient interactions a year. Working with clinicians there taught me to turn what users tell me into product decisions and to break complex ideas into simple parts.",
  ],
  stats: [
    { value: `${yearsOfExperience}+`, label: "Years of experience" },
    { value: "5x", label: "Faster delivery with my AI agent workflow" },
    { value: "7 days", label: "To a full-stack MVP as the sole engineer" },
    { value: "30 → 90", label: "Lighthouse scores at Axios" },
    { value: "40%", label: "Search ranking improvement at Axios" },
    { value: "50M+", label: "Patient interactions a year at GetWell" },
  ],
  specialties: resumeKnowledge.personalInfo.specialties,
};

export const projectsData: Project[] = [
  {
    id: "ai-agent-workflow",
    title: "AI agent workflow",
    summary:
      "A custom agent workflow that takes features from Jira ticket to tested code, accelerating delivery 5x.",
    description:
      "I built a custom workflow of AI agents around Claude Code, which I use daily. It connects to Jira and Figma through MCP, so when I pick up a task it pulls in the ticket and the matching designs automatically. From there it handles context gathering, scaffolding, implementation, tests, and iteration. Anything involving architecture, data models, or how a system fails comes back to me for a decision before work continues.",
    technologies: ["Claude Code", "MCP", "Jira", "Figma"],
    highlights: [
      "Pulls the Jira ticket and matching Figma designs through MCP when I pick up a task",
      "Automates context gathering, scaffolding, implementation, tests, and iteration",
      "Hard stops for my review on architecture, data models, and failure handling",
      "Also used to ship a full-stack subscription MVP in 7 days at a stealth AI fintech startup",
    ],
    role: "Senior Software Engineer, GNOMI",
    impact:
      "A feature that used to take 5 days now takes 1, so delivery is 5x faster. The agents do the repetitive work, and I keep the judgment calls.",
  },
  {
    id: "safari-ai-extension",
    title: "Safari AI extension",
    summary:
      "Sole client-side developer of a mobile Safari extension with LLM page analysis, ElevenLabs voice chat, and file uploads.",
    description:
      "At GNOMI, I was the sole client-side developer of a Safari extension for iOS. It extracts the content of the current page and sends it through a backend endpoint for LLM analysis and a summary, and it includes a chat with an ElevenLabs voice mode and file uploads. The same chat with voice mode also shipped in the web app. I specced the feature directly with the founder. The backend API that runs the LLM processing was not part of my work.",
    technologies: [
      "TypeScript",
      "React 19",
      "Manifest V3",
      "Safari Web Extension",
      "Swift",
      "Tailwind CSS",
      "Radix UI",
      "Jotai",
      "Zod",
      "JWT",
      "ElevenLabs",
      "Amplitude",
      "Webpack",
      "Vitest",
    ],
    highlights: [
      "Manifest V3 architecture with a background service worker, content scripts, and a popup UI, shipped inside a native Swift wrapper app",
      "Speech mode on ElevenLabs with audio worklets, plus chat with file uploads and voice",
      "Chat and summary output rendered as Markdown, with JWT-based auth, Zod-validated API responses, and Jotai for state",
      "Translated into 19 locales with a custom i18n module",
      "Tested with Vitest and React Testing Library, bundled with Webpack 5",
      "Owned post-launch fixes using direct customer feedback, and was on call for production issues",
    ],
    role: "Sole client-side developer, GNOMI",
    impact:
      "Running it in production taught me to design for failure. Some pages blocked content extraction, so I built fallbacks that pulled whatever was accessible to give the LLM enough context for a useful summary.",
  },
  {
    id: "mcp-docs-platform",
    title: "MCP documentation platform",
    summary:
      "An MCP documentation site built from 0 to 1 in 24 hours to unlock an enterprise partnership.",
    description:
      "At GNOMI, I built and launched an MCP documentation site from 0 to 1 in 24 hours to support a partnership with an enterprise company.",
    technologies: ["MCP"],
    highlights: [
      "Built and launched from 0 to 1 in 24 hours",
      "Supported a partnership with an enterprise company",
    ],
    role: "Senior Software Engineer, GNOMI",
    impact: "Unlocked an enterprise partnership.",
  },
  {
    id: "design-token-library",
    title: "Token-based design system",
    summary:
      "Architected a token-based design system and migrated 800 components across all frontend apps.",
    description:
      "At GNOMI, I created a UI library built on design tokens and migrated 800 components to it across all frontend apps, replacing hardcoded styles with shared tokens.",
    technologies: ["Design tokens", "Tailwind CSS", "React", "TypeScript"],
    highlights: [
      "Created a UI library built on a token-based design system",
      "Refactored components to use shared tokens instead of hardcoded styles",
      "Migrated 800 components across all frontend apps",
    ],
    role: "Senior Software Engineer, GNOMI",
    impact:
      "Consistent branding across the apps, and faster iteration and implementation of new features.",
  },
  {
    id: "api-layer-refactor",
    title: "Frontend API layer refactor",
    summary:
      "Split scattered API calls into a shared client, a services layer, and React hooks.",
    description:
      "At GNOMI, API calls were scattered across components. I restructured how the frontend talks to the backend: an Axios HTTP client holds shared config like auth and error handling, a services layer makes the actual API calls, and React hooks give components a simple interface. I used the same pattern when I re-architected the frontend at a stealth AI fintech startup.",
    technologies: ["React", "TypeScript", "Axios HTTP client"],
    highlights: [
      "Axios HTTP client with shared auth and error handling",
      "Services layer for the actual API calls",
      "React hooks as the interface components use",
    ],
    role: "Senior Software Engineer, GNOMI",
    impact:
      "The code became easier to test and reuse, and new features shipped faster.",
  },
  {
    id: "subscription-platform",
    title: "Subscription MVP with Stripe billing",
    summary:
      "A full-stack subscription MVP shipped in 7 days as the sole engineer.",
    description:
      "At a stealth AI fintech startup, I worked directly with the founder to spec and ship a full-stack MVP for a subscription web app in 7 days as the sole engineer, using my AI agent workflow. The company was pre-seed and had not launched yet. The employer is under NDA, so product details are not shared.",
    technologies: [
      "React",
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "Google Pub/Sub",
      "Redis",
      "Microservices",
      "Pulumi",
    ],
    highlights: [
      "Stripe billing in a microservices system, with webhooks routed through Google Pub/Sub",
      "Idempotent event handling, so late, out-of-order, or duplicate events never charge someone incorrectly or double-count",
      "Handles subscriptions, upgrades, cancellations, and failed payments",
      "Data models with Prisma on PostgreSQL, Redis, and infrastructure as code with Pulumi",
      "Re-architected the frontend into reusable hooks and services, with full responsiveness and accessibility support",
    ],
    role: "Senior Software Engineer, stealth AI fintech startup",
    impact:
      "Payments stayed accurate in real time. Next time, I would design the event schema to support replaying past events, which makes debugging and backfills easier as the product grows.",
  },
  {
    id: "portfolio-assistant",
    title: "Portfolio AI assistant",
    summary: "An interview-style chat grounded in my documented work.",
    description:
      "A chat assistant on this site that answers questions about my work, grounded only in documented experience.",
    technologies: ["Next.js", "TypeScript", "Anthropic API"],
    highlights: [
      "Streaming responses with a scoped system prompt",
      "Guardrails for off-topic and unsafe questions",
      "Rate limiting and emailed transcripts",
    ],
    role: "Creator",
    githubUrl: "https://github.com/amyhlee/portfolio",
  },
  {
    id: "payload-migration",
    title: "WordPress to Payload CMS migration",
    summary:
      "Part of the team that migrated thousands of articles to Payload CMS with zero data loss.",
    description:
      "At Refinery29, I was part of the team that migrated thousands of articles from WordPress to Payload CMS over about six months. The goal was a more intuitive CMS so editors could streamline their work, plus performance upgrades.",
    technologies: ["Payload CMS", "WordPress", "ETL"],
    highlights: [
      "ETL pipelines that preserved content, structure, and metadata",
      "Designed CMS data models and API specs, giving editors a more intuitive publishing workflow",
    ],
    role: "Software Engineer, Refinery29",
    impact: "Migrated with zero data loss.",
  },
  {
    id: "trinity-audio-tts",
    title: "AI text-to-speech for articles",
    summary:
      "Integrated Trinity Audio into Refinery29 articles as the sole engineer.",
    description:
      "At Refinery29, I was the sole engineer who integrated Trinity Audio, an AI text-to-speech platform, to add audio versions of articles.",
    technologies: ["Trinity Audio"],
    highlights: [
      "Audio versions of articles with AI text-to-speech",
      "Integrated as the sole engineer",
    ],
    role: "Software Engineer, Refinery29",
    impact: "Expanded accessibility for readers.",
  },
  {
    id: "axios-seo-search",
    title: "Performance, SEO, and search at Axios",
    summary:
      "Led the performance team from Lighthouse 30 to 90, plus SEO, search, and a redesign.",
    description:
      "At Axios, I led the performance team, engineered technical SEO infrastructure, led the replacement of Google site search with Elasticsearch, and led a redesign driven by A/B testing.",
    technologies: [
      "Core Web Vitals",
      "Lighthouse",
      "SEO",
      "Elasticsearch",
      "A/B testing",
      "Fastly CDN",
      "CircleCI",
    ],
    highlights: [
      "Led a performance team of three, improving Core Web Vitals and raising Lighthouse performance scores from 30 to 90 on key pages",
      "Engineered technical SEO infrastructure and performance monitoring, taking Axios from barely showing up in Google search to consistent rankings",
      "Replaced Google site search with Elasticsearch on local homepages for faster, more relevant results and higher user interaction",
      "Led a redesign driven by A/B testing, user research, and direct customer feedback",
      "Core member of the UI guild and a major contributor to the shared design system and component library",
    ],
    role: "Software Engineer, Axios",
    impact:
      "Lighthouse scores from 30 to 90, a 40% improvement in Google search rankings, and 25% higher user engagement.",
  },
  {
    id: "getwell-patient-interfaces",
    title: "Bedside dashboards for US hospitals",
    summary:
      "Frontend features for bedside dashboards across 50M+ patient interactions a year.",
    description:
      "At GetWell, I was a contributing member of the team behind an inpatient bedside dashboard used in hospitals across the US, where patients view their health records, make requests to hospital staff, order meals, and watch movies. I also worked on an online patient management system for outpatient clinics and on internal tools.",
    technologies: [
      "HIPAA compliance",
      "EHR data",
      "Accessibility",
      "User research",
    ],
    highlights: [
      "HIPAA-compliant EHR data handling, with secure data practices and logging for monitoring",
      "Took part in user interviews with clinical teams to streamline workflows and increase feature adoption",
      "Worked on accessibility",
    ],
    role: "Frontend Engineer, GetWell",
    impact: "The dashboards supported 50M+ patient interactions a year.",
  },
];

export const experienceData = resumeKnowledge.workExperience;

export const employers = experienceData.map((role) => role.company);

export const findProject = (id: string) =>
  projectsData.find((project) => project.id === id);

export const skillsData: Skills = {
  categories: resumeKnowledge.technicalSkills.map(({ category, skills }) => ({
    category,
    skills,
  })),
};

export const contactData: Contact = {
  email: "lee.asl@gmail.com",
  location: "New York, NY",
  github: "https://github.com/amyhlee",
  linkedin: "https://www.linkedin.com/in/alee29/",
  socialLinks: [
    {
      platform: "GitHub",
      url: "https://github.com/amyhlee",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/alee29/",
    },
    {
      platform: "Email",
      url: "mailto:lee.asl@gmail.com",
    },
  ],
};

export const heroData: HeroContent = {
  label: "Based in NYC",
  headline: "Senior Fullstack & Frontend Engineer",
  summary: `Senior full-stack engineer with ${yearsOfExperience}+ years building products in healthcare, media, and fintech, most recently at early-stage AI startups. Ship 0→1 products fast with AI-native workflows, including LLM-powered and voice AI features in production.`,
  email: contactData.email,
  resumeUrl: "/AmyLee_Resume.pdf",
};

export const portfolioData: PortfolioData = {
  about: aboutData,
  projects: projectsData,
  skills: skillsData,
  contact: contactData,
};

export { aboutData as about };
export { projectsData as projects };
export { skillsData as skills };
export { contactData as contact };

export default portfolioData;
