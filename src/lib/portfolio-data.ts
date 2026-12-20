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
    "Senior full-stack engineer in New York who ships AI products end to end, from LLM and voice features to payments, design systems, and performance.",
};

export const aboutData: About = {
  mission:
    "I turn ideas into shipped AI products, from the first spec with founders to production, and I own them after launch.",
  bio: `I'm a senior full-stack engineer with ${yearsOfExperience}+ years across healthcare, media, and fintech, most recently at early-stage AI startups. I build products end to end, from the interface to the data models, APIs, and payments behind it, and I ship LLM and voice AI features to production. I'm driven by real deadlines and see work through to the finish, from MVPs shipped in days to a platform delivered in 24 hours. I communicate clearly and thrive on cross-team collaboration, from founders to users.`,
  stats: [
    { value: "7 days", label: "To a full-stack MVP as the sole engineer" },
    { value: "30 → 90", label: "Lighthouse performance gain on key pages" },
    { value: "50M+", label: "Patient interactions a year at GetWell" },
    {
      value: "5x",
      label: "Faster delivery with customized AI agent workflows",
    },
  ],
  specialties: resumeKnowledge.personalInfo.specialties,
};

export const projectsData: Project[] = [
  {
    id: "ai-agent-workflow",
    title: "AI agent workflow",
    summary:
      "A custom AI agent workflow, tailored to each role, that takes features from ticket to tested code 5x faster.",
    description:
      "I built a custom workflow of AI agents around Claude Code and have run it at my last two companies, customizing it for each role. It connects to Jira and Figma through MCP, so when I pick up a task it pulls in the ticket and the matching designs automatically, then handles context gathering, scaffolding, implementation, tests, and iteration. Decisions about architecture, data models, and how a system fails come back to me before work continues.",
    technologies: ["Claude Code", "MCP", "Jira", "Figma"],
    highlights: [
      "Pulls the Jira ticket and matching Figma designs through MCP when I pick up a task",
      "Automates context gathering, scaffolding, implementation, tests, and iteration",
      "Hard stops for my review on architecture, data models, and failure handling",
      "Customized for each role and used at my last two companies",
    ],
    role: "Creator",
    impact:
      "A feature that used to take 5 days now ships in 1. With it, I shipped a full-stack subscription MVP in 7 days as the sole engineer. The agents handle the repetitive work, and I keep the judgment calls.",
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
    role: "Sole developer",
    impact:
      "I diagnosed and shipped fixes fast as the on-call engineer. Running it alone taught me to design for failure up front: pages that blocked extraction got fallbacks that still gave the LLM enough context for a useful summary, and every external dependency got clear error handling and monitoring.",
  },
  {
    id: "mcp-docs-platform",
    title: "MCP developer documentation platform",
    summary:
      "Delivered a developer documentation platform for an MCP server with real-time research and Q&A in 24 hours, unlocking an enterprise partnership.",
    description:
      "To unlock an enterprise partnership, I built and launched a developer documentation platform for our MCP server, giving the partner's engineers what they needed to integrate real-time research and Q&A. I took it from 0 to 1 in 24 hours.",
    technologies: ["MCP", "Developer documentation"],
    highlights: [
      "Developer documentation for an MCP server with real-time research and Q&A",
      "Taken from 0 to 1 in 24 hours",
      "Delivered so an enterprise partner could start building on the MCP server",
    ],
    role: "Senior Software Engineer",
    impact: "Unlocked an enterprise partnership.",
  },
  {
    id: "design-systems",
    title: "Design systems",
    summary:
      "Architected a token-based design system as the sole developer and migrated 800 components to it.",
    description:
      "I architected a token-based design system as the sole developer and migrated 800 components to it across all frontend apps, replacing hardcoded styles with shared tokens. Earlier in my career, I shaped a shared design system and component library as a core member of a UI guild.",
    technologies: ["Design tokens", "Tailwind CSS", "React", "TypeScript"],
    highlights: [
      "Architected a token-based design system as the sole developer",
      "Migrated 800 components across all frontend apps, replacing hardcoded styles with shared tokens",
      "Shaped a shared design system and component library as a core member of a UI guild",
    ],
    role: "Sole developer",
    impact:
      "Consistent branding across every app, and faster iteration on new features.",
  },
  {
    id: "subscription-platform",
    title: "Subscription MVP with Stripe billing",
    summary:
      "A full-stack subscription MVP I shipped in 7 days as the sole engineer.",
    description:
      "I worked directly with the founder to spec and ship a full-stack MVP for a subscription web app in 7 days as the sole engineer, using my AI agent workflow. I decided what to build by focusing on the shortest path to a revenue-ready MVP: core data models, APIs, and Stripe billing with webhook-driven handling for subscription and payment events. I knew it was working because subscriptions moved through their lifecycle correctly in real time, with plans, upgrades, and cancellations reflected in the app without manual fixes.",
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
    role: "Sole engineer",
    impact:
      "Payments stayed accurate in real time, through upgrades, cancellations, and failed payments, without manual fixes.",
  },
  {
    id: "performance-seo-accessibility",
    title: "Performance, SEO, and accessibility",
    summary: `${yearsOfExperience}+ years making products fast, findable, and accessible, including Lighthouse scores from 30 to 90 and a 40% gain in Google rankings.`,
    description:
      "Performance, SEO, and accessibility have been part of every role I've had. I've led a performance team, engineered technical SEO infrastructure and performance monitoring, led the replacement of site search with Elasticsearch, and led a redesign driven by A/B testing. Most recently I've added GEO, so content is discoverable in AI answer engines as well as search.",
    technologies: [
      "Core Web Vitals",
      "Lighthouse",
      "SEO",
      "GEO",
      "Accessibility",
      "Elasticsearch",
      "A/B testing",
      "Fastly CDN",
      "CircleCI",
    ],
    highlights: [
      "Led the performance team, improving Core Web Vitals and raising Lighthouse performance scores from 30 to 90 on key pages",
      "Engineered technical SEO infrastructure and performance monitoring that took a national news site from barely showing up in Google search to consistent rankings",
      "Led the replacement of Google site search with Elasticsearch, delivering faster, more relevant results",
      "Led a redesign driven by A/B testing and direct customer feedback, increasing user engagement by 25%",
      "Made accessibility part of my work in every role, from hospital bedside dashboards to a subscription web app",
    ],
    role: "Across every role",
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
