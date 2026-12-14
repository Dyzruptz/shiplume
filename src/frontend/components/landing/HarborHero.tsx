"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, Clock, Moon, Package, Sun, Sunrise, Sunset, X } from "lucide-react";
import { Logo } from "@/frontend/components/brand/Logo";
import { AuthModal } from "@/frontend/components/auth/AuthModal";
import { parseDemoParcel, SAMPLE_PARCELS, type TrackedParcel } from "@/ai/parsers/demoParser";
import { cn } from "@/frontend/lib/utils";
import { PAPER_SPRING } from "@/frontend/animations/paperMotion";

type TimeOfDay = "morning" | "day" | "sunset" | "night";

function detectLocalTime(): TimeOfDay {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "morning";
  if (h >= 12 && h < 17) return "day";
  if (h >= 17 && h < 20) return "sunset";
  return "night";
}

const TIME_OPTIONS: { id: TimeOfDay; label: string; icon: typeof Sun }[] = [
  { id: "morning", label: "Morning", icon: Sunrise },
  { id: "day", label: "Day", icon: Sun },
  { id: "sunset", label: "Sunset", icon: Sunset },
  { id: "night", label: "Night", icon: Moon },
];

/** Atmospheric lighting presets tuned to the crisp Concept B harbor artwork */
const ATMOSPHERE: Record<
  TimeOfDay,
  {
    imageFilter: string;
    skyOverlay: string;
    sunPos: { cx: number; cy: number; opacity: number; color: string };
    cloudFront: string;
    cloudBack: string;
    showLeftCloud: boolean;
    showRightCloud: boolean;
    showStars: boolean;
    darkText: boolean;
  }
> = {
  morning: {
    imageFilter: "brightness(1.07) saturate(1.05) contrast(0.98)",
    skyOverlay:
      "linear-gradient(180deg, rgba(255,214,165,0.26) 0%, rgba(255,232,198,0.1) 55%, rgba(255,255,255,0) 100%)",
    // Lower half tucks cleanly behind the left flat-bottomed cut-paper cloud strip
    sunPos: { cx: 215, cy: 208, opacity: 1, color: "#FFD682" },
    cloudFront: "#F4C2A6",
    cloudBack: "#E8A994",
    showLeftCloud: true,
    showRightCloud: false,
    showStars: false,
    darkText: true,
  },
  day: {
    imageFilter: "brightness(1.1) saturate(0.96) hue-rotate(-10deg) contrast(0.98)",
    skyOverlay:
      "linear-gradient(180deg, rgba(135,196,238,0.34) 0%, rgba(208,236,252,0.18) 52%, rgba(255,255,255,0) 100%)",
    sunPos: { cx: 640, cy: 92, opacity: 0.92, color: "#FFF4C2" },
    cloudFront: "#FFFDF7",
    cloudBack: "#DDE7F0",
    showLeftCloud: false,
    showRightCloud: false,
    showStars: false,
    darkText: true,
  },
  sunset: {
    imageFilter: "none",
    skyOverlay:
      "linear-gradient(180deg, rgba(120,76,124,0.06) 0%, rgba(255,255,255,0) 60%)",
    // Lower half hides cleanly behind the right flat-bottomed twilight cloud strip
    sunPos: { cx: 1055, cy: 234, opacity: 1, color: "#F9A968" },
    cloudFront: "#D99AA1",
    cloudBack: "#B4839E",
    showLeftCloud: false,
    showRightCloud: true,
    showStars: false,
    darkText: true,
  },
  night: {
    imageFilter: "brightness(0.42) contrast(1.18) saturate(1.15) hue-rotate(14deg)",
    skyOverlay:
      "linear-gradient(180deg, rgba(10,22,58,0.62) 0%, rgba(16,32,76,0.32) 55%, rgba(8,18,44,0.28) 100%)",
    sunPos: { cx: 1080, cy: 420, opacity: 0, color: "#F9A968" },
    cloudFront: "#233663",
    cloudBack: "#162447",
    showLeftCloud: false,
    showRightCloud: false,
    showStars: true,
    darkText: false,
  },
};

const HOTSPOTS = [
  {
    id: "lighthouse",
    x: "18.5%",
    y: "47%",
    align: "left" as const,
    store: "Amazon",
    courier: "UPS",
    item: "Warm Paper Desk Lamp",
    status: "Ordered",
    eta: "Thu, Dec 17",
    progress: 25,
  },
  {
    id: "trail",
    x: "14.5%",
    y: "73%",
    align: "left" as const,
    store: "Temu",
    courier: "Cainiao",
    item: "Origami Desk Organizer",
    status: "In Transit",
    eta: "Tomorrow, by 6:00 PM",
    progress: 58,
  },
  {
    id: "sailboat",
    x: "82%",
    y: "73%",
    align: "right" as const,
    store: "Shopee",
    courier: "J&T Express",
    item: "Mechanical Keycap Set",
    status: "Out for Delivery",
    eta: "Today, 3:00 PM",
    progress: 85,
  },
] as const;

