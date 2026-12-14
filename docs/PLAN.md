# Shiplume: Concept Review and Idea Upgrade

## 1. Honest verdict: what's good and what's missing

**Strong already:** the "paste anything, no bot setup" angle, Taglish/Bisaya support, a person approving what the AI drafts, the glowing-trail brand, and a fallback for typing orders by hand. The scope is realistic for 4 people.

**What's missing:**

| Gap | Why it matters |
|---|---|
| **No growth loop** | Nothing makes one seller bring in the next. You would have to pay or grind for every user. |
| **The core feature is easy to copy** | A seller can already paste a chat into ChatGPT and get the same result. "Paste to order" is a feature, not a reason to stay. |
| **The "wow" comes after signup** | Sellers must create an account before they see any magic. Most people leave at that point. |
| **The buyer side is passive** | The tracking page is your biggest marketing surface, and right now it only shows status. |
| **Big local pain points are ignored** | Joy reservers and bogus COD buyers, "mine" chaos during live selling, fake GCash receipts, and "legit check" culture. |
| **No pricing model** | AI costs money once billing is on. You need a plan for who pays. |
| **No moat** | No data or network effect that gets stronger as more sellers join. |

## 2. Out-of-the-box features (the hook layer)

### 🔥 Tier S: the features that make it Shiplume

**1. Mine Catcher (Live Selling Mode)**
During a Facebook or TikTok live, the seller pastes or screen-captures the comment stream. The AI catches "mine", "M", "kuha ko", "akoa ni", and "steal" in order, assigns items first-come-first-served, keeps a waitlist when an item is taken, and creates all draft orders when the live ends. *No competitor positions itself for PH live-selling culture.*

**2. Parcel Story (the tracking page becomes content)**
The buyer link is more than status. It shows:
- a 3-second "packed for you" photo or clip the seller snaps while packing
- the lighthouse trail lighting up step by step
- a one-tap reaction or unboxing photo when the parcel arrives, which feeds the seller's Proof Wall
- a small footer: *"Seller ka rin? Try Shiplume free"* → **this is the growth loop.** Every parcel advertises Shiplume.

**3. Proof Wall (automatic legit check)**
A public seller page showing **Shiplume-verified** delivered orders and real buyer reactions. Sellers stop posting feedback screenshots that anyone can fake. Buyers trust a verified count more. *Sellers will want Shiplume just for the badge.*

**4. Receipt Reuse Radar**
Receipt Reader extracts the GCash or Maya reference number, and Shiplume flags it if that **same reference number was already used** on another order (and later, by another seller). It can't prove a receipt is real, but it catches the most common scam: reusing the same screenshot.

### ⚡ Tier A: daily habit and sharing

**5. Lights Out card:** an end-of-day recap such as *"34 parcels shipped, ₱18,450 collected 🚢"* as a nice-looking card to share on a story. Sellers love to flex, so this is free marketing.

**6. Shiplume Wrapped:** a monthly or yearly recap in the style of Spotify Wrapped (top product, most loyal suki, busiest day, total km travelled). Very shareable.

**7. Suki Memory:** *"This is Ate Joy's 5th order. Usually size M, lives in Mandaue, always pays GCash."* Suggests a suki perk on the spot.

**8. Share-to-Shiplume:** as a PWA with the Web Share Target API, Shiplume appears in the phone's **Share** menu. The seller long-presses a Messenger screenshot, taps Share, picks Shiplume, and the draft order is ready. No copy-paste needed. *This is the "no bot setup" promise in its strongest form.*

**9. Voice Note to Order:** buyers often send voice messages in Taglish or Bisaya. The AI transcribes them and turns them into an order.

**10. Follow-ups in your voice:** Missing Info Check writes follow-ups in the seller's own tone ("hi sis! 💕 pa-send po ng address") instead of stiff, formal English.

### 🧪 Tier B: later or experimental

- **Joy Reserver Shield:** buyers who don't show up are flagged across sellers (opt-in, phone numbers hashed, with a dispute process). This is a strong moat, **but the legal risk under the Data Privacy Act (RA 10173) is high.** Get advice before building it.
- **Rider Link:** the delivery list as a link with no login, with tap-to-call, a running COD tally, and a photo as proof of delivery.
- **Waybill Blocks:** one tap to copy fields formatted for J&T, LBC or Flash, or print labels.
- **Ask Shiplume:** questions about your own sales, as in the original plan.

### 🌐 Every platform (team decision, Dec 14)

Shiplume targets sellers (and later, buyers) on **every channel**: Messenger, IG, Viber, TikTok/FB Live, **Shopee, Lazada, Temu and Amazon**.
- **V1:** sellers paste or screenshot chats and order pages from any of these. No integration is needed.
- **Later, "Parcel Hub" for buyers:** paste tracking numbers from Shopee, Lazada, Temu, Amazon and so on, and see every parcel on one glowing trail. Live courier tracking needs a paid tracking API (for example AfterShip or TrackingMore) or official seller APIs (Shopee and Lazada Open Platform need approval).

### 🎬 Landing intro (team decision, Dec 14)

No auth wall. First-time visitors get a short (~20s) interactive, skippable story: *"Drowning in 'pabili po' messages?"* → chats get sucked into a parcel → the parcel travels the glowing trail → *"Try Magic Paste, no sign up"*.

## 3. The three hook loops

```mermaid
flowchart LR
  A["Landing: paste a chat, no signup"] --> B["Order card + tracking link in 10s"]
  B --> C["Seller signs up to save it"]
  C --> D["Buyer opens Parcel Story"]
  D --> E["'Seller ka rin?' footer"]
  E --> A
  C --> F["Lights Out / Wrapped cards shared"]
  F --> A
  D --> G["Buyer reaction → Proof Wall"]
  G --> H["Verified badge attracts buyers"]
  H --> C
```

1. **Wow before signup:** the landing demo works on the visitor's *own* chat, not only a sample.
2. **Every parcel is an ad:** the Parcel Story footer.
3. **Seller pride:** Lights Out, Wrapped and the Proof Wall get shared on social media.

## 4. Revised roadmap

| Version | Scope |
|---|---|
| **V1 (MVP)** | Login, products, orders, order board, Magic Paste, Missing Info Check (in the seller's tone), Parcel Story tracking page, landing demo with no signup |
| **V1.5** | Share-to-Shiplume PWA, Lights Out card, Suki Memory, light mode polish |
| **V2** | Mine Catcher, Receipt Reader + Reuse Radar, Proof Wall, Morning Brief, Rider Link |
| **Later** | Wrapped, Voice Note to Order, Ask Shiplume, Joy Reserver Shield (after legal review) |

Keep **"interview 3–5 sellers first"**, and ask them specifically about Mine Catcher and joy reservers.

## 5. Making money (light touch)

- **Free:** up to about 50 orders a month, with Parcel Story showing a Shiplume footer.
- **Pro (~₱149–₱249/mo):** unlimited orders, Mine Catcher, Proof Wall badge, no footer, Receipt Radar.
- Turn on Gemini billing before real customer chats are sent (as your doc already says). Use Flash-Lite for parsing to keep costs low.

## 6. Stack (unchanged, small additions)

Next.js (App Router) + TypeScript + Tailwind + shadcn/ui + Supabase (Auth, Postgres, Storage, Realtime for the live trail) + Gemini (server only). Add **PWA support** (manifest + Share Target) and **Framer Motion** for the glowing trail.
