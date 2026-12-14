"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Package, X } from "lucide-react";
import { GlowTrail } from "@/components/brand/GlowTrail";
import { Logo } from "@/components/brand/Logo";

/**
 * Short, interactive intro shown to first-time visitors BEFORE anything else
 * (no auth wall). Four quick scenes, about 20 seconds, skippable at any time.
 * Returning visitors skip it automatically; "Replay intro" in the nav brings it back.
 */

const SEEN_KEY = "shiplume:intro-seen";
export const REPLAY_EVENT = "shiplume:replay-intro";

const BUBBLES = [
  { text: "mine po! 🙋‍♀️", tag: "FB Live", x: "8%", y: "18%" },
  { text: "hm po ito sis?", tag: "Messenger", x: "62%", y: "12%" },
  { text: "order #2291 pending", tag: "Shopee", x: "70%", y: "52%" },
  { text: "akoa ni size M!", tag: "TikTok", x: "4%", y: "58%" },
  { text: "COD po ba?", tag: "Lazada", x: "36%", y: "78%" },
  { text: "where's my parcel??", tag: "Temu", x: "40%", y: "30%" },
  { text: "pa-ship na po 🙏", tag: "IG", x: "18%", y: "38%" },
  { text: "tracking pls", tag: "Amazon", x: "56%", y: "72%" },
];

