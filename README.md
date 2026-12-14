# Shiplume

> From message to doorstep. Turn messy chat orders from any app or marketplace into a clear, glowing trail.

A team project (4 members), built for fun and experience. The full concept and roadmap are in [`docs/PLAN.md`](docs/PLAN.md).

## Tech stack

| Tool | What it is |
|---|---|
| **Next.js 16** | A **framework built on top of React**. React builds UI components; Next.js adds pages and routing, server code (API routes / server actions), image and font optimization, and production builds. |
| **TypeScript** | JavaScript with types. All code is `.ts` / `.tsx`. |
| **Tailwind CSS v4** | Utility classes for styling (`className="rounded-xl bg-glow"`). Theme colors are in `src/app/globals.css`. |
| **Motion** (`motion/react`) | Animations (intro story, glowing trail). |
| **lucide-react** | Icons. |
| Supabase + Gemini | **Not wired yet.** These will be assigned to members later. |

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The intro only plays on your first visit. Click **Replay intro** in the nav to see it again.

## Project structure

```
src/
  app/
    layout.tsx          # root HTML, fonts, background
    page.tsx            # landing page
    globals.css         # theme tokens (lighthouse-at-night palette)
  components/
    brand/
      Logo.tsx          # glowing trail logo
      GlowTrail.tsx     # signature animated parcel trail (reuse on the tracking page)
    landing/
      IntroStory.tsx    # first-visit interactive intro (4 short scenes, skippable)
      MagicPasteDemo.tsx# no-signup demo: chat -> draft order
      ReplayIntroButton.tsx
  lib/
    demoParser.ts       # DEMO-only browser parser (will be replaced by Gemini on the server)
    utils.ts            # cn() class helper
docs/
  PLAN.md               # concept, features, roadmap
```

## Team ownership (from the plan)

| Member | Owns |
|---|---|
| 1 | Login, database and security |
| 2 | Products and order form |
| 3 | Order board and tracking page |
| 4 | AI features and UI design |

## Git workflow

1. Never push straight to `main`. Create a branch: `git checkout -b feature/order-board`.
2. Commit small and often.
3. Open a Pull Request on GitHub and have one teammate review it before merging.

## Rules

- Gemini is called **only from the server**, so the API key never reaches the browser.
- Use **made-up chats** while building (free-tier privacy rule). Never commit `.env*` files.
