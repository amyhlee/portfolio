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
    "Senior full-stack and frontend engineer in New York. React, TypeScript, Next.js, and Node.js across media, health tech, and fintech.",
};

export const aboutData: About = {
  mission:
    "I'm a senior full-stack engineer with a frontend focus, with experience across media, health tech, and fintech. I lead frontend architecture, ship 0 to 1 products end to end, and use AI agents to prototype and iterate faster.",
  bio: "I started on the frontend at GetWell, building HIPAA-compliant patient interfaces with clinical teams. At Axios I led a redesign shaped by user research and A/B testing, and built SEO systems that improved Google search rankings by 40%. At Refinery29 I built the infrastructure that migrated content from WordPress to Payload CMS with zero data loss. At a stealth fintech startup I architected Stripe subscription billing for a production-ready MVP. Now at GNOMI I lead frontend architecture and work with the founders on product direction.",
  stats: [
    { value: "5x", label: "Faster delivery with my AI agent workflow" },
    { value: "7 days", label: "To a full-stack MVP as the sole engineer" },
    { value: "30 → 90", label: "Lighthouse scores at Axios" },
    { value: "50M+", label: "Patient interactions a year at GetWell" },
  ],
  specialties: resumeKnowledge.personalInfo.specialties,
};

export const projectsData: Project[] = [
  {
    id: "ai-agent-workflow",
    title: "AI agent workflow",
    summary:
      "A custom AI agent workflow I built that takes features from Jira ticket to tested code, making delivery 5x faster.",
    description:
      "I built a custom workflow of AI agents around Claude Code that I use every day. It connects to Jira and Figma through MCP, so when I pick up a task it pulls in the ticket and the matching designs automatically, then handles context gathering, scaffolding, implementation, tests, and iteration. Decisions about architecture, data models, and how a system fails come back to me before work continues.",
    technologies: ["Claude Code", "MCP", "Jira", "Figma"],
    highlights: [
      "Pulls the Jira ticket and matching Figma designs through MCP when I pick up a task",
      "Automates context gathering, scaffolding, implementation, tests, and iteration",
      "Hard stops for my review on architecture, data models, and failure handling",
    ],
    role: "Senior Software Engineer, GNOMI",
    impact:
      "A feature that used to take 5 days now ships in 1. The agents handle the repetitive work and I keep the judgment calls. I also used the workflow to ship a full-stack MVP in 7 days as the sole engineer at a stealth AI fintech startup.",
  },
  {
    id: "safari-ai-extension",
    title: "Safari AI extension",
    summary:
      "Sole developer of an AI Safari extension for iOS, with LLM page summaries, ElevenLabs voice chat, and file uploads.",
    description:
      "As the sole developer, I specced this Safari extension for iOS with the founder, then built, shipped, and ran it in production. It extracts the page a user is reading and sends it to our backend for LLM analysis and a summary, and it includes a chat with an ElevenLabs voice mode and file uploads. I owned releases, bug triage, and monitoring, and I was the on-call engineer for it.",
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
      "Voice mode on ElevenLabs over WebRTC. When iOS blocked the audio processing it needs inside the extension, I moved the voice engine into a hidden iframe served by our Next.js app, with a verified postMessage channel to the popup",
      "Chat and summary output rendered as Markdown, with JWT-based auth, Zod-validated API responses, and Jotai for state",
      "Translated into 19 locales with a custom i18n module",
      "Tested with Vitest and React Testing Library, bundled with Webpack 5",
      "Monitored the full path from client to backend to third-party APIs: extraction breaking on unusual sites, LLM errors and latency, and speech or upload problems",
    ],
    role: "Sole developer, GNOMI",
    impact:
      "I diagnosed and shipped fixes fast as the on-call engineer. Running it alone taught me to design for failure up front: pages that blocked extraction got fallbacks that still gave the LLM enough context for a useful summary, and every external dependency got clear error handling and monitoring.",
  },
  {
    id: "mcp-docs-platform",
    title: "MCP documentation platform",
    summary:
      "An MCP documentation platform I took from 0 to 1 in 24 hours to unlock an enterprise partnership.",
    description:
      "To unlock an enterprise partnership at GNOMI, I built and launched an MCP documentation platform from 0 to 1 in 24 hours.",
    technologies: ["MCP"],
    highlights: [
      "Built and launched from 0 to 1 in 24 hours",
      "Delivered to support a partnership with an enterprise company",
    ],
    role: "Senior Software Engineer, GNOMI",
    impact: "Unlocked an enterprise partnership.",
  },
  {
    id: "design-token-library",
    title: "Token-based design system",
    summary:
      "Architected a token-based design system and migrated 800 components across all of GNOMI's frontend apps.",
    description:
      "At GNOMI, I architected a token-based design system and migrated 800 components to it across all frontend apps, replacing hardcoded styles with shared tokens.",
    technologies: ["Design tokens", "Tailwind CSS", "React", "TypeScript"],
    highlights: [
      "Created a UI library built on a token-based design system",
      "Refactored components to use shared tokens instead of hardcoded styles",
      "Migrated 800 components across all frontend apps",
    ],
    role: "Senior Software Engineer, GNOMI",
    impact:
      "Consistent branding across every app, and faster iteration on new features.",
  },
  {
    id: "subscription-platform",
    title: "Subscription MVP with Stripe billing",
    summary:
      "A full-stack subscription MVP I shipped in 7 days as the sole engineer.",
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
    role: "Senior Software Engineer, Stealth AI Fintech Startup",
    impact:
      "Payments stayed accurate in real time. Next time, I would design the event schema to support replaying past events, which makes debugging and backfills easier as the product grows.",
  },
  {
    id: "axios-seo-search",
    title: "Performance, SEO, and search at Axios",
    summary:
      "Led the performance team from Lighthouse 30 to 90 and drove a 40% gain in Google search rankings.",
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
  summary: `Senior full-stack engineer with ${yearsOfExperience}+ years across healthcare, media, and fintech, most recently at early-stage AI startups. Builds and ships 0→1 LLM and voice AI products in days using a custom AI agent workflow.`,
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
