# Portfolio redesign plan

Work on a branch named `redesign` and use the Vercel preview URL for review. Merge to `main` when approved so https://amylee.vercel.app updates with no link change.

Read `CLAUDE.md` first. Its content rules and preferences apply to every task.

## Phase 0: repo hygiene (small, do first)

Status: items 1 to 3 done. Item 4 must be done manually in GitHub settings, because the agent cannot write repo settings. Confirm the Vercel install command uses bun.

1. Resolve the lockfiles. `package-lock.json` is out of sync with `package.json` (`npm ci` fails: missing @anthropic-ai/sdk, lucide-react, resend, pdf-parse). `package.json` has `trustedDependencies`, which is a bun feature, so keep `bun.lock` and delete `package-lock.json`. Confirm Vercel's install command matches.
   - Done when: one lockfile, a clean install works, and the Vercel preview builds.
2. Replace the template README with a real one: pitch, screenshot, live link, stack, architecture notes (chat flow, guardrails, rate limiting, shared data source), how to run, how to test.
   - Done when: README has no create-next-app text.
3. Fix the existing test suite. Before the cleanup pass, 68 of 325 tests failed across all 9 test files (for example, tests assert Tailwind classes such as `.bg-blue-100.text-blue-800` that the components no longer use). `tsc --noEmit` also reports errors in `page.integration.test.tsx` and `Footer.test.tsx` (missing `afterEach` import, nullable values). The cleanup did not change these results.
   - Done when: `npm test` and `npx tsc --noEmit` pass on the branch before redesign work begins, so new failures are attributable.
4. Repo settings: description, website URL set to the canonical domain, topics, pin the repo. Close or resolve the open issue.

## Phase 1: hero with dot field

Status: done. The resume PDF in `public/` has the phone number removed.

1. Build a client component for the dot field: canvas behind the hero, particle count scaled to viewport area and device pixel ratio capped at 2, pointer repulsion and swirl with distance falloff, spring back to home position with damping, requestAnimationFrame loop, pause on hidden tab and when the hero is off-screen, static render when `prefers-reduced-motion` is set.
   - Done when: smooth 60fps on a mid-range laptop, no layout shift, no console errors, reduced-motion shows static dots.
2. Replace the spotlight effect in `Hero.tsx` and drop the mouse listener.
3. New hero copy: name, one specific line aligned with the resume ("Senior full-stack and frontend engineer"), a "View work" button, a "Download resume" button (add the PDF to `public/`), email link.
   - Update `Hero.test.tsx`, which asserts the "Engineer" heading and the spotlight behavior.

## Phase 2: chat panel in the hero

Status: done. The optional scripted exchange was skipped. Confirm the spend cap on the API key.

1. Solid black rounded panel below the hero text, no dots, containing the existing `ChatBot` with streaming, loading and error states.
2. Empty state with suggested-question chips from `src/lib/suggested-questions.ts`. Optional: a short scripted exchange that plays once and stops when the user focuses the input.
3. Hide `FloatingChatWidget` on the home route.
4. Mobile: full-width panel with shorter height, input stays visible above the keyboard.
   - Done when: a visitor can ask a question without scrolling on desktop, and abuse is bounded by the existing rate limiter. Confirm a spend cap exists on the API key.

## Phase 3: scroll transition and layout

Status: done. Tabs replaced by anchored sections, rounded dark-to-white transition with dark dots, dark Skills and Contact, tokens instead of inline colors. `page.tsx` is now a server component.

1. Remove the tabs. Single page with anchored sections: Work, Experience, Skills, Contact. Update navigation to anchors.
2. Black to white transition below the chat panel: rounded bottom edge on the dark section, white section below, dots switch to a dark color. Use an IntersectionObserver or scroll progress, not scroll event spam.
3. Return to a dark section for skills and contact.
4. Use design tokens in Tailwind for colors. Remove inline `style={{ color: "#d4c5e0" }}` from components.
   - Done when: no flash on transition, works with keyboard and screen readers, passes contrast checks in both themes.

## Phase 4: selected work cards and case studies

Status: done except the RAG card (item 5) and real screenshots. Cards use icon-on-dot-grid SVG visuals. Case studies show Overview, Approach, Stack, Outcome and Links from `projectsData`. A Problem section was not added because no problem statements are documented.

1. Card grid in the white section: visual, title, one-line description, link. Data comes from `projectsData`.
2. Employers row above the cards, text or logos for GNOMI, Refinery29, Axios, GetWell. The stealth startup appears as "Stealth AI fintech startup".
3. Case-study pages at `/work/[slug]` using `generateStaticParams`. Each has problem, role, approach, stack, outcome. Use only documented facts and ask Amy for any missing detail instead of inventing it.
4. Visuals: simple SVG illustrations or short screen recordings. No stock imagery. Ask Amy for screenshots.
5. Add the docs assistant (RAG) project as the featured card once it exists, with live demo and repo links.

## Phase 5: server components and performance

Status: done. Lighthouse accessibility, best practices, and SEO 100 and performance 96 to 100 on home and a case study, desktop and mobile. No `next/image` needed yet because the site has no raster images.

1. Remove `"use client"` from `page.tsx`. Static sections render on the server. Only the dot canvas, chat, and theme-transition logic stay client-side.
2. Fonts and images optimized with `next/font` and `next/image`.
3. Metadata: per-page titles and descriptions, canonical URL, Open Graph and Twitter images, `sitemap` and `robots`.
4. Lighthouse 95 or above for performance, accessibility, best practices, and SEO on desktop and mobile.

## Phase 6: content polish

Status: items 1 and 3 (prompt side) done. Item 2 waits on Amy. The live chat run needs an API key.

1. Rewrite the "About me" text in `AboutTab.tsx` (or its replacement) in specific language. Remove generic phrases like "cutting edge" and "the future of software engineering". Update `AboutTab.test.tsx`, which asserts the old text.
2. Review every card and case study with Amy for accuracy.
3. Verify the chat against the page: ask it about every role and project and check each answer against the resume.

## Testing

- Unit and component tests with Vitest for each new component.
- Chat prompt test: assert the system prompt contains every company, no Python, and the NDA rule.
- A Playwright smoke test for the home page: hero renders, chat input accepts a question, work cards link to case studies.
- `npm run lint` and `npm test` pass before each PR.

## Out of scope

Blog, CMS, auth, analytics beyond basic page views, and any animation that cannot be disabled for reduced motion.
