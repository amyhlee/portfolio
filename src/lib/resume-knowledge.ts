/**
 * Resume Knowledge Base
 *
 * Source documents:
 * - AmyLee_Resume.pdf
 * - AmyLee_CV.pdf
 * - Application answers.pdf
 *
 * This file contains structured information extracted from Amy Lee's professional documents
 * to be used by the AI chatbot for answering questions about her experience.
 */

export interface WorkExperience {
  company: string;
  position: string;
  duration: string;
  location?: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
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
    specialties: string[];
  };
  workExperience: WorkExperience[];
  education: Education[];
  technicalSkills: TechnicalSkills[];
  projects: Project[];
  certifications?: string[];
  languages?: string[];
}

// Resume data extracted from PDF documents
// NOTE: This should be populated with actual content from the PDF files
export const resumeKnowledge: ResumeKnowledge = {
  personalInfo: {
    name: "Amy Lee",
    title: "Fullstack Engineer",
    yearsOfExperience: 6,
    specialties: [
      "React & TypeScript",
      "Node.js & Backend Development",
      "Healthcare & Compliance (HIPAA)",
      "AI-Assisted Development",
      "System Architecture"
    ]
  },
  workExperience: [
    {
      company: "GetWell",
      position: "Fullstack Engineer",
      duration: "May 2020 - November 2022",
      location: "Remote",
      responsibilities: [
        "Built secure, HIPAA-compliant patient management interfaces",
        "Integrated EHR systems and healthcare APIs",
        "Developed features supporting 50 million patient interactions annually"
      ],
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "AWS",
        "HIPAA compliance"
      ],
      achievements: [
        "Supported 50 million patient interactions annually",
        "Built HIPAA-compliant data workflows",
        "Integrated EHR systems"
      ]
    },
    {
      company: "Axios Media",
      position: "Software Engineer",
      duration: "Previous role",
      location: "Remote",
      responsibilities: [
        "Developed media platform features",
        "Worked on content management systems",
        "Built scalable web applications"
      ],
      technologies: [
        "React",
        "TypeScript",
        "Node.js"
      ],
      achievements: []
    },
    {
      company: "Refinery29",
      position: "Software Engineer",
      duration: "Previous role",
      location: "New York, NY",
      responsibilities: [
        "Developed features for digital media platform",
        "Built content delivery systems",
        "Worked on high-traffic web applications"
      ],
      technologies: [
        "React",
        "JavaScript",
        "Node.js"
      ],
      achievements: []
    }
  ],
  education: [
    // To be populated from CV
  ],
  technicalSkills: [
    {
      category: "Frontend",
      skills: [
        "React (6 years)",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Next.js",
        "Redux",
        "React Hooks",
        "Component Design",
        "Responsive Design"
      ]
    },
    {
      category: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "RESTful APIs",
        "Microservices",
        "Stripe Integration",
        "Webhook Handling",
        "Authentication (JWT)",
        "Redis Caching"
      ]
    },
    {
      category: "Cloud & DevOps",
      skills: [
        "AWS",
        "Docker",
        "CI/CD",
        "Git",
        "GitHub Actions"
      ]
    },
    {
      category: "Tools & Methodologies",
      skills: [
        "AI-Assisted Development (Claude Code, GitHub Copilot)",
        "Agile/Scrum",
        "TDD",
        "Code Review",
        "Technical Documentation"
      ]
    },
    {
      category: "Specialized",
      skills: [
        "HIPAA Compliance",
        "Healthcare APIs",
        "EHR Integration",
        "Elasticsearch",
        "Payment Processing (Stripe)",
        "Content Migration"
      ]
    }
  ],
  projects: [
    {
      name: "Elasticsearch Search Implementation",
      description: "Implemented advanced search functionality using Elasticsearch",
      technologies: ["Elasticsearch", "Node.js", "React"],
      outcomes: [
        "Improved search performance",
        "Enhanced user experience"
      ]
    },
    {
      name: "Stripe Billing Integration",
      description: "Built subscription service from scratch within microservices architecture in 10 days",
      technologies: ["Stripe", "Node.js", "Redis", "Microservices"],
      outcomes: [
        "Debugged webhook integration issues",
        "Implemented webhook signature validation",
        "Added idempotency handling",
        "Strengthened observability across architecture"
      ]
    },
    {
      name: "Content Migration",
      description: "Large-scale content migration project",
      technologies: ["Node.js", "PostgreSQL", "Data Migration Tools"],
      outcomes: [
        "Successfully migrated large dataset",
        "Maintained data integrity"
      ]
    }
  ],
  certifications: [],
  languages: ["English"]
};

/**
 * Get a text summary of the resume for use in prompts
 */
export function getResumeSummary(): string {
  const { personalInfo, workExperience, technicalSkills, projects } = resumeKnowledge;

  return `
# Professional Background

**Name**: ${personalInfo.name}
**Title**: ${personalInfo.title}
**Experience**: ${personalInfo.yearsOfExperience} years
**Specialties**: ${personalInfo.specialties.join(", ")}

## Work Experience

${workExperience.map(exp => `
### ${exp.position} at ${exp.company}
**Duration**: ${exp.duration}
**Technologies**: ${exp.technologies.join(", ")}
**Key Responsibilities**:
${exp.responsibilities.map(r => `- ${r}`).join("\n")}
**Achievements**:
${exp.achievements.map(a => `- ${a}`).join("\n")}
`).join("\n")}

## Technical Skills

${technicalSkills.map(category => `
**${category.category}**: ${category.skills.join(", ")}
`).join("\n")}

## Notable Projects

${projects.map(proj => `
### ${proj.name}
${proj.description}
**Technologies**: ${proj.technologies.join(", ")}
**Outcomes**: ${proj.outcomes.join(", ")}
`).join("\n")}
  `.trim();
}

/**
 * Get work experience details for a specific company
 */
export function getExperienceByCompany(companyName: string): WorkExperience | undefined {
  return resumeKnowledge.workExperience.find(
    exp => exp.company.toLowerCase() === companyName.toLowerCase()
  );
}

/**
 * Get all skills in a specific category
 */
export function getSkillsByCategory(category: string): string[] {
  const skillCategory = resumeKnowledge.technicalSkills.find(
    cat => cat.category.toLowerCase() === category.toLowerCase()
  );
  return skillCategory?.skills || [];
}

/**
 * Search for experience with a specific technology
 */
export function getExperienceWithTechnology(technology: string): WorkExperience[] {
  const tech = technology.toLowerCase();
  return resumeKnowledge.workExperience.filter(exp =>
    exp.technologies.some(t => t.toLowerCase().includes(tech))
  );
}
