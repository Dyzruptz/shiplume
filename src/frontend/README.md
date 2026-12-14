# Frontend (`src/frontend`)

All visual UI, Pop-Up Paper Diorama animations, client hooks, and text copy live here.

- `components/ui/` — Reusable papercraft & uiverse-inspired UI primitives (buttons, cards, inputs, modals).
- `components/brand/` — Brand visuals (Logo, paper diorama / glowing trail).
- `components/landing/` — Landing page sections and intro experience.
- `animations/` — Motion variants, spring configs, and diorama helpers.
- `hooks/` — Custom React hooks.
- `lib/` — Client-safe helpers (`utils.ts`).
- `messages/` — English UI copy (and later Filipino / other languages).

**Rule:** Never import server secrets, database clients, or Gemini API code directly into client components here.