const subscribe = () => () => {};
const readSeen = () => {
  try {
    return localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};

export function IntroStory() {
  const seen = useSyncExternalStore(subscribe, readSeen, () => false);
  const [dismissed, setDismissed] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const open = replayKey > 0 ? !dismissed : !seen && !dismissed;

  useEffect(() => {
    const onReplay = () => {
      setDismissed(false);
      setReplayKey((k) => k + 1);
    };
    window.addEventListener(REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_EVENT, onReplay);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const close = useCallback((target?: string) => {
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {}
    setDismissed(true);
    if (target) setTimeout(() => document.querySelector(target)?.scrollIntoView(), 350);
  }, []);

  return (
    <AnimatePresence>
      {open && <Story key={replayKey} onClose={close} />}
    </AnimatePresence>
  );
}

function Story({ onClose }: { onClose: (target?: string) => void }) {
  const [scene, setScene] = useState(0);
  const [mood, setMood] = useState<"lots" | "some" | null>(null);
  const [arrived, setArrived] = useState(false);
  const next = useCallback(() => setScene((s) => Math.min(3, s + 1)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, onClose]);

  return (
    <motion.div
      className="night-sky fixed inset-0 z-50 flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.4 }}
      role="dialog"
      aria-modal="true"
      aria-label="Shiplume intro"
    >
      {/* top bar: progress + skip */}
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex gap-1.5" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i <= scene ? "w-8 bg-glow" : "w-4 bg-border"}`} />
          ))}
        </div>
        <button onClick={() => onClose()} className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm text-muted hover:text-foreground">
          Skip <X size={14} />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-5">
        <AnimatePresence mode="wait">
          {scene === 0 && (
            <Scene key="chaos">
              <Chaos />
              <Question title={<>Drowning in <span className="text-glow">“pabili po”</span> messages from everywhere?</>}>
                <Choice onClick={() => { setMood("lots"); next(); }} primary>Oo, sobra 😩</Choice>
                <Choice onClick={() => { setMood("some"); next(); }}>Medyo lang</Choice>
              </Question>
            </Scene>
          )}

          {scene === 1 && (
            <Scene key="paste">
              <PasteIntoBox />
              <Question
                title={<>One paste. <span className="text-glow">One clean order.</span></>}
                sub={mood === "lots" ? "Even the messiest live-selling chaos." : "From any chat app or marketplace."}
              >
                <Choice onClick={next} primary>Follow the parcel <ArrowRight size={16} /></Choice>
              </Question>
            </Scene>
          )}

          {scene === 2 && (
            <Scene key="trail">
              <div className="w-full max-w-2xl">
                <GlowTrail duration={3.4} onArrive={() => setArrived(true)} />
              </div>
              <Question title={<>…and your buyer watches it <span className="text-glow glow-text">glow home.</span></>} sub="No app. No login. Just a link.">
                <AnimatePresence>
                  {arrived && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                      <Choice onClick={next} primary>Whoa, okay 🤩</Choice>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Question>
            </Scene>
          )}

          {scene === 3 && (
            <Scene key="cta">
              <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.45 }}>
                <Logo className="text-4xl sm:text-5xl" />
              </motion.div>
              <Question title="From message to doorstep." sub="Try it on your own chat. No sign up needed.">
                <Choice onClick={() => onClose("#try")} primary>Try Magic Paste <ArrowRight size={16} /></Choice>
                <Choice onClick={() => onClose()}>Look around first</Choice>
              </Question>
            </Scene>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function Scene({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="flex w-full max-w-3xl flex-col items-center gap-10 text-center"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
      transition={{ duration: 0.45 }}
    >
      {children}
    </motion.div>
  );
}

function Question({ title, sub, children }: { title: React.ReactNode; sub?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-5">
      <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="text-muted">{sub}</p>}
      <div className="flex min-h-12 flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}

function Choice({ children, onClick, primary }: { children: React.ReactNode; onClick: () => void; primary?: boolean }) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={
        primary
          ? "glow-ring flex items-center gap-2 rounded-full bg-glow px-6 py-3 font-semibold text-[#2a1600]"
          : "flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-foreground hover:border-muted"
      }
    >
      {children}
    </motion.button>
  );
}

/** Scene 1: chat bubbles from every platform drifting around */
function Chaos() {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-56 w-full max-w-2xl sm:h-64" aria-hidden>
      {BUBBLES.map((b, i) => (
        <motion.div
          key={b.text}
          className="absolute rounded-2xl rounded-bl-sm border border-border bg-surface px-3 py-2 text-left text-sm shadow-lg"
          style={{ left: b.x, top: b.y }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={
            reduce
              ? { opacity: 1, scale: 1 }
              : { opacity: 1, scale: 1, y: [0, -8, 0, 6, 0], rotate: [0, i % 2 ? 2 : -2, 0] }
          }
          transition={{
            opacity: { delay: i * 0.12 },
            scale: { delay: i * 0.12, type: "spring" },
            y: { duration: 3 + (i % 3), repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 4 + (i % 2), repeat: Infinity },
          }}
        >
          <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wider text-sea">{b.tag}</span>
          {b.text}
        </motion.div>
      ))}
    </div>
  );
}

/** Scene 2: bubbles get pulled into a parcel that closes and glows */
function PasteIntoBox() {
  return (
    <div className="relative grid h-56 w-full max-w-2xl place-items-center sm:h-64" aria-hidden>
      {BUBBLES.slice(0, 6).map((b, i) => (
        <motion.div
          key={b.text}
          className="absolute rounded-2xl border border-border bg-surface px-3 py-1.5 text-xs"
          initial={{ left: b.x, top: b.y, opacity: 1, scale: 1 }}
          animate={{ left: "46%", top: "45%", opacity: 0, scale: 0.2 }}
          transition={{ delay: 0.15 + i * 0.1, duration: 0.7, ease: "easeIn" }}
        >
          {b.text}
        </motion.div>
      ))}
      <motion.div
        className="relative grid h-28 w-28 place-items-center rounded-2xl bg-glow text-[#2a1600]"
        initial={{ scale: 0.8, rotate: -8 }}
        animate={{ scale: [0.8, 0.8, 1.15, 1], rotate: [-8, -8, 4, 0], boxShadow: ["0 0 0 rgba(255,181,71,0)", "0 0 0 rgba(255,181,71,0)", "0 0 60px rgba(255,181,71,.7)", "0 0 36px rgba(255,181,71,.45)"] }}
        transition={{ duration: 1.8, times: [0, 0.55, 0.8, 1] }}
      >
        <Package size={56} strokeWidth={1.75} />
        <motion.span
          className="absolute -right-3 -top-3 rounded-full bg-foreground px-2 py-0.5 text-xs font-bold text-background"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.6, type: "spring" }}
        >
          Order ✓
        </motion.span>
      </motion.div>
    </div>
  );
}
