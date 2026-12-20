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
    { value: `${yearsOfExperience}+`, label: "Years of experience" },
    { value: "50M+", label: "Patient interactions a year at GetWell" },
    { value: "40%", label: "Search ranking improvement at Axios" },
  ],
  specialties: [
    {
      title: "Frontend architecture",
      description:
        "Leading frontend strategy and architecture for a product web platform with React, TypeScript, and Next.js.",
    },
    {
      title: "Full-stack product delivery",
      description:
        "Owning data models, APIs, and billing workflows from first commit to a production-ready MVP.",
    },
    {
      title: "Content platforms and SEO",
      description:
        "Migrating a publication to Payload CMS and building SEO and performance systems for a national newsroom.",
    },
    {
      title: "AI-assisted development",
      description:
        "Using Claude Code, Cursor, and Codex to prototype quickly and iterate with founders on product direction.",
    },
  ],
};

export const projectsData: Project[] = [
  {
    id: "safari-ai-extension",
    title: "Safari AI extension",
    summary:
      "Sole developer of a mobile Safari extension that extracted page content and sent it through an API for LLM analysis and summaries, with voice mode, file uploads, and chat.",
    description:
      "I was the sole developer of a Safari extension for iOS that extracted page content and sent it to a backend, which processed it through an LLM to analyze and summarize the page. It also included a speech mode built on ElevenLabs and a chat where users could upload files or talk to the model. I owned it end to end, including releases, bug triage, and monitoring, and I was the on-call engineer, so any production issue came to me.",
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
      "Monitored the full path from client to backend to third-party APIs: extraction breaking on unusual sites, LLM errors and latency, and speech or upload problems",
    ],
    role: "Sole developer, GNOMI",
    impact:
      "I diagnosed and shipped fixes quickly as the on-call engineer. Running it alone taught me to design for failure up front, with clear error handling and monitoring on every external dependency.",
  },
  {
    id: "design-token-library",
    title: "Token-based UI library",
    summary:
      "Created a UI library and migrated 800 components to a token-based design system.",
    description:
      "At GNOMI, I created a UI library built on design tokens and implemented the migration of 800 components to it across the frontend applications, replacing hardcoded styles with shared tokens.",
    technologies: ["Design tokens", "Tailwind CSS", "React", "TypeScript"],
    highlights: [
      "Created a UI library built on a token-based design system",
      "Refactored the codebase so components use shared tokens instead of hardcoded styles",
      "Implemented the migration of 800 components across the frontend applications",
    ],
    role: "Senior Software Engineer, GNOMI",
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
    id: "subscription-platform",
    title: "Subscription billing platform",
    summary: "A Stripe subscription service shipped in 7 days.",
    description:
      "At a stealth AI fintech startup, I built and shipped a subscription-based web app end to end. I decided what to build by focusing on the shortest path to a revenue-ready MVP. The employer is under NDA, so product details are not shared.",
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
      "Core data models designed with Prisma on PostgreSQL, plus the APIs on top of them",
      "Stripe billing with webhook-driven handling for subscription and payment events",
      "Stripe subscription service built in 7 days",
      "Deployed with Pulumi",
    ],
    role: "Senior Software Engineer, stealth AI fintech startup",
    impact:
      "Subscriptions moved through their lifecycle correctly in real time, with plans, upgrades, and cancellations reflected in the app without manual fixes. We launched on an aggressive timeline.",
  },
  {
    id: "payload-migration",
    title: "WordPress to Payload CMS migration",
    summary: "Refinery29 moved to Payload CMS with zero data loss.",
    description:
      "Content migration infrastructure that moved Refinery29 from WordPress to Payload CMS.",
    technologies: ["Payload CMS", "WordPress", "ETL"],
    highlights: [
      "ETL processes orchestrated end to end",
      "Data models and API specifications designed for Payload CMS",
      "Cross-functional collaboration on maintainable backend services",
    ],
    role: "Software Engineer, Refinery29",
    impact: "Migrated with zero data loss.",
  },
  {
    id: "axios-seo-search",
    title: "Search, SEO, and redesign at Axios",
    summary: "Local homepage search, SEO systems, and an A/B-tested redesign.",
    description:
      "Led search improvements on local homepages, SEO systems, and a frontend redesign backed by A/B testing.",
    technologies: ["Elasticsearch", "A/B testing", "SEO"],
    highlights: [
      "Led a project to improve search on Axios local homepages",
      "Built SEO optimization systems and performance monitoring tools",
      "Redesign informed by user research, feedback, and A/B tests",
    ],
    role: "Software Engineer, Axios Media",
    impact:
      "40% improvement in Google search rankings and 25% higher user engagement.",
  },
  {
    id: "getwell-patient-interfaces",
    title: "HIPAA-compliant patient interfaces",
    summary: "Patient interfaces supporting 50 million interactions a year.",
    description:
      "Secure patient management interfaces designed with clinical teams.",
    technologies: ["HIPAA compliance", "User research"],
    highlights: [
      "Partnered with clinical teams on user-centered design",
      "Ran user interviews to improve patient care delivery",
    ],
    role: "Frontend Engineer, GetWell",
    impact: "Supported 50 million patient interactions annually.",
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
  summary:
    "Full-stack engineer with a frontend focus. I take products from 0 to 1, from APIs to user-intuitive interfaces, across media, health tech, and fintech.",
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
