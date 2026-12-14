# Shiplume — Project Plan (Buyer-Side Universal Order Tracker)

> **All your packages, one cozy trail.**
> A 4-member team project built for fun, experience, and potential monetization later.

## 1. What Shiplume Is

Shiplume is a **buyer-side universal parcel tracker** with a handcrafted **Pop-Up Paper Diorama** UI.
Instead of checking 5 different apps (Amazon, Temu, Shopee, Lazada, TikTok Shop) or staring at boring courier tables, shoppers paste a **tracking number** or **order confirmation / screenshot** and watch every incoming delivery travel through an interactive paper world.

* **Shiplume does NOT deliver packages.** Couriers (J&T, LBC, Flash, DHL, FedEx, UPS, Cainiao, etc.) handle shipping; Shiplume tracks and visualizes them in one place.
* **Language:** English by default on public pages. Filipino and other languages selectable after login in a later phase.

## 2. How Tracking Works

1. **Tracking Number + Multi-Courier API (Live Tracking):**
   * User pastes a tracking number from any store.
   * Server calls a multi-courier tracking API (e.g. **17TRACK**, **TrackingMore**, or **Ship24** — all offer free tiers for building/demoing) covering 1,000+ couriers.
   * Returned checkpoints (`Ordered → In Transit → Out for Delivery → Delivered`) drive the Pop-Up Paper Diorama.
2. **Gemini AI Screenshot / Order Paste (Fallback + Magic):**
   * When a user pastes an order confirmation text or uploads a screenshot (especially helpful for in-house couriers that restrict third-party APIs), server-side **Gemini AI** extracts the store, item name, price, courier, tracking number, and ETA.
   * Free-tier privacy rule: use made-up/sample orders while building; enable Gemini billing before real customer data is sent.

## 3. Visual Direction: Pop-Up Paper Diorama + Time-Adaptive Harbor

* **Tactile papercraft UI:** Cream cardstock, layered sage greens, kraft brown parcels, terracotta accents, stacked paper shadows, and pushable paper-tab buttons.
* **Time-Adaptive Harbor Background:** Uses the user's real local clock to transition smoothly between **Morning (sunrise)**, **Day**, **Sunset**, and **Night (glowing papercraft lighthouse & stars)**, with a live preview switcher.
* **First-Visit Interactive Intro:** A short, skippable 3-slide interactive papercraft story (flickable slips → tap-to-stamp kraft parcel → interactive Pop-Up Paper Diorama) before landing on the main page.

## 4. Roadmap

| Phase | Scope |
|---|---|
| **Phase 1 (Current)** | Clean folder structure (`frontend`, `backend`, `database`, `ai`, `shared`), Pop-Up Paper Diorama landing page, time-adaptive harbor background, interactive 3-slide intro, browser demo tracker, Auth UI. |
| **Phase 2 (V1 MVP)** | Supabase Auth + Database (saved parcels), live multi-courier tracking API integration, server-side Gemini AI screenshot/text parser, Buyer Dashboard + interactive Diorama tracking view. |
| **Phase 3 (V1.5)** | Delivery countdowns ("Arriving today / this week"), PWA mobile install + Share-to-Shiplume, Filipino & multi-language toggle post-login. |
| **Phase 4 (V2+)** | Unlockable Diorama Worlds (*Night Harbor*, *Cherry Blossom*, *Winter Cabin*), Parcel Wrapped monthly recaps, online spending tracker, optional Pro tier. |

## 5. Team Ownership (4 Members)

| Member | Owns | Primary Folders |
|---|---|---|
| 1 | Auth, database & security (Supabase) | `src/database/`, `src/backend/`, `src/app/api/` |
| 2 | Courier tracking API & manual fallback | `src/backend/services/`, `src/app/api/` |
| 3 | Buyer dashboard, parcel list & Diorama tracking view | `src/frontend/`, `src/app/` |
| 4 | Gemini AI parser & Pop-Up Paper UI/animations | `src/ai/`, `src/frontend/animations/`, `src/frontend/components/ui/` |

## 6. Tech Stack

Next.js 16 (App Router, Turbopack) · TypeScript · Tailwind CSS v4 · Motion (`motion/react`) · Lucide Icons · Supabase (Phase 2) · Gemini API (server-only, Phase 2) · Multi-Courier Tracking API (Phase 2).
