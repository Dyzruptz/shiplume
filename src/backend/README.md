# Backend (`src/backend`)

Server-side business logic, services, auth helpers, and input validation.

- `services/` — Core logic for orders, products, tracking, and users (called by `src/app/api/` routes or Server Actions).
- `validators/` — Request/form validation schemas.

**Rule:** Code here runs on the server only. Expose functionality to the frontend through `src/app/api/` routes or Next.js Server Actions.
