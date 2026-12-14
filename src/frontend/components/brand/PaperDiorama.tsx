"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Check, Home, Package, Store, Truck } from "lucide-react";
import { cn } from "@/frontend/lib/utils";
import { PAPER_SPRING } from "@/frontend/animations/paperMotion";

/**
 * Signature interactive "Pop-Up Paper Diorama".
 * - Layered papercraft landscape (sunlit sky, cream mountains, sage hills & trees).
 * - Four pop-up stops along a cut-paper road that unfold like a pop-up book.
 * - Gentle mouse parallax across depth layers + clickable stops so users can
 *   move the kraft parcel themselves.
 * - Designed to be reused later as the real Buyer Tracking Page.
 */

export const DIORAMA_STOPS = [
  {
    id: "ordered",
    label: "Ordered",
    note: "Order confirmed by the store",
    x: 92,
    y: 244,
    icon: Store,
  },
  {
    id: "transit",
    label: "In Transit",
    note: "Moving through the courier hub",
    x: 235,
    y: 204,
    icon: Package,
  },
  {
    id: "out",
    label: "Out for Delivery",
    note: "On the local delivery van",
    x: 382,
    y: 232,
    icon: Truck,
  },
  {
    id: "delivered",
    label: "Delivered",
    note: "Safe at your doorstep!",
    x: 522,
    y: 178,
    icon: Home,
  },
] as const;

type Props = {
  /** Auto-advance the parcel through the stops until the user interacts */
  autoPlay?: boolean;
  /** Initial active stop index (0..3) */
  initialStep?: number;
  /** Compact mode for tighter cards */
  compact?: boolean;
  className?: string;
};