const STARS = [
  { x: 110, y: 58, r: 2.2, d: 0 },
  { x: 305, y: 88, r: 1.8, d: 0.7 },
  { x: 470, y: 46, r: 2.3, d: 1.2 },
  { x: 785, y: 72, r: 1.9, d: 0.4 },
  { x: 960, y: 52, r: 2.5, d: 1.0 },
  { x: 1140, y: 104, r: 1.8, d: 1.5 },
];

export function HarborHero() {
  const reduce = useReducedMotion();
  const [time, setTime] = useState<TimeOfDay>("sunset");
  const [activeSpot, setActiveSpot] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [tracked, setTracked] = useState<TrackedParcel | null>(null);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setTime(detectLocalTime()));
    return () => cancelAnimationFrame(raf);
  }, []);

  const atm = ATMOSPHERE[time];

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const value = query.trim() || SAMPLE_PARCELS[0].text;
    setTracked(parseDemoParcel(value));
    setActiveSpot(null);
  };

  const quickFill = (index: number) => {
    const sample = SAMPLE_PARCELS[index];
    setQuery(sample.text.replace(/\n/g, " · "));
    setTracked(parseDemoParcel(sample.text));
    setActiveSpot(null);
  };

  return (
    <section className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#EBC2B2]">
      {/* FULL-BLEED ULTRA-CRISP CONCEPT B PAPERCRAFT HARBOR ARTWORK */}
      <motion.div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/harbor-hero.jpg')" }}
        animate={{ filter: atm.imageFilter }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        aria-hidden
      />

      {/* TIME-OF-DAY ATMOSPHERE WASH */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{ background: atm.skyOverlay }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        aria-hidden
      />

      {/*
        Full-hero 16:9 SVG (xMidYMid slice) — matches bg-cover bg-center 1:1
        so the lighthouse glow, beam, and layered cut-paper clouds align cleanly
        with the background artwork at every viewport size.
      */}
      <svg
        viewBox="0 0 1280 720"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFBE0" stopOpacity="1" />
            <stop offset="28%" stopColor="#FFDF80" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#FFB84D" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#FFB84D" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="nightBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFE699" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#FFD26A" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#FFD26A" stopOpacity="0" />
          </linearGradient>
          <filter id="paperCloudShadow" x="-10%" y="-15%" width="120%" height="150%">
            <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#3A2229" floodOpacity="0.22" />
          </filter>
          <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* 1. Cut-paper Sun (rendered BEHIND the layered cloud strips) */}
        <motion.g
          animate={{ x: atm.sunPos.cx, y: atm.sunPos.cy, opacity: atm.sunPos.opacity }}
          transition={{ duration: reduce ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <circle r="76" fill={atm.sunPos.color} opacity="0.26" />
          <circle r="46" fill={atm.sunPos.color} className="cutout-shadow-soft" />
        </motion.g>

        {/*
          2. Left Sunrise cut-paper cloud strip — long, tapered, flat-bottomed
          silhouette matching the background clouds, cleanly hiding the lower half of the morning sun.
        */}
        <motion.g
          animate={{
            opacity: atm.showLeftCloud ? 1 : 0,
            x: atm.showLeftCloud ? 0 : -24,
          }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          filter="url(#paperCloudShadow)"
        >
          {/* Back layered paper sheet */}
          <path
            d="M -20 242 C 25 224, 68 214, 118 216 C 155 196, 206 192, 252 210 C 292 204, 336 218, 378 232 C 398 238, 412 242, 418 244 L -20 244 Z"
            fill={atm.cloudBack}
          />
          {/* Front layered paper sheet with crisp flat-ish cut bottom */}
          <path
            d="M -20 250 C 30 236, 82 222, 138 225 C 180 206, 232 206, 276 224 C 312 222, 344 232, 372 244 C 384 249, 392 251, 398 252 L -20 252 Z"
            fill={atm.cloudFront}
          />
        </motion.g>

        {/*
          3. Right Sunset cut-paper cloud strip — long, tapered, flat-bottomed
          twilight silhouette matching the right-side clouds in the artwork,
          hiding the lower half of the setting sun.
        */}
        <motion.g
          animate={{
            opacity: atm.showRightCloud ? 1 : 0,
            x: atm.showRightCloud ? 0 : 24,
          }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          filter="url(#paperCloudShadow)"
        >
          {/* Back layered twilight sheet */}
          <path
            d="M 862 272 C 885 268, 916 254, 956 248 C 992 230, 1044 226, 1092 244 C 1138 228, 1205 232, 1300 250 L 1300 274 L 862 274 Z"
            fill={atm.cloudBack}
          />
          {/* Front layered peach-rose paper sheet */}
          <path
            d="M 896 280 C 928 272, 968 256, 1014 256 C 1056 238, 1110 240, 1154 256 C 1196 246, 1248 252, 1300 264 L 1300 282 L 896 282 Z"
            fill={atm.cloudFront}
          />
        </motion.g>

        {/* 4. Twinkling night stars */}
        {STARS.map((s, idx) => (
          <motion.circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#FFF5CC"
            animate={{
              opacity: atm.showStars ? (reduce ? 0.9 : [0.3, 1, 0.3]) : 0,
            }}
            transition={{
              duration: 2.8,
              repeat: atm.showStars && !reduce ? Infinity : 0,
              delay: s.d,
            }}
          />
        ))}

        {/* 5. Bright Night Lighthouse Lantern + Sweeping Beam + Cozy Cottage Window */}
        <motion.g
          animate={{ opacity: atm.showStars ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Wide warm golden beam sweeping out over the dark harbor */}
          <polygon points="240,322 980,175 980,415" fill="url(#nightBeam)" />
          {/* Soft radiant halo around the lighthouse lantern */}
          <circle cx="238" cy="330" r="78" fill="url(#lanternGlow)" />
          {/* Bright lantern room core */}
          <circle cx="238" cy="330" r="15" fill="#FFF8D2" filter="url(#softGlow)" />
          <rect x="230" y="322" width="16" height="16" rx="4" fill="#FFFBE6" opacity="0.95" />
          {/* Cozy warm glow on the cliffside cottage window */}
          <circle cx="192" cy="456" r="18" fill="url(#lanternGlow)" opacity="0.7" />
        </motion.g>
      </svg>

      {/* CONCEPT A: INTERACTIVE HOTSPOT DOTS DIRECTLY ON THE HARBOR SCENE */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {HOTSPOTS.map((spot) => {
          const isOpen = activeSpot === spot.id;
          return (
            <div
              key={spot.id}
              style={{ left: spot.x, top: spot.y }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
            >
              <button
                type="button"
                onClick={() => {
                  setActiveSpot(isOpen ? null : spot.id);
                  setTracked(null);
                }}
                aria-label={`Inspect ${spot.store} parcel (${spot.status})`}
                className="group relative grid h-7 w-7 place-items-center cursor-pointer"
              >
                <span className="absolute inset-0 rounded-full bg-terracotta/45 animate-ping" />
                <span
                  className={cn(
                    "relative h-3.5 w-3.5 rounded-full border-2 border-[#FFFDF7] shadow-md transition group-hover:scale-125",
                    isOpen ? "bg-terracotta scale-125" : "bg-[#FFCF70]",
                  )}
                />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={PAPER_SPRING}
                    className={cn(
                      "paper-card absolute bottom-9 z-30 w-64 rounded-2xl p-3.5 text-left text-foreground shadow-xl",
                      spot.align === "right" ? "right-0" : "left-0",
                    )}
                  >
                    <div className="mb-1.5 flex items-start justify-between gap-2">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-sage">
                          {spot.store} · {spot.courier}
                        </span>
                        <p className="text-sm font-bold leading-snug">{spot.item}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveSpot(null)}
                        className="rounded-full p-1 text-muted hover:bg-surface-2 hover:text-foreground cursor-pointer"
                        aria-label="Close parcel preview"
                      >
                        <X size={13} />
                      </button>
                    </div>

                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="rounded-full bg-terracotta/15 px-2 py-0.5 font-semibold text-terracotta">
                        {spot.status}
                      </span>
                      <span className="inline-flex items-center gap-1 text-muted">
                        <Clock size={11} /> {spot.eta}
                      </span>
                    </div>

                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                      <div
                        className="h-full rounded-full bg-terracotta"
                        style={{ width: `${spot.progress}%` }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* MINIMAL FLOATING TOP BAR (CONCEPT B) */}
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#"
          className={cn(
            "transition",
            atm.darkText ? "text-[#3F1F2B]" : "text-[#FFFDF7]",
          )}
        >
          <Logo className="text-xl sm:text-2xl" />
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Time-of-day preview pill */}
          <div
            className="flex items-center gap-0.5 rounded-full bg-[#FFFDF7]/90 p-1 shadow-md backdrop-blur"
            role="group"
            aria-label="Preview time of day"
          >
            {TIME_OPTIONS.map((opt) => {
              const active = time === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTime(opt.id)}
                  title={`Preview ${opt.label}`}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition cursor-pointer",
                    active ? "bg-terracotta text-surface" : "text-muted hover:text-foreground",
                  )}
                >
                  <opt.icon size={13} />
                  <span className="hidden lg:inline">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <a
            href="#how-it-works"
            className={cn(
              "hidden px-2 py-2 text-xs font-semibold transition hover:opacity-80 sm:inline-flex sm:text-sm",
              atm.darkText ? "text-[#3F1F2B]" : "text-[#FFFDF7]",
            )}
          >
            How it works
          </a>

          <button
            type="button"
            onClick={() => setAuthOpen(true)}
            className="rounded-full bg-[#FFFDF7] px-4 py-2 text-xs font-bold text-[#3F1F2B] shadow-md transition hover:-translate-y-0.5 cursor-pointer sm:text-sm"
          >
            Sign in
          </button>
        </div>
      </header>

      {/* CONCEPT B OPEN-SKY CENTERPIECE: HEADLINE + FLOATING TRACK BAR */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center px-5 pb-28 pt-6 text-center sm:pb-36 sm:pt-8">
        <h1
          className={cn(
            "font-serif text-4xl font-bold leading-[1.08] tracking-tight transition-colors duration-500 sm:text-6xl",
            atm.darkText ? "text-[#3F1F2B]" : "text-[#FFFDF7]",
          )}
          style={atm.darkText ? undefined : { textShadow: "0 4px 24px rgba(10, 22, 52, 0.5)" }}
        >
          All your packages,
          <br />
          one cozy trail.
        </h1>

        <form
          onSubmit={handleTrack}
          className="mt-6 flex w-full max-w-xl items-center gap-2 rounded-full border border-[#E6DAC6] bg-[#FFFDF7]/96 p-1.5 pl-4 shadow-[0_14px_34px_rgba(45,26,34,0.18)] backdrop-blur"
        >
          <Package size={18} className="shrink-0 text-terracotta" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Paste tracking number or order confirmation..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted outline-none sm:text-base"
          />
          <button
            type="submit"
            className="paper-btn paper-btn-primary shrink-0 rounded-full px-5 py-2 text-sm font-semibold cursor-pointer"
          >
            Track
          </button>
        </form>

        {/* Subtle clickable store hints */}
        <div
          className={cn(
            "mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium transition-colors duration-500",
            atm.darkText ? "text-[#4D2E38]/90" : "text-[#FFFDF7]/90",
          )}
        >
          <span className="opacity-75">Try a sample:</span>
          <button type="button" onClick={() => quickFill(0)} className="underline-offset-2 hover:underline cursor-pointer">
            Shopee (J&amp;T)
          </button>
          <span className="opacity-50">·</span>
          <button type="button" onClick={() => quickFill(1)} className="underline-offset-2 hover:underline cursor-pointer">
            Amazon (UPS)
          </button>
          <span className="opacity-50">·</span>
          <button type="button" onClick={() => quickFill(2)} className="underline-offset-2 hover:underline cursor-pointer">
            Temu (Cainiao)
          </button>
        </div>

        {/* Floating quick-track result card */}
        <AnimatePresence>
          {tracked && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={PAPER_SPRING}
              className="paper-card mt-4 w-full max-w-md rounded-2xl p-4 text-left text-foreground shadow-2xl"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sage">
                    {tracked.store} · {tracked.courier}
                  </span>
                  <h2 className="text-base font-bold">{tracked.item}</h2>
                  <p className="font-mono text-xs text-muted">{tracked.trackingNumber}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setTracked(null)}
                  className="rounded-full p-1 text-muted hover:bg-surface-2 hover:text-foreground cursor-pointer"
                  aria-label="Close tracking result"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-background px-3 py-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-ok">
                  <CheckCircle2 size={14} /> {tracked.status}
                </span>
                <span className="text-muted">ETA: {tracked.eta}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* BOTTOM EDGE PILLS (LEFT: HOTSPOT HINT, RIGHT: CONCEPT B ARRIVING PILL) */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-end justify-between px-5 pb-5 sm:px-8 sm:pb-6">
        <span className="hidden rounded-full bg-[#FFFDF7]/88 px-3.5 py-1.5 text-xs font-medium text-[#3F1F2B] shadow backdrop-blur md:inline-flex">
          Click any glowing dot on the harbor to peek at a parcel
        </span>

        <button
          type="button"
          onClick={() => {
            setActiveSpot("sailboat");
            setTracked(null);
          }}
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#FFFDF7]/95 px-4 py-2 text-xs font-semibold text-[#3F1F2B] shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:bg-[#FFFDF7] cursor-pointer sm:text-sm"
        >
          1 parcel arriving today <ArrowRight size={15} className="text-terracotta" />
        </button>
      </div>
      {/* CONCEPT 5: POP-UP PAPER AUTH MODAL */}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </section>
  );
}
