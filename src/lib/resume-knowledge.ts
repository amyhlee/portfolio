export interface WorkExperience {
  company: string;
  position: string;
  duration: string;
  location?: string;
  confidential?: boolean;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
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
        title: "Frontend architecture and design systems",
        description:
          "Setting frontend strategy and architecture, and building token-based UI libraries that scale across applications.",
      },
      {
        title: "Full-stack product delivery",
        description:
          "Taking products from 0 to 1, owning data models, APIs, billing, and interfaces end to end.",
      },
      {
        title: "Web performance, SEO, and GEO",
        description:
          "Leading performance work with Core Web Vitals and Lighthouse, and making content discoverable in search and AI answer engines.",
      },
      {
        title: "AI product features",
        description:
          "Building LLM-powered experiences with summaries, voice, and chat, and using AI agents to prototype and iterate faster.",
      },
    ],
    favoriteFood: "croissants",
  },
  workExperience: [
    {
      company: "GNOMI",
      position: "Senior Software Engineer",
      duration: "March 2026 - present",
      responsibilities: [
        "Lead frontend strategy and architecture for the web platform",
        "Evolve the core product and deliver scalable 0 to 1 initiatives end to end",
        "Created a UI library and implemented the migration of 800 components to a token-based design system across the frontend applications",
        "Use AI agents for prototyping and iteration while working closely with the founders on product direction",
        "Built a multilingual (18 locales) AI news and finance web app with Next.js 16, React 19, and TypeScript, including Stripe payments, Plaid bank linking, ElevenLabs voice, and Highcharts data visualization",
        "Tested the web app with Vitest, React Testing Library, and MSW, and deployed it on AWS Amplify",
        "Sole developer of a Safari Web Extension for iOS that extracts page content and sends it to a backend for LLM analysis and page summaries, with an ElevenLabs speech mode and a chat with file uploads",
        "Owned the extension end to end, including releases, bug triage, monitoring, and on-call for production issues",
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
      ],
      achievements: [],
    },
    {
      company: "Stealth AI fintech startup",
      position: "Senior Software Engineer",
      duration: "October 2025 - January 2026",
      confidential: true,
      responsibilities: [
        "Built and shipped a subscription-based web application end to end",
        "Decided what to build by focusing on the shortest path to a revenue-ready MVP",
        "Architected core data models with Prisma on PostgreSQL, APIs, and Stripe billing workflows",
        "Built webhook-driven handling for subscription and payment events",
        "Deployed with Pulumi",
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
      achievements: [
        "Delivered a production-ready full-stack MVP under aggressive timelines",
        "Subscriptions moved through their lifecycle correctly in real time, with plans, upgrades, and cancellations reflected in the app without manual fixes",
        "Built the Stripe subscription service in 7 days within a microservices architecture",
      ],
    },
    {
      company: "Refinery29",
      position: "Software Engineer",
      duration: "October 2024 - September 2025",
      location: "New York, NY",
      responsibilities: [
        "Built full-stack content migration infrastructure",
        "Orchestrated ETL processes to migrate content from WordPress to Payload CMS",
        "Designed scalable data models and API specifications for Payload CMS",
        "Collaborated cross-functionally to establish maintainable backend services",
      ],
      technologies: ["Payload CMS", "WordPress", "ETL"],
      achievements: ["Migrated content to Payload CMS with zero data loss"],
    },
    {
      company: "Axios Media",
      position: "Software Engineer",
      duration: "November 2022 - August 2024",
      location: "New York, NY",
      responsibilities: [
        "Led frontend redesign initiatives informed by user research, feedback, and A/B testing",
        "Led a project to improve search on Axios local homepages using Elasticsearch",
        "Built scalable SEO optimization systems and performance monitoring tools",
        "Led a performance team of three, using Core Web Vitals and Lighthouse to measure and improve site performance",
      ],
      technologies: [
        "Elasticsearch",
        "A/B testing",
        "SEO",
        "Core Web Vitals",
        "Lighthouse",
      ],
      achievements: [
        "Improved user engagement by 25%",
        "Improved Google search rankings by 40%",
      ],
    },
    {
      company: "GetWell",
      position: "Frontend Engineer",
      duration: "May 2020 - November 2022",
      responsibilities: [
        "Built secure, HIPAA-compliant patient management interfaces",
        "Partnered with clinical teams to design user-centered interfaces",
        "Conducted user interviews to improve patient care delivery",
      ],
      technologies: ["HIPAA compliance"],
      achievements: ["Supported 50 million patient interactions annually"],
    },
  ],
  education: [
    {
      institution: "San Francisco State University",
      degree: "Bachelor of Science",
      location: "San Francisco, CA",
    },
  ],
  technicalSkills: [
    {
      category: "Frontend",
      skills: [
        "React",
        "TypeScript",
        "JavaScript",
        "Next.js",
        "Tailwind CSS",
        "shadcn/ui",
        "Radix UI",
        "TanStack Query",
        "Jotai",
        "React Hook Form",
        "Zod",
        "next-intl",
        "Highcharts",
        "Webpack",
        "Vitest",
        "React Testing Library",
        "MSW",
      ],
    },
    {
      category: "Backend",
      skills: [
        "Node.js",
        "Express",
        "Next.js API Routes",
        "PostgreSQL",
        "Prisma",
        "MongoDB",
        "Redis",
        "Elasticsearch",
        "Google Pub/Sub",
        "Stripe",
        "Plaid",
        "Firebase",
        "JWT",
        "Payload CMS",
      ],
    },
    {
      category: "Infrastructure",
      skills: [
        "AWS",
        "AWS Amplify",
        "Pulumi",
        "Docker",
        "Fastly CDN",
        "CircleCI",
        "Git",
        "GitHub",
      ],
    },
    {
      category: "AI tools",
      skills: ["Claude Code", "Cursor", "Codex"],
    },
  ],
  projects: [
    {
      name: "Token-based UI library",
      company: "GNOMI",
      description:
        "A UI library built on design tokens, with a migration of 800 components to the token-based design system across the frontend applications, replacing hardcoded styles with shared tokens.",
      technologies: ["Design tokens", "Tailwind CSS", "React", "TypeScript"],
      outcomes: ["Migrated 800 components to the token-based design system"],
    },
    {
      name: "Safari AI extension",
      company: "GNOMI",
      description:
        "Safari Web Extension for iOS, built alone. It extracts page content and sends it to a backend that analyzes and summarizes it with an LLM, with a speech mode on ElevenLabs and a chat where users upload files or talk to the model. Built on Manifest V3 with a background service worker, content scripts, and a popup UI, shipped inside a native Swift wrapper app and translated into 19 languages.",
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
        "Monitored the full path from client to backend to third-party APIs and shipped fixes quickly",
        "Designed for failure up front, with clear error handling and monitoring on every external dependency",
      ],
    },
    {
      name: "Subscription billing platform",
      company: "Stealth AI fintech startup",
      description:
        "Subscription-based web application with Stripe billing, built end to end inside a microservices architecture and scoped to the shortest path to a revenue-ready MVP. The employer is under NDA, so no product details are shared.",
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
        "Delivered the Stripe subscription service in 7 days",
        "Built webhook-driven handling for subscription and payment events",
        "Plans, upgrades, and cancellations reflected in the app in real time without manual fixes",
        "Launched on an aggressive timeline",
      ],
    },
    {
      name: "WordPress to Payload CMS migration",
      company: "Refinery29",
      description:
        "Content migration infrastructure that moved the publication from WordPress to Payload CMS through ETL processes.",
      technologies: ["Payload CMS", "WordPress", "ETL"],
      outcomes: [
        "Zero data loss",
        "Scalable data models and API specifications",
      ],
    },
    {
      name: "Local homepage search",
      company: "Axios Media",
      description:
        "Led a project to improve search on Axios local homepages using Elasticsearch.",
      technologies: ["Elasticsearch"],
      outcomes: [],
    },
    {
      name: "SEO and performance systems",
      company: "Axios Media",
      description:
        "Scalable SEO optimization systems and performance monitoring tools.",
      technologies: ["SEO", "Performance monitoring"],
      outcomes: ["40% improvement in Google search rankings"],
    },
    {
      name: "Frontend redesign",
      company: "Axios Media",
      description:
        "Led frontend redesign initiatives driven by user research, feedback, and A/B testing.",
      technologies: ["A/B testing", "User research"],
      outcomes: ["25% improvement in user engagement"],
    },
    {
      name: "Patient management interfaces",
      company: "GetWell",
      description:
        "Secure, HIPAA-compliant patient management interfaces designed with clinical teams.",
      technologies: ["HIPAA compliance", "User research"],
      outcomes: ["Supported 50 million patient interactions annually"],
    },
  ],
};

const joinOrNone = (items: string[]) =>
  items.length ? items.join(", ") : "None documented";

const formatExperience = (exp: WorkExperience) => `
### ${exp.position} at ${exp.company}
Duration: ${exp.duration}
Technologies: ${joinOrNone(exp.technologies)}
Responsibilities:
${exp.responsibilities.map((r) => `- ${r}`).join("\n")}
Achievements:
${exp.achievements.length ? exp.achievements.map((a) => `- ${a}`).join("\n") : "- None documented"}`;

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
