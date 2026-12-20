# CLAUDE.md

## What this repo is

Amy Lee's personal portfolio site, live at https://amylee.vercel.app. Amy is a senior full-stack and frontend engineer (New York) interviewing now. The site is read by recruiters and hiring managers, so it must look professional, load fast, and contain only claims Amy can defend in an interview.

Stack: Next.js 16 (App Router), React 19 with the React Compiler, TypeScript, Tailwind 4, shadcn/ui (Radix), Biome, Vitest with Testing Library. Chat API uses the Anthropic SDK (OpenRouter keys also accepted) and Resend for emailed transcripts.

## Owner preferences

- Write code as a staff software engineer would.
- Before changing anything, read the surrounding code and follow existing patterns. Use best practices.
- Avoid nested if statements. Use early returns and guard clauses.
- Keep solutions simple and straightforward. No speculative abstractions.
- No comments in code you write. Names and structure carry the meaning.
- TypeScript throughout, because that is the project stack.
- Keep chat explanations brief. Do not paste code into chat unless asked.
- Commits are authored as `amyhlee <lee.asl@gmail.com>` only. No co-author, session, or AI attribution lines in commit messages or PR descriptions.

## Content rules (non-negotiable)

- Every factual claim on the site and in the chat knowledge must come from Amy's resume or from facts she has confirmed. Never invent metrics, technologies, employers, team sizes, or dates.
- The stealth AI fintech startup (Oct 2025 to Jan 2026) is under NDA. Describe it only as already written in `src/lib/resume-knowledge.ts`. Never name it or add product details.
- Python, Vue, Kubernetes, Terraform, GraphQL, LangChain and FastAPI are not in Amy's background. Do not add them.
- Docker is light usage (maintaining Docker config files). Do not present it as a headline skill.
- JWT is a skill, and Amy confirmed it for the GNOMI Safari extension (JWT-based auth). Never attach it to any other company or project.
- If asked to name the stealth startup, the chat says Amy signed an NDA and cannot disclose it. This is a fixed answer in `guardrails.ts` and a rule in the prompt.
- Productivity claim is 5x (5 days to 1). Never 10x.
- Amy integrates LLMs into products. Never say she builds or trains LLMs.
- Safari extension: Amy was the sole developer of the extension. She did not build the backend LLM API. She contributed to the web app's voice chat but was not its sole developer.
- GetWell: contributing team member. Refinery29 migration: part of the team, not the lead. Sole engineer only on the Trinity Audio integration.
- Amy did GEO at GNOMI. Present it as part of her performance and SEO work.
- Project cards and case studies describe what Amy did without naming employers. Employer names appear only in the Experience section and the employer ticker.
- Amy has done performance, SEO, and accessibility work in every role.
- The AI agent workflow has been used at her last two companies, customized for each role.
- Amy delivered the subscription MVP ahead of launch. No user or revenue numbers anywhere, and never frame it negatively (do not say it never launched or the company was pre-seed). Keep the focus on what she built.
- Dates use a three-letter month and year (Mar 2026 – Present).
- The only personal fact the chat shares is Amy's favorite food: croissants (`personalInfo.favoriteFood`). Other personal questions stay declined.
- The site and the chat must never disagree. Both read from `src/lib/resume-knowledge.ts` where possible.

## Source of truth

`src/lib/resume-knowledge.ts` holds roles, skills, and projects. `src/lib/portfolio-data.ts` derives the site content from it (skills) and holds site-specific copy (about, projects, contact). `src/lib/prompts.ts` builds the chat system prompt from the same data, with no hardcoded facts. Change data in these files, not in components or prompts.

## Current state

Done in the cleanup pass:
- Knowledge base rewritten from the resume: five roles (GNOMI, stealth startup, Refinery29, Axios, GetWell), education, true skills, real projects.
- Placeholder projects (Write-On, Document Management System) removed. Site projects now reflect real work.
- Skills list matches the resume plus confirmed items (Redis, Elasticsearch, Stripe, JWT, Docker, Payload CMS).
- System prompt derives companies, projects, years, and examples from data, and includes an NDA rule.
- Suggested chat questions updated to real work.
- Empty `resume-knowledge.json` deleted.
- Page metadata title and description aligned with the resume.

Done in Phase 0:
- Single lockfile: `bun.lock`. `package-lock.json` deleted.
- Test suite, `tsc --noEmit`, and `biome check` all pass. Brittle Tailwind-class assertions and the obsolete spotlight and responsive hero tests were removed. Tests assert content and behavior.
- README rewritten.

Done in Phases 1 and 2:
- `DotField` canvas hero: pointer repel and swirl with spring back, capped count, lower mobile density, DPR capped at 2, pauses off-screen and on hidden tab, static under reduced motion.
- New hero copy from `heroData` in `portfolio-data.ts`, with View work, Download resume, and email links.
- `HeroChat`: black rounded panel with the existing `ChatBot` and suggested-question chips. Chat components use theme tokens, and the panel applies the `dark` token set.
- `FloatingChatWidget` hidden on `/`. The Chat tab is removed.
- Color tokens `ink`, `panel`, `dot` added in `globals.css`.

