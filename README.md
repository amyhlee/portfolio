# Amy Lee — Portfolio

Personal site for Amy Lee, a senior full-stack and frontend engineer in New York. It presents selected work and includes an AI assistant that answers questions about her experience, grounded only in her documented background.

Live: [amylee.vercel.app](https://amylee.vercel.app)

## Stack

- Next.js 16 (App Router), React 19 with the React Compiler, TypeScript
- Tailwind CSS 4, shadcn/ui (Radix)
- Anthropic SDK for the chat assistant (Anthropic or OpenRouter keys)
- Resend for emailed chat transcripts
- Vitest and Testing Library, Biome for linting and formatting
- Bun for package management, deployed on Vercel

## Architecture

### Single source of truth

`src/lib/resume-knowledge.ts` holds roles, projects, skills, and education. Everything else reads from it:

- `src/lib/portfolio-data.ts` derives site content (skills) and holds site-specific copy.
- `src/lib/prompts.ts` builds the chat system prompt from the same data, with no hardcoded facts.

The site and the assistant cannot drift apart, because they render the same records.

### Chat flow

`POST /api/chat` (`src/app/api/chat/route.ts`):

1. Rate limit by client identifier (`src/lib/rate-limiter.ts`), returning `429` when exceeded.
2. Validate the request body.
3. Pre-filter the question for off-topic or unsafe input (`preFilterQuestion` in `src/lib/guardrails.ts`).
4. Call the model with the generated system prompt.
5. Post-filter the response before returning it (`postFilterResponse`).

`POST /api/email-transcript` sends the conversation to a visitor's email through Resend.

### Guardrails

The system prompt limits answers to documented professional experience, refuses personal and general questions, forbids inventing metrics, dates, or technologies, and enforces an NDA rule for confidential roles. The pre- and post-filters add a second layer outside the model.

### Rate limiting

An in-memory, fixed-window limiter keyed by client. Defaults are 10 requests per 60 seconds, configurable through environment variables. It resets on cold starts, so pair it with a spend cap on the API key.

## Running locally

Requires Node 20+ and [Bun](https://bun.sh).

```bash
bun install
```

```bash
cp .env.local.example .env.local
```

Set `OPENROUTER_API_KEY` (an Anthropic key also works) and `RESEND_API_KEY` in `.env.local`, then start the dev server:

```bash
bun run dev
```

Open http://localhost:3000.

## Scripts

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the dev server |
| `bun run build` | Production build |
| `bun run start` | Serve the production build |
| `bun run lint` | Biome lint and format check |
| `bun run format` | Apply Biome formatting |
| `bun run test` | Run Vitest in watch mode |
| `bun run test:coverage` | Run tests with coverage |

## Testing

```bash
bun run test --run
```

```bash
bunx tsc --noEmit
```

Component tests live next to their components in `__tests__` folders and assert rendered content and behavior rather than styling classes.