export function PaperDiorama({ autoPlay = true, initialStep = 0, compact = false, className }: Props) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(initialStep);
  const [userControlled, setUserControlled] = useState(false);

  // Mouse parallax motion values (-0.5..0.5)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(my, { stiffness: 120, damping: 20 });

  const backX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);
  const backY = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const midX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const midY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const frontX = useTransform(smoothX, [-0.5, 0.5], [24, -24]);
  const frontY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  useEffect(() => {
    if (!autoPlay || userControlled || reduce) return;
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % DIORAMA_STOPS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [autoPlay, userControlled, reduce]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const selectStop = (index: number) => {
    setUserControlled(true);
    setStep(index);
  };

  const current = DIORAMA_STOPS[step];

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "paper-card relative overflow-hidden rounded-3xl bg-[#F8D8A8] select-none",
        className,
      )}
    >
      {/* Interactive layered SVG papercraft shadow-box */}
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox="0 0 600 320"
          className="block h-auto w-full"
          role="img"
          aria-label="Pop-up paper diorama showing parcel delivery stages"
        >
          <defs>
            <linearGradient id="paperSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F2B463" />
              <stop offset="55%" stopColor="#F8D8A8" />
              <stop offset="100%" stopColor="#F6EAD5" />
            </linearGradient>
          </defs>

          {/* Sky cardstock */}
          <rect width="600" height="320" fill="url(#paperSky)" />

          {/* LAYER 1: Sun + distant cream mountains + paper clouds */}
          <motion.g style={reduce ? undefined : { x: backX, y: backY }}>
            <circle cx="485" cy="64" r="34" fill="#FFF7E6" className="cutout-shadow-soft" />
            {/* Paper clouds */}
            <g fill="#FFFDF7" className="cutout-shadow-soft">
              <path d="M72 68 h62 a12 12 0 0 0 -6 -22 a18 18 0 0 0 -34 -4 a14 14 0 0 0 -22 26 z" />
              <path d="M312 52 h48 a9 9 0 0 0 -4 -17 a14 14 0 0 0 -26 -3 a11 11 0 0 0 -18 20 z" />
            </g>
            {/* Cream paper mountains */}
            <path
              d="M-30 190 L95 72 L195 150 L295 62 L415 162 L515 88 L630 190 Z"
              fill="#F7EFE1"
              className="cutout-shadow"
            />
            <path
              d="M95 72 L135 122 L90 135 Z M295 62 L345 128 L292 138 Z"
              fill="#EADCC5"
            />
          </motion.g>

          {/* LAYER 2: Distant sage hills + cutout trees */}
          <motion.g style={reduce ? undefined : { x: midX, y: midY }}>
            <path
              d="M-30 235 Q110 135 255 182 T540 164 L630 185 L630 330 L-30 330 Z"
              fill="#89B092"
              className="cutout-shadow"
            />
            {/* Mid-ground deeper sage hill */}
            <path
              d="M-30 255 Q150 175 315 210 T630 195 L630 330 L-30 330 Z"
              fill="#4E7D5C"
              className="cutout-shadow"
            />
            {/* Cut-paper pine & round trees */}
            <g className="cutout-shadow-soft">
              <circle cx="52" cy="186" r="18" fill="#355E42" />
              <circle cx="68" cy="196" r="14" fill="#3F6D4E" />
              <rect x="50" y="198" width="5" height="16" rx="2" fill="#7D5333" />

              <polygon points="172,154 156,192 188,192" fill="#2E543B" />
              <polygon points="172,140 160,170 184,170" fill="#3F6D4E" />

              <circle cx="448" cy="176" r="17" fill="#355E42" />
              <circle cx="464" cy="186" r="13" fill="#284B34" />
              <rect x="446" y="188" width="5" height="14" rx="2" fill="#7D5333" />
            </g>
          </motion.g>

          {/* LAYER 3: Foreground meadow, cut-paper road, pop-up buildings & travelling parcel */}
          <motion.g style={reduce ? undefined : { x: frontX, y: frontY }}>
            {/* Foreground paper meadow */}
            <path
              d="M-30 278 Q170 218 335 248 T630 228 L630 340 L-30 340 Z"
              fill="#2E543B"
              className="cutout-shadow"
            />

            {/* Cut-paper winding delivery road */}
            <path
              d="M 65 256 C 140 245, 175 204, 235 204 C 300 204, 325 242, 382 232 C 445 220, 475 180, 536 178"
              fill="none"
              stroke="#EADCC5"
              strokeWidth="22"
              strokeLinecap="round"
              className="cutout-shadow-soft"
            />
            <path
              d="M 65 256 C 140 245, 175 204, 235 204 C 300 204, 325 242, 382 232 C 445 220, 475 180, 536 178"
              fill="none"
              stroke="#FFFDF7"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M 65 256 C 140 245, 175 204, 235 204 C 300 204, 325 242, 382 232 C 445 220, 475 180, 536 178"
              fill="none"
              stroke="#C9B79C"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />

            {/* Cozy paper house at the end (Delivered) */}
            <g transform="translate(502, 118)" className="cutout-shadow">
              <rect x="6" y="24" width="38" height="32" rx="3" fill="#FFFDF7" stroke="#D8C9B0" strokeWidth="1.5" />
              <polygon points="0,26 25,4 50,26" fill="#D9643A" />
              {/* Warm lit window when delivered */}
              <rect
                x="14"
                y="34"
                width="10"
                height="10"
                rx="2"
                fill={step === 3 ? "#F6C25B" : "#D6CBB8"}
                style={{ transition: "fill 300ms ease" }}
              />
              <rect x="29" y="36" width="9" height="20" rx="2" fill="#A66B38" />
            </g>

            {/* Little paper shop at the start (Ordered) */}
            <g transform="translate(58, 196)" className="cutout-shadow">
              <rect x="4" y="18" width="34" height="26" rx="3" fill="#FFFDF7" stroke="#D8C9B0" strokeWidth="1.5" />
              {/* Striped awning */}
              <path d="M0 18 L42 18 L38 8 L4 8 Z" fill="#D9643A" />
              <rect x="11" y="26" width="12" height="10" rx="2" fill="#89B092" />
            </g>

            {/* Interactive stop pins */}
            {DIORAMA_STOPS.map((s, i) => {
              const active = i === step;
              const passed = i <= step;
              return (
                <g
                  key={s.id}
                  transform={`translate(${s.x}, ${s.y})`}
                  onClick={() => selectStop(i)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Jump parcel to ${s.label}`}
                >
                  <circle
                    r={active ? 13 : 9}
                    fill={passed ? "#D9643A" : "#FFFDF7"}
                    stroke="#FFFDF7"
                    strokeWidth="3"
                    className="cutout-shadow-soft"
                    style={{ transition: "all 220ms ease" }}
                  />
                  {passed && (
                    <circle r="4" fill="#FFFDF7" />
                  )}
                </g>
              );
            })}

            {/* Travelling kraft-paper parcel */}
            <motion.g
              animate={{ x: current.x, y: current.y - 26 }}
              transition={PAPER_SPRING}
              className="cutout-shadow"
            >
              <motion.g
                animate={reduce ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect x="-16" y="-14" width="32" height="26" rx="5" fill="#D7A162" stroke="#9B672C" strokeWidth="1.8" />
                {/* Parcel tape */}
                <rect x="-4" y="-14" width="8" height="11" fill="#F2D2A2" />
                <line x1="-16" y1="-2" x2="16" y2="-2" stroke="#B67D3D" strokeWidth="1.5" />
                {step === 3 && (
                  <g transform="translate(13, -13)">
                    <circle r="8" fill="#2F7D4B" stroke="#FFFDF7" strokeWidth="2" />
                    <path d="M-3 0 L-1 2.5 L3.5 -2.5" fill="none" stroke="#FFFDF7" strokeWidth="2" strokeLinecap="round" />
                  </g>
                )}
              </motion.g>
            </motion.g>
          </motion.g>
        </svg>

        {/* Paper-tag floating status pill */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="paper-card absolute left-3 top-3 flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs sm:left-4 sm:top-4 sm:text-sm"
        >
          <span className="grid h-6 w-6 place-items-center rounded-lg bg-terracotta/15 text-terracotta">
            {step === 3 ? <Check size={14} strokeWidth={3} /> : <current.icon size={14} />}
          </span>
          <div className="text-left leading-tight">
            <span className="block font-bold text-foreground">{current.label}</span>
            <span className="text-[11px] text-muted">{current.note}</span>
          </div>
        </motion.div>
      </div>

      {/* Interactive step bar below the diorama */}
      {!compact && (
        <div className="grid grid-cols-4 gap-1.5 border-t border-border bg-surface p-2.5 sm:gap-2 sm:p-3">
          {DIORAMA_STOPS.map((s, i) => {
            const active = i === step;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectStop(i)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-semibold transition cursor-pointer",
                  active
                    ? "border-terracotta-dark bg-terracotta text-surface shadow-[0_2px_0_var(--terracotta-dark)]"
                    : "border-border bg-background text-muted hover:text-foreground",
                )}
              >
                <s.icon size={14} className="shrink-0" />
                <span className="truncate">{s.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
