import { describe, expect, it } from "vitest";
import { employers, heroData, projectsData } from "../portfolio-data";
import { generateSystemPrompt } from "../prompts";
import { getResumeSummary, resumeKnowledge } from "../resume-knowledge";

const prompt = generateSystemPrompt();
const knowledge = getResumeSummary();

const notInBackground = [
  "Python",
  "Vue",
  "Kubernetes",
  "Terraform",
  "GraphQL",
  "LangChain",
  "FastAPI",
  "Pandas",
];

describe("chat system prompt", () => {
  it("names every employer shown on the site", () => {
    for (const employer of employers) {
      expect(prompt).toContain(employer);
    }
  });

  it("includes every role with its title and dates", () => {
    for (const role of resumeKnowledge.workExperience) {
      expect(prompt).toContain(`${role.position} at ${role.company}`);
      expect(prompt).toContain(role.duration);
    }
  });

  it("includes every documented project", () => {
    for (const project of resumeKnowledge.projects) {
      expect(prompt).toContain(project.name);
    }
  });

  it("describes Amy with the same title as the site headline", () => {
    const normalize = (text: string) =>
      text
        .toLowerCase()
        .replace(/[^a-z]+/g, " ")
        .replace(" and ", " ")
        .trim();
    expect(normalize(resumeKnowledge.personalInfo.title)).toBe(
      normalize(heroData.headline),
    );
  });

  it("includes the NDA rule for the confidential employer", () => {
    expect(prompt).toContain("# CONFIDENTIALITY");
    expect(prompt).toContain(
      "Work at Stealth AI Fintech Startup is covered by an NDA",
    );
    expect(prompt).toContain("you signed an NDA and cannot disclose it");
  });

  it("shares the favorite food as the only personal fact", () => {
    expect(prompt).toContain("my favorite food is croissants");
  });

  it("keeps technologies outside Amy's background out of the knowledge", () => {
    for (const technology of notInBackground) {
      expect(knowledge).not.toMatch(new RegExp(`\\b${technology}\\b`));
    }
  });
});

describe("resume corrections", () => {
  const siteText = JSON.stringify(projectsData);

  it("uses the 5x productivity claim, never 10x", () => {
    expect(knowledge).toContain("5x");
    expect(`${knowledge}${siteText}`).not.toMatch(/\b10x\b/i);
  });

  it("never describes building or training LLMs", () => {
    expect(`${knowledge}${siteText}`).not.toMatch(
      /\b(building|train(ing)?) (an )?LLMs?\b(?!-)/i,
    );
  });

  it("keeps GEO off every role and project", () => {
    const entries = [
      ...resumeKnowledge.workExperience.flatMap(
        (role) => role.responsibilities,
      ),
      ...resumeKnowledge.projects.map((project) => project.description),
      siteText,
    ];
    for (const entry of entries) {
      expect(entry).not.toMatch(/\bGEO\b/);
    }
  });
});

describe("resume knowledge", () => {
  const roleAndProjectTechnologies = [
    ...resumeKnowledge.workExperience.flatMap((role) => role.technologies),
    ...resumeKnowledge.projects.flatMap((project) => project.technologies),
  ];

  it("attaches JWT only to GNOMI work", () => {
    const entries = [
      ...resumeKnowledge.workExperience,
      ...resumeKnowledge.projects,
    ];
    const companiesWithJwt = new Set(
      entries
        .filter((entry) => entry.technologies.includes("JWT"))
        .map((entry) => entry.company),
    );
    expect([...companiesWithJwt]).toEqual(["GNOMI"]);
  });

  it("does not present Docker as part of any role or project", () => {
    expect(roleAndProjectTechnologies).not.toContain("Docker");
  });

  it("keeps site projects to employers from the resume", () => {
    const companies = employers.map((company) => company.toLowerCase());
    const projectEmployers = projectsData
      .map((project) => project.role?.split(", ")[1]?.toLowerCase())
      .filter((employer) => employer !== undefined);

    expect(projectEmployers.length).toBeGreaterThan(0);
    for (const employer of projectEmployers) {
      expect(companies.some((company) => company.includes(employer))).toBe(
        true,
      );
    }
  });
});
