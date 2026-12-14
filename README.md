# Shiplume

> From message to doorstep. Turn messy chat orders from any app or marketplace into a clear, handcrafted trail.

A 4-member team project, built for fun and experience. The full concept and roadmap are in [`docs/PLAN.md`](docs/PLAN.md).

## Tech stack

| Tool | What it is |
|---|---|
| **Next.js 16** | A **framework built on top of React**. React builds UI components; Next.js adds pages, routing, API routes, and optimized builds. |
| **TypeScript** | JavaScript with types (`.ts` / `.tsx`). |
| **Tailwind CSS v4** | Utility classes for styling. Theme tokens live in `src/app/globals.css`. |
| **Motion** (`motion/react`) | Animations (Pop-Up Paper Diorama & transitions). |
| **lucide-react** | Icons. |
| **Supabase + Gemini** | Not wired yet — folders are ready for when the team assigns them. |

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/
  app/                     # Next.js App Router (pages, layouts, and API routes)
    api/                   # HTTP endpoints (thin wrappers calling src/backend & src/ai)
    layout.tsx
    page.tsx
    globals.css
  frontend/                # UI, Pop-Up Paper Diorama animations, hooks, and copy
    components/
      ui/                  # Reusable papercraft / uiverse components
      brand/               # Brand visuals (Logo, GlowTrail / Diorama)
      landing/             # Landing page sections & intro story
    animations/            # Motion presets & diorama helpers
    hooks/                 # Custom React hooks
    lib/                   # Client helpers (utils.ts)
    messages/              # English copy (later: Filipino & other languages)
  backend/                 # Server-only business logic, services & validators
    services/
    validators/
  database/                # Supabase setup, SQL migrations & DB types
    migrations/
    types/
  ai/                      # Gemini client, prompts & parsers (server-only)
    prompts/
    parsers/               # Currently holds demoParser.ts (browser demo only)
  shared/                  # Shared TypeScript types & constants
    types/
docs/
  PLAN.md                  # Concept, features, roadmap
```

## Team ownership

| Member | Owns | Primary Folders |
|---|---|---|
| 1 | Login, database and security | `src/database/`, `src/backend/`, `src/app/api/` |
| 2 | Products and order form | `src/frontend/`, `src/backend/services/` |
| 3 | Order board and tracking page | `src/frontend/`, `src/app/` |
| 4 | AI features and UI design | `src/ai/`, `src/frontend/animations/`, `src/frontend/components/ui/` |

## Git workflow

1. Never push straight to `main`. Create a branch: `git checkout -b feat/paper-diorama`.
2. Commit small and often.
3. Open a Pull Request on GitHub and have a teammate review it before merging.

## Rules

- **English first** on public pages; Filipino and other languages will be added post-login.
- Call Gemini **only from the server** so the API key never reaches the browser.
- Use **made-up chats** while building on the free tier. Never commit `.env*` files.
