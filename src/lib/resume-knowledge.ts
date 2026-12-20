export interface WorkExperience {
  company: string;
  position: string;
  duration: string;
  location?: string;
  confidential?: boolean;
  responsibilities: string[];
  technologies: string[];
}

export interface Specialty {
  title: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  field?: string;
  year?: string;
  location?: string;
}

export interface Project {
  name: string;
  company: string;
  description: string;
  technologies: string[];
  outcomes: string[];
}

export interface TechnicalSkills {
  category: string;
  skills: string[];
}

export interface ResumeKnowledge {
  personalInfo: {
    name: string;
    title: string;
    yearsOfExperience: number;
    specialties: Specialty[];
    favoriteFood: string;
  };
  workExperience: WorkExperience[];
  education: Education[];
  technicalSkills: TechnicalSkills[];
  projects: Project[];
}

const CAREER_START_YEAR = 2020;

export const yearsOfExperience = new Date().getFullYear() - CAREER_START_YEAR;

export const resumeKnowledge: ResumeKnowledge = {
  personalInfo: {
    name: "Amy Lee",
    title: "Senior Fullstack and Frontend Engineer",
    yearsOfExperience,
    specialties: [
      {
        title: "AI product engineering",
        description:
          "Shipping LLM and voice AI features to production, from summaries and chat to real-time voice conversations.",
      },
      {
        title: "Full-stack product delivery",
        description:
          "Taking products from 0 to 1 end to end, from the interface to the data models, APIs, and payments.",
      },
      {
        title: "Frontend architecture and design systems",
        description:
          "Scalable frontend architecture and token-based design systems that keep products consistent and fast to build on.",
      },
      {
        title: "Performance, SEO, and accessibility",
        description:
          "Fast, accessible products that rank in search and show up in AI answer engines.",
      },
      {
        title: "AI-accelerated delivery",
        description:
          "Custom AI agent workflows that take features from ticket to tested code 5x faster, with my review on every architectural decision.",
      },
    ],
    favoriteFood: "croissants",
  },
  workExperience: [
    {
      company: "GNOMI",
      position: "Senior Software Engineer",
      duration: "Mar 2026 – Present",
      responsibilities: [
        "Lead frontend architecture and AI product development, partnering with founders on the roadmap and serving as production on-call across all products",
        "Built a custom AI agent workflow with Jira and Figma that takes features from ticket to tested code, with human review gating every architectural decision, accelerating delivery 5x",
        "Shipped an 18-locale AI finance web app and Safari extension featuring LLM page analysis, ElevenLabs voice chat, Stripe payments, and Plaid bank linking",
        "Architected a token-based design system and migrated 800 components across all frontend apps",
        "Delivered an MCP documentation platform in 24 hours to unlock an enterprise partnership",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "shadcn/ui",
        "Radix UI",
        "TanStack Query",
        "Jotai",
        "React Hook Form",
        "Zod",
        "next-intl",
        "Stripe",
        "Plaid",
        "Firebase",
        "Highcharts",
        "ElevenLabs",
        "Amplitude",
        "Vitest",
        "React Testing Library",
        "MSW",
        "AWS Amplify",
        "Manifest V3",
        "Safari Web Extension",
        "JWT",
        "MCP",
        "Claude Code",
      ],
    },
    {
      company: "Stealth AI Fintech Startup",
      position: "Senior Software Engineer",
      duration: "Oct 2025 – Jan 2026",
      confidential: true,
      responsibilities: [
        "Worked directly with the founder to spec and ship a full-stack MVP for a subscription web app in 7 days as the sole engineer using a custom AI agent workflow",
        "Architected Stripe billing in a microservices system, routing webhooks through Google Pub/Sub with idempotent handling to keep payments accurate in real time",
        "Re-architected the frontend into reusable hooks and services and added full responsiveness and accessibility support",
      ],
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
    },
    {
      company: "Refinery29",
      position: "Software Engineer",
      duration: "Oct 2024 – Sep 2025",
      location: "New York, NY",
      responsibilities: [
        "Migrated thousands of articles from WordPress to Payload CMS with zero data loss via ETL pipelines",
        "Designed CMS data models and API specs, giving editors a more intuitive publishing workflow",
        "Integrated AI text-to-speech (Trinity Audio) into articles as the sole engineer, expanding accessibility",
      ],
      technologies: ["Payload CMS", "WordPress", "ETL", "Trinity Audio"],
    },
    {
      company: "Axios",
      position: "Software Engineer",
      duration: "Nov 2022 – Aug 2024",
      location: "New York, NY",
      responsibilities: [
        "Led the performance team, improving Core Web Vitals and raising Lighthouse scores from 30 to 90",
        "Drove a 40% improvement in Google search rankings by engineering technical SEO infrastructure and performance monitoring, establishing consistent organic visibility",
        "Led the replacement of Google site search with Elasticsearch, delivering faster, more relevant results",
        "Led a redesign driven by A/B testing and direct customer feedback, increasing user engagement by 25%",
        "Shaped the shared design system and component library as a core member of the UI guild",
      ],
      technologies: [
        "Core Web Vitals",
        "Lighthouse",
        "SEO",
        "Elasticsearch",
        "A/B testing",
        "Fastly CDN",
        "CircleCI",
      ],
    },
    {
      company: "GetWell",
      position: "Frontend Engineer",
      duration: "May 2020 – Nov 2022",
      responsibilities: [
        "Contributed frontend features to bedside dashboards used in US hospitals, enabling patients to view health records, message staff, order meals, and access entertainment across 50M+ interactions a year",
        "Worked on an outpatient clinic platform and internal tools with HIPAA-compliant EHR data handling",
        "Partnered with clinicians in user interviews to streamline workflows, increase adoption, and improve accessibility",
      ],
      technologies: ["HIPAA compliance", "EHR data", "Accessibility"],
    },
  ],
  education: [
    {
      institution: "San Francisco State University",
      degree: "B.S. in Biology",
      location: "San Francisco, CA",
    },
  ],
  technicalSkills: [
    {
      category: "Frontend",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Design Systems",
        "Accessibility",
        "shadcn/ui",
        "Radix UI",
        "TanStack Query",
        "Jotai",
        "React Hook Form",
        "Zod",
        "next-intl",
        "Highcharts",
        "Webpack",
      ],
    },
    {
      category: "Backend",
      skills: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "MongoDB",
        "Redis",
        "Google Pub/Sub",
        "Elasticsearch",
        "Next.js API Routes",
        "Payload CMS",
        "Firebase",
        "JWT",
      ],
    },
    {
      category: "Infra, Testing & Integrations",
      skills: [
        "AWS",
        "Pulumi",
        "Fastly CDN",
        "CircleCI",
        "Vitest",
        "React Testing Library",
        "Stripe",
        "Plaid",
        "AWS Amplify",
        "MSW",
        "Docker",
        "Git",
        "GitHub",
      ],
    },
    {
      category: "AI",
      skills: [
        "LLM Integration",
        "Voice AI",
        "AI Agents",
        "MCP",
        "Anthropic API",
        "ElevenLabs",
        "Claude Code",
        "Cursor",
        "Codex",
      ],
    },
  ],
  projects: [
    {
      name: "AI agent workflow",
      company: "GNOMI",
      description:
        "A custom workflow of AI agents built around Claude Code, which Amy uses daily. It connects to Jira and Figma through MCP, so picking up a task pulls in the ticket and the matching designs automatically. It automates context gathering, scaffolding, implementation, tests, and iteration. Anything involving architecture, data models, or how a system fails is a hard stop that comes back to Amy for a decision before work continues. Agents do the repetitive work, and she keeps the judgment calls. She has used it at her last two companies, customizing it for each role, and used it to build the stealth startup's MVP in 7 days.",
      technologies: ["Claude Code", "MCP", "Jira", "Figma"],
      outcomes: [
        "A feature that used to take 5 days now takes 1, a 5x faster delivery",
      ],
    },
    {
      name: "Safari AI extension",
      company: "GNOMI",
      description:
        "Mobile Safari Web Extension for iOS. It extracts the content of the current page and sends it through a backend endpoint for LLM analysis and a summary, and it includes a chat with an ElevenLabs voice mode and file uploads. The same chat with voice mode also shipped in the web app, where Amy contributed. Amy was the sole developer of the extension, and she specced it directly with the founder. She did not build the backend API that runs the LLM processing. When iOS blocked the audio processing the voice engine needs inside the extension, she moved the voice engine into a hidden iframe served by the Next.js web app, with a verified postMessage channel to the popup. Built on Manifest V3 with a background service worker, content scripts, and a popup UI, shipped inside a native Swift wrapper app and translated into 19 languages.",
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
      outcomes: [
        "Owned post-launch fixes using direct customer feedback, and was on call for production issues",
        "Some pages blocked content extraction, so she built fallbacks that pulled whatever was accessible to give the LLM enough context for a useful summary",
      ],
    },
    {
      name: "AI finance web app",
      company: "GNOMI",
      description:
        "Multilingual AI news and finance web app in 18 locales, built with Next.js, React, and TypeScript, with Stripe payments, Plaid bank linking, ElevenLabs voice, and Highcharts data visualization. Tested with Vitest, React Testing Library, and MSW, and hosted on AWS Amplify. No user counts are documented.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "TanStack Query",
        "Jotai",
        "Tailwind CSS",
        "shadcn/ui",
        "Radix UI",
        "next-intl",
        "Stripe",
        "Plaid",
        "ElevenLabs",
        "Highcharts",
        "Vitest",
        "React Testing Library",
        "MSW",
        "AWS Amplify",
      ],
      outcomes: [],
    },
    {
      name: "MCP developer documentation platform",
      company: "GNOMI",
      description:
        "A developer documentation platform for an MCP server with real-time research and Q&A, delivered from 0 to 1 in 24 hours so an enterprise partner could start building on it, unlocking the partnership. Amy built the documentation platform, not the MCP server itself. Do not name the company or link to the docs.",
      technologies: ["MCP"],
      outcomes: ["Unlocked an enterprise partnership"],
    },
    {
      name: "Token-based design system",
      company: "GNOMI",
      description:
        "Amy architected a token-based design system as the sole developer and migrated 800 components to it across all frontend apps, replacing hardcoded styles with shared tokens. Earlier, at Axios, she shaped the shared design system and component library as a core member of the UI guild.",
      technologies: ["Design tokens", "Tailwind CSS", "React", "TypeScript"],
      outcomes: [
        "Migrated 800 components to the token-based design system",
        "Brand consistency, and faster iteration and implementation of new features",
      ],
    },
    {
      name: "Frontend API layer refactor",
      company: "GNOMI",
      description:
        "API calls were scattered across components. Amy split them into an Axios HTTP client for shared config like auth and error handling, a services layer for the actual API calls, and React hooks that components use. She applied the same pattern at the stealth startup.",
      technologies: ["React", "TypeScript", "Axios HTTP client"],
      outcomes: [
        "Code became easier to test and reuse, and new features shipped faster",
      ],
    },
    {
      name: "Subscription MVP with Stripe billing",
      company: "Stealth AI Fintech Startup",
      description:
        "A subscription web app specced directly with the founder and delivered in 7 days, with Amy as the sole engineer using her AI agent workflow. Stripe webhook events are routed through Google Pub/Sub with idempotent processing, so late, out-of-order, or duplicate events never charge someone incorrectly or double-count. It handles subscriptions, upgrades, cancellations, and failed payments. Amy decided what to build by focusing on the shortest path to a revenue-ready MVP: core data models, APIs, and Stripe billing with webhook-driven handling. She knew it was working because subscriptions moved through their lifecycle correctly in real time, with plans, upgrades, and cancellations reflected in the app without manual fixes. She delivered it ahead of launch. Never share user or revenue numbers, and never describe the product as unlaunched or the company as early or small; keep the focus on what Amy built. The employer is under NDA, so no product details are shared.",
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
      outcomes: [
        "Shipped the full-stack MVP in 7 days as the sole engineer",
        "Payments stayed accurate in real time",
        "Re-architected the frontend into reusable hooks and services, with full responsiveness and accessibility support",
        "Lesson learned: she would design the event schema to support replaying past events, to make debugging and backfills easier as the product grows",
      ],
    },
    {
      name: "WordPress to Payload CMS migration",
      company: "Refinery29",
      description:
        "Amy was part of the team, not the lead, that migrated thousands of articles from WordPress to Payload CMS over about six months, using ETL pipelines that preserved content, structure, and metadata. The goal was a more intuitive CMS for editors, plus performance upgrades. The exact article count is not documented.",
      technologies: ["Payload CMS", "WordPress", "ETL"],
      outcomes: [
        "Zero data loss",
        "CMS data models and API specs that gave editors a more intuitive publishing workflow",
      ],
    },
    {
      name: "AI text-to-speech for articles",
      company: "Refinery29",
      description:
        "Amy was the sole engineer who integrated Trinity Audio, an AI text-to-speech platform, to add audio versions of articles.",
      technologies: ["Trinity Audio"],
      outcomes: ["Expanded accessibility for readers"],
    },
    {
      name: "Performance, SEO, and search",
      company: "Axios",
      description:
        "Amy led a performance team of three that improved Core Web Vitals and raised Lighthouse performance scores from 30 to 90 on key pages. Axios barely showed up in Google search before, and her technical SEO and performance monitoring work led to consistent rankings. She also led the replacement of Google site search, which performed poorly, with Elasticsearch on local homepages, and was an active member of the UI guild and a major contributor to the shared design system and component library. Shipped through CircleCI and served through Fastly CDN.",
      technologies: [
        "Core Web Vitals",
        "Lighthouse",
        "SEO",
        "Elasticsearch",
        "Fastly CDN",
        "CircleCI",
      ],
      outcomes: [
        "Lighthouse performance scores from 30 to 90 on key pages",
        "40% improvement in Google search rankings",
        "Faster, more relevant search results and higher user interaction",
      ],
    },
    {
      name: "Frontend redesign",
      company: "Axios",
      description:
        "A frontend redesign driven by A/B testing, user research, and direct customer feedback.",
      technologies: ["A/B testing", "User research"],
      outcomes: ["25% increase in user engagement"],
    },
    {
      name: "Bedside dashboards for US hospitals",
      company: "GetWell",
      description:
        "Amy was a contributing member of the team, not the lead or sole builder. She worked on an inpatient bedside dashboard for hospitals across the US, where patients access their health records, make requests to hospital staff, order food, and watch movies. She also worked on an online patient management system for outpatient clinics and an internal tooling platform. The work involved EHR data, secure data handling, HIPAA compliance, logging for monitoring, and accessibility, and she took part in user interviews with clinical teams.",
      technologies: [
        "HIPAA compliance",
        "EHR data",
        "Accessibility",
        "User research",
      ],
      outcomes: ["The dashboards supported 50M+ patient interactions a year"],
    },
    {
      name: "Portfolio AI assistant",
      company: "Personal project",
      description:
        "The AI chat assistant on this portfolio, built on the Anthropic API with streaming responses, guardrails for off-topic questions, rate limiting, and emailed transcripts.",
      technologies: ["Next.js", "TypeScript", "Anthropic API"],
      outcomes: [],
    },
  ],
};

