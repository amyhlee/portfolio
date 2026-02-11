/**
 * Portfolio Content Data
 * Central repository for all portfolio content
 */

import type {
  About,
  Contact,
  PortfolioData,
  Project,
  Skills,
} from "@/types/portfolio";

// Calculate years of experience dynamically
const CAREER_START_YEAR = 2020;
const currentYear = new Date().getFullYear();
const yearsOfExperience = currentYear - CAREER_START_YEAR;

// About Section Data
export const aboutData: About = {
  mission:
    "I build AI-powered products that enhance how people work and collaborate. With expertise in TypeScript development and AI integration, I transform complex challenges into elegant, scalable solutions. I leverage agentic coding workflows across the SDLC - using parallel AI agents to architect, implement, test, and ship simultaneously - multiplying my throughput and operating at the scale of a full team",
  stats: [
    { value: `${yearsOfExperience}+`, label: "Years Experience" },
    { value: "50M+", label: "Users Reached" },
    { value: "40%", label: "SEO Improvement" },
  ],
  specialties: [
    {
      title: "AI Integration",
      description:
        "Implementing cutting-edge AI features including GPT integration, semantic search, and intelligent automation",
    },
    {
      title: "Full-Stack Development",
      description:
        "Building scalable applications with React, Next.js, Node.js, and modern cloud infrastructure",
    },
    {
      title: "Product Leadership",
      description:
        "Leading technical initiatives from concept to delivery, focusing on user experience and business impact",
    },
    {
      title: "Agentic Code Generation",
      description:
        "Leveraging parallel AI agents across the SDLC to architect, implement, and ship production-grade code at scale",
    },
  ],
};

// Projects Section Data
export const projectsData: Project[] = [
  {
    id: "write-on",
    title: "Write-On",
    description:
      "A collaborative rich-text editor with AI-powered writing assistance and real-time collaboration features.",
    longDescription:
      "Write-On is a modern collaborative editor that combines real-time editing capabilities with AI-powered writing assistance. Built with React and Node.js, it provides a seamless writing experience for teams.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "WebSocket",
      "OpenAI API",
      "PostgreSQL",
      "Redis",
    ],
    highlights: [
      "Real-time collaborative editing with conflict resolution",
      "AI-powered writing suggestions and content generation",
      "Rich text formatting with markdown support",
      "Version history and document recovery",
      "User presence and live cursors",
    ],
    role: "Lead Developer",
    impact:
      "Enabled seamless collaboration for distributed teams with AI-enhanced productivity features",
  },
  {
    id: "document-management",
    title: "Document Management System",
    description:
      "Enterprise document management platform with advanced search, version control, and workflow automation.",
    longDescription:
      "A comprehensive document management system designed for enterprise use, featuring intelligent search, automated workflows, and robust security controls.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "Elasticsearch",
      "AWS S3",
      "Docker",
      "PostgreSQL",
    ],
    highlights: [
      "Semantic search with Elasticsearch for intelligent document discovery",
      "Automated workflow engine for approval processes",
      "Version control with diff visualization",
      "Role-based access control and audit logging",
      "OCR and automated metadata extraction",
    ],
    role: "Full-Stack Developer",
    impact:
      "Reduced document retrieval time by 60% and improved compliance tracking across the organization",
  },
];

// Skills Section Data
export const skillsData: Skills = {
  categories: [
    {
      category: "Frontend",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Vue.js",
        "HTML/CSS",
        "Responsive Design",
        "State Management (Redux, Zustand)",
      ],
    },
    {
      category: "Backend",
      skills: [
        "Node.js",
        "Python",
        "FastAPI",
        "Express.js",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "RESTful APIs",
        "GraphQL",
      ],
    },
    {
      category: "Cloud & DevOps",
      skills: [
        "AWS (S3, Lambda, EC2)",
        "Docker",
        "Kubernetes",
        "CI/CD",
        "GitHub Actions",
        "Vercel",
        "Terraform",
        "Monitoring & Logging",
      ],
    },
    {
      category: "AI & Tools",
      skills: [
        "Claude Code",
        "OpenAI API",
        "LangChain",
        "Semantic Search",
        "Elasticsearch",
        "Git",
        "WebSocket",
        "Testing (Jest, Pytest)",
        "Agile/Scrum",
      ],
    },
  ],
};

// Contact Section Data
export const contactData: Contact = {
  email: "lee.asl@gmail.com",
  location: "New York, NY",
  github: "https://github.com/amyhlee",
  linkedin: "https://www.linkedin.com/in/leeeamy/",
  socialLinks: [
    {
      platform: "GitHub",
      url: "https://github.com/amyhlee",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/leeeamy/",
    },
    {
      platform: "Email",
      url: "mailto:lee.asl@gmail.com",
    },
  ],
};

// Complete Portfolio Data Export
export const portfolioData: PortfolioData = {
  about: aboutData,
  projects: projectsData,
  skills: skillsData,
  contact: contactData,
};

// Named exports for individual sections
export { aboutData as about };
export { projectsData as projects };
export { skillsData as skills };
export { contactData as contact };

// Default export
export default portfolioData;