Done in Phase 3:
- Tabs removed. Single page with anchored sections: About and Work (white), then Skills, Experience, and Contact (dark). Components live in `src/components/sections/` and share a `Section` wrapper.
- Sections have straight edges. Only the hero has dots. They fade out at the hero's bottom edge, halfway between the chat panel and About, and turn dark (`dot-dark`) when the page switches to the light theme. No dots in the sections below.
- Sections mark themselves with `data-theme`. `ThemeObserver` watches which one crosses the viewport midline and sets `data-theme` and the `dark` class on `<html>`, so background and text tokens fade together (700ms, instant under reduced motion). Server render defaults to dark so the page is readable without JS.
- Experience comes from `experienceData`, which is `resumeKnowledge.workExperience`.
- `page.tsx` is a server component. The hero label above the headline reads "Based in NYC" (`heroData.label`).

Done in Phase 4:
- Work section: employers row from `employers`, then a card grid linking to `/work/[slug]`. Each project has a one-line `summary`.
- Case-study pages are statically generated from `projectsData` with per-page metadata. Unknown slugs 404.
- Navigation uses `/#section` links so it works from case-study pages.

Done in Phase 5:
- Site metadata from `siteData`: `metadataBase`, canonical URLs, Open Graph and Twitter tags. Case studies have their own.
- Generated share images (`opengraph-image.tsx`) for the site and each case study via `src/lib/og-image.tsx`.
- `sitemap.ts` and `robots.ts`. Unused create-next-app SVGs removed.
- Lighthouse: accessibility, best practices, and SEO 100; performance 96 to 100 on desktop and mobile.

Done in Phase 6:
- "About Me" rewritten from resume facts and stored as `aboutData.bio`.
- Chat title matches the site headline. Removed an example that claimed 6 years of React, which the resume does not document.
- `src/lib/__tests__/prompts.test.ts` checks the prompt has every employer, role, date, and project, the NDA rule, no out-of-background technologies, JWT tied only to GNOMI, and Docker kept off roles.
- The missing-key chat error no longer exposes environment variable names to visitors.

Not done: repo settings and issue #1 (manual), problem statements and screenshots for case studies, and a live run of the chat against every role and project (needs an API key).

## Design direction for the redesign

Inspired by the structure and polish of rho.co. Build an original implementation, and do not copy their code, text, images, or branding.

- Dark hero with a field of small white dots that react to the pointer (repel and swirl, spring back). Canvas, requestAnimationFrame, pauses when off-screen or tab hidden, capped particle count, lower density on mobile, static field when `prefers-reduced-motion` is set.
- Below the hero text, a solid black rounded panel with no dots containing the AI chat. Suggested-question chips in the empty state.
- Scrolling down, the page transitions from black to white. The dots carry over and switch to dark.
- White section: employers row, then "Selected work" as a card grid. Each card has a short visual, a title, a one-line description, and links to a case-study page.
- Later the page returns to black for skills and contact.
- Monochrome palette: black, white, and greys, plus one mint accent (`--mint`, matching rho's green) for the square beside the hero label and the primary buttons (View work, nav Contact, chat Send), with ink text. No lavender or other accent colors. Use design tokens, not inline hex.
- Typography: Geist for headings and body, Geist Mono for small uppercase labels. Rho's fonts are commercial, so do not use them.
- Text is white on dark sections and black on light sections. The primary button is white on dark sections.
- Single scrolling page with anchored sections replaces the tabs.

## Engineering guardrails

- `page.tsx` currently has `"use client"` at the top. Convert to server components. Only the dot canvas, chat, and any scroll-driven theme logic should be client components.
- Respect `prefers-reduced-motion`. Keep Lighthouse performance and accessibility at 95 or above on desktop and mobile.
- Hide `FloatingChatWidget` on the home page once the chat panel is in the hero. Keep it elsewhere.
- Keep the chat rate limiter and guardrails. Do not weaken them.
- Never commit secrets. `.env.local.example` is the reference for required variables.
- Run `bun run lint`, `bun run test --run`, and `bunx tsc --noEmit` before finishing any task. All pass as of Phase 0, so any new failure is attributable. Tests that assert old copy (Hero, AboutTab) must be updated with the change that alters that copy.
- Test content and behavior, not Tailwind class names.

## Commands

Install: `bun install`. Dev: `bun run dev`. Lint: `bun run lint`. Tests: `bun run test --run`. Types: `bunx tsc --noEmit`. Build: `bun run build`.

## Open questions for Amy

- Confirm the technology tags on each project card. They are conservative and based only on the resume.
- Screenshots or short recordings for any project cards.
- Whether the docs assistant RAG project (see PLAN.md) will be added as a featured project.