const joinOrNone = (items: string[]) =>
  items.length ? items.join(", ") : "None documented";

const formatExperience = (exp: WorkExperience) => `
### ${exp.position} at ${exp.company}
Duration: ${exp.duration}
Technologies: ${joinOrNone(exp.technologies)}
Highlights:
${exp.responsibilities.map((r) => `- ${r}`).join("\n")}`;

const formatProject = (proj: Project) => `
### ${proj.name} (${proj.company})
${proj.description}
Technologies: ${joinOrNone(proj.technologies)}
Outcomes: ${joinOrNone(proj.outcomes)}`;

export function getResumeSummary(): string {
  const { personalInfo, workExperience, education, technicalSkills, projects } =
    resumeKnowledge;

  return `
# Professional Background

Name: ${personalInfo.name}
Title: ${personalInfo.title}
Experience: ${personalInfo.yearsOfExperience} years
Specialties: ${personalInfo.specialties.map(({ title, description }) => `${title} (${description})`).join("; ")}

## Work Experience
${workExperience.map(formatExperience).join("\n")}

## Education
${education.map((e) => `- ${e.degree}, ${e.institution}`).join("\n")}

## Technical Skills
${technicalSkills.map((c) => `${c.category}: ${c.skills.join(", ")}`).join("\n")}

## Notable Projects
${projects.map(formatProject).join("\n")}
  `.trim();
}

export function getExperienceByCompany(
  companyName: string,
): WorkExperience | undefined {
  return resumeKnowledge.workExperience.find(
    (exp) => exp.company.toLowerCase() === companyName.toLowerCase(),
  );
}

export function getSkillsByCategory(category: string): string[] {
  const match = resumeKnowledge.technicalSkills.find(
    (cat) => cat.category.toLowerCase() === category.toLowerCase(),
  );
  return match?.skills ?? [];
}

export function getExperienceWithTechnology(
  technology: string,
): WorkExperience[] {
  const tech = technology.toLowerCase();
  return resumeKnowledge.workExperience.filter((exp) =>
    exp.technologies.some((t) => t.toLowerCase().includes(tech)),
  );
}
