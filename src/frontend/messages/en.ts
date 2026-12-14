/**
 * Default English copy for Shiplume (Buyer-Side Universal Order Tracker).
 * Keeping all public text here makes adding Filipino (and other languages)
 * after login much easier later.
 */
export const EN = {
  brand: {
    name: "Shiplume",
    tagline: "All your packages, one cozy trail.",
  },
  nav: {
    replayIntro: "Replay story",
    tryFree: "Track a parcel",
  },
  intro: {
    skip: "Skip",
    slide1: {
      eyebrow: "Chapter 1 of 3",
      title: "Tired of checking 5 different apps just to find your packages?",
      subtitle: "Click any tracking slip to shuffle the chaos — we've all been there.",
      primaryCta: "Yes, every single time",
      secondaryCta: "Show me a better way",
    },
    slide2: {
      eyebrow: "Chapter 2 of 3",
      title: "One paste. Every parcel in one cozy place.",
      subtitle: "Tap the kraft parcel below to stamp and start tracking.",
      stampedHint: "Tracked and ready to follow!",
      nextCta: "Watch it travel",
    },
    slide3: {
      eyebrow: "Chapter 3 of 3",
      title: "Watch your deliveries travel home.",
      subtitle: "Move your cursor to tilt the diorama, or click any stop to preview the journey.",
      primaryCta: "Try live tracker demo",
      secondaryCta: "Explore Shiplume",
    },
  },
  hero: {
    badge: "Universal buyer parcel tracker — every store & courier",
    titleLine1: "All your packages,",
    titleAccent: "one cozy trail.",
    description:
      "Paste a tracking number or order confirmation from Amazon, Temu, Shopee, or Lazada. Shiplume turns every delivery into an interactive Pop-Up Paper Diorama.",
    primaryCta: "Try Demo Tracker — no sign up",
    secondaryCta: "See what's coming",
  },
  platforms: {
    label: "Track orders from all your favorite apps & couriers",
    list: ["Amazon", "Temu", "Shopee", "Lazada", "TikTok Shop", "J&T Express", "LBC", "DHL", "FedEx", "UPS"],
  },
  demo: {
    title: "Try tracking a sample parcel",
    subtitle: "Pick a sample tracking number or order confirmation — or paste your own. See how Shiplume organizes store, courier, and delivery progress.",
    placeholder: "Paste a tracking number (e.g. JT8492019482) or an order confirmation from Amazon, Temu, Shopee, Lazada...",
    buttonIdle: "Track Parcel",
    buttonBusy: "Finding your parcel...",
    privacyNote: "Browser demo preview — live multi-courier API & Gemini AI screenshot reader coming in V1.",
    emptyState: "Your parcel's paper tracking card will unfold here.",
    cardTitle: "Tracked Parcel",
    etaLabel: "Estimated arrival",
  },
  features: {
    title: "Tracking that actually feels fun",
    subtitle: "No boring spreadsheets. Built by a 4-person team to make waiting for packages cozy and clear.",
    items: [
      {
        title: "Universal Courier Tracking",
        body: "Paste tracking numbers from J&T, LBC, Flash, DHL, FedEx, UPS, Cainiao, and 1,000+ couriers in one dashboard.",
        tag: "V1",
      },
      {
        title: "AI Order & Screenshot Paste",
        body: "No tracking number yet? Paste an order confirmation or upload a screenshot and Gemini extracts the store, item, and ETA.",
        tag: "V1",
      },
      {
        title: "Pop-Up Paper Diorama",
        body: "Follow your parcels across a handcrafted paper town with a sky that adapts to your real time of day.",
        tag: "V1",
      },
      {
        title: "Delivery Countdowns",
        body: "See at a glance what arrives today, tomorrow, and later this week across every shopping app.",
        tag: "V1.5",
      },
      {
        title: "Unlockable Diorama Worlds",
        body: "Switch between Daytime Village, Night Harbor Lighthouse, Cherry Blossom, or Winter Cabin themes.",
        tag: "V2",
      },
      {
        title: "Parcel Wrapped & Spend",
        body: "Fun monthly recaps of your delivered parcels, favorite shops, and total online shopping spend.",
        tag: "V2",
      },
    ],
  },
  footer: {
    note: "Crafted by a 4-person team for fun and experience. © 2026 Shiplume",
  },
} as const;
