# Shiplume — Sprint 1 Team Task Board

> **Golden Rule:** Everyone builds against the shared types in `src/shared/types/parcel.ts` and uses their own Git branch (`git checkout -b feat/...`). Nobody has to wait on anyone else!

---

## 1. Ramos — Supabase Setup, Auth & Database
* **Branch:** `feat/supabase-auth-db`
* **Folders:** `src/database/`, `src/frontend/lib/authClient.ts`, `src/app/api/parcels/`
* **Tasks:**
  1. Create a free Supabase project and invite the team. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local` (never commit `.env.local`!).
  2. Enable **Email/Password** and **Google OAuth** in Supabase Auth.
  3. Replace the placeholder functions in `src/frontend/lib/authClient.ts` with real Supabase Auth calls so the existing **Pop-Up Paper `AuthModal`** signs users in for real (and add a Sign Out helper).
  4. Create the `parcels` table in Supabase SQL (save the SQL in `src/database/migrations/001_create_parcels.sql`) with Row Level Security (RLS) so users only see their own parcels.
  5. Build `GET /api/parcels`, `POST /api/parcels`, and `DELETE /api/parcels/[id]` returning/accepting the shared `Parcel` type.
* **Done when:** Clicking **Continue with Google** or **Sign in** on the landing page logs in a real user, and `/api/parcels` reads/writes to Supabase.

---

## 2. Argie — Universal Courier Tracking API
* **Branch:** `feat/courier-tracking-api`
* **Folders:** `src/backend/services/`, `src/app/api/track/`
* **Tasks:**
  1. Sign up for a free-tier multi-courier tracking API (**17TRACK**, **TrackingMore**, or **Ship24**) and store the API key in `.env.local` (server-side only!).
  2. Create `src/backend/services/trackingService.ts` that takes a `trackingNumber` (and optional `courier`), fetches live tracking events, and normalizes them into our shared `CreateParcelInput` / `Parcel` shape (`src/shared/types/parcel.ts`).
  3. Build `POST /api/track` (validates input, calls `trackingService.ts`, returns clean JSON).
  4. Add a clean fallback/error message when a tracking number isn't found or uses an unsupported in-house courier (e.g. suggests using AI screenshot paste).
* **Done when:** Sending `POST /api/track` with `{ "trackingNumber": "..." }` returns a clean JSON object matching `Parcel` with real checkpoints.

---

## 3. John — Buyer Dashboard & Diorama Tracking View
* **Branch:** `feat/buyer-dashboard`
* **Folders:** `src/app/dashboard/`, `src/frontend/components/dashboard/`
* **Tasks:**
  1. Create `/dashboard` (`src/app/dashboard/page.tsx`) matching the warm **Pop-Up Paper Diorama** theme (`PaperCard`, `PaperButton`, `Logo`).
  2. Build the parcel list using `MOCK_PARCELS` from `src/shared/mocks/sampleParcels.ts` (so you don't have to wait on Ramos or Argie!).
  3. Add status filter tabs (`All`, `Ordered`, `In Transit`, `Out for Delivery`, `Delivered`) and a search bar.
  4. Clicking any parcel highlights it and displays its current stage on the existing `PaperDiorama` component + full checkpoint timeline.
  5. Build a **"+ Track New Parcel"** modal (input for tracking number OR pasted order confirmation) that adds a parcel to local state for now (ready to wire to Argie's `/api/track` & Ramos's `/api/parcels` on Integration Day).
* **Done when:** Visiting `/dashboard` shows a responsive, interactive papercraft dashboard where you can filter, inspect, and add parcels smoothly.

---

## 4. Andrei (Lead) — Gemini AI Order/Screenshot Parser & Landing Polish
* **Branch:** `feat/gemini-ai-polish`
* **Folders:** `src/ai/`, `src/app/api/ai/parse-order/`, `src/frontend/components/landing/`
* **Tasks:**
  1. Set up server-side **Gemini API** (`GEMINI_API_KEY` in `.env.local` — never expose to the browser; use made-up/sample orders on the free tier).
  2. Create `src/ai/prompts/parseOrderPrompt.ts` and `POST /api/ai/parse-order` supporting both **pasted order text** and **uploaded order screenshots**, returning our shared `CreateParcelInput` shape.
  3. Upgrade the landing page's `MagicPasteDemo` (or Hero Quick Track) to optionally call the real AI endpoint, plus polish below-the-fold layout (cut-paper wave seam & mobile hotspot strip).
  4. Review Pull Requests from Ramos, Argie, and John, and lead **Integration Day** to connect Dashboard ↔ Supabase ↔ Courier API ↔ Gemini AI.
* **Done when:** Pasting an order confirmation or uploading a screenshot returns a structured `Parcel` object from Gemini, and all 4 branches merge cleanly into `main`.

---

## Quick Git Rules for Everyone
```bash
git pull origin main
git checkout -b feat/your-branch-name
# ... code & test with npm run dev ...
npm run build   # make sure there are zero TypeScript/build errors!
git add -A
git commit -m "feat: short description of what you built"
git push -u origin feat/your-branch-name
# Open a Pull Request on GitHub -> merge after 1 teammate reviews
```
