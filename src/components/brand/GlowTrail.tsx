"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { Check, House, MessageCircle, Package } from "lucide-react";

/**
 * The signature "glowing trail": a parcel travels from message to doorstep
 * and each step lights up as it passes. Reused by the intro, the hero and
 * (later) the buyer tracking page.
 */

export const TRAIL_STEPS = ["New", "Paid", "Packed", "Shipped", "Delivered"] as const;

const PATH = "M 30 150 C 120 40, 200 190, 300 110 S 470 20, 570 70";
const STOP_AT = [0, 0.24, 0.5, 0.76, 1];

type Props = {
  /** play the travel animation when mounted */
  play?: boolean;
  /** seconds for the whole journey */
  duration?: number;
  /** loop the journey (used in the hero) */
  loop?: boolean;
  /** called when the parcel reaches the doorstep */
  onArrive?: () => void;
  className?: string;
};

export function GlowTrail({ play = true, duration = 3.2, loop = false, onArrive, className }: Props) {
  const reduce = useReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);
  const progress = useMotionValue(0);
  const [stops, setStops] = useState<{ x: number; y: number }[]>([]);
  const [active, setActive] = useState(0);

  const x = useTransform(progress, (v) => pointAt(pathRef.current, v).x);
  const y = useTransform(progress, (v) => pointAt(pathRef.current, v).y);
  const dash = useTransform(progress, (v) => v);

  useMotionValueEvent(progress, "change", (v) => {
    const idx = STOP_AT.reduce((acc, s, i) => (v >= s - 0.001 ? i : acc), 0);
    setActive(idx);
  });

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    // Measure where the five step dots sit on the curve (DOM measurement, not derived state).
    const measured = STOP_AT.map((s) => pointAt(el, s));
    const raf = requestAnimationFrame(() => setStops(measured));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!play) return;
    if (reduce) {
      progress.set(1);
      onArrive?.();
      return;
    }
    progress.set(0);
    const controls = animate(progress, 1, {
      duration,
      ease: [0.65, 0, 0.35, 1],
      repeat: loop ? Infinity : 0,
      repeatDelay: 1.2,
      onComplete: () => onArrive?.(),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play, reduce, duration, loop]);

  return (
    <div className={className}>
      <svg viewBox="0 0 600 200" className="w-full h-auto overflow-visible" role="img" aria-label="Parcel trail from message to doorstep">
        <defs>
          <linearGradient id="trailGlow" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--sea)" />
            <stop offset="100%" stopColor="var(--glow)" />
          </linearGradient>
          <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* dim base road */}
        <path d={PATH} fill="none" stroke="var(--border)" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 12" />
        {/* glow halo */}
        <motion.path d={PATH} fill="none" stroke="url(#trailGlow)" strokeWidth="12" strokeLinecap="round" filter="url(#blur)" opacity={0.6} style={{ pathLength: dash }} />
        {/* bright core */}
        <motion.path ref={pathRef} d={PATH} fill="none" stroke="url(#trailGlow)" strokeWidth="4" strokeLinecap="round" style={{ pathLength: dash }} />

        {/* step dots */}
        {stops.map((p, i) => {
          const lit = i <= active;
          return (
            <g key={TRAIL_STEPS[i]} transform={`translate(${p.x} ${p.y})`}>
              <circle r={lit ? 9 : 6} fill={lit ? "var(--glow)" : "var(--surface-2)"} stroke={lit ? "var(--glow-soft)" : "var(--border)"} strokeWidth="2" style={{ transition: "all .3s" }} />
              {lit && <circle r="16" fill="var(--glow)" opacity="0.18" />}
              <text y={i % 2 === 0 ? 34 : -22} textAnchor="middle" fontSize="13" fill={lit ? "var(--foreground)" : "var(--muted)"} fontWeight={lit ? 600 : 400}>
                {TRAIL_STEPS[i]}
              </text>
            </g>
          );
        })}

        {/* start + end icons */}
        <foreignObject x="-14" y="128" width="28" height="28" className="text-sea">
          <MessageCircle size={22} />
        </foreignObject>
        <foreignObject x="580" y="44" width="30" height="30" className={active === 4 ? "text-glow" : "text-muted"}>
          <House size={24} />
        </foreignObject>

        {/* the travelling parcel */}
        <motion.g style={{ x, y }}>
          <circle r="22" fill="var(--glow)" opacity="0.22" filter="url(#blur)" />
          <foreignObject x="-14" y="-14" width="28" height="28">
            <div className="grid h-7 w-7 place-items-center rounded-md bg-glow text-[#2a1600] shadow-lg">
              {active === 4 ? <Check size={16} strokeWidth={3} /> : <Package size={16} strokeWidth={2.5} />}
            </div>
          </foreignObject>
        </motion.g>
      </svg>
    </div>
  );
}

function pointAt(el: SVGPathElement | null, t: number) {
  if (!el) return { x: 30, y: 150 };
  const len = el.getTotalLength();
  const p = el.getPointAtLength(Math.min(1, Math.max(0, t)) * len);
  return { x: p.x, y: p.y };
}
