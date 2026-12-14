"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Circle, Clock, MapPin, PackageSearch, Sparkles } from "lucide-react";
import { parseDemoParcel, SAMPLE_PARCELS, type TrackedParcel } from "@/ai/parsers/demoParser";
import { PaperButton } from "@/frontend/components/ui/PaperButton";
import { PaperCard } from "@/frontend/components/ui/PaperCard";
import { EN } from "@/frontend/messages/en";
import { cn } from "@/frontend/lib/utils";
import { PAPER_SPRING } from "@/frontend/animations/paperMotion";

/**
 * Landing page buyer tracker demo: paste a tracking number or order confirmation
 * -> unfolds a papercraft tracking card with store, courier, ETA, and timeline.
 */
export function MagicPasteDemo() {
  const [text, setText] = useState<string>(SAMPLE_PARCELS[0].text);
  const [parcel, setParcel] = useState<TrackedParcel | null>(null);
  const [busy, setBusy] = useState(false);

  const run = () => {
    if (!text.trim()) return;
    setBusy(true);
    setParcel(null);
    setTimeout(() => {
      setParcel(parseDemoParcel(text));
      setBusy(false);
    }, 650);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Left: Tracking number / order confirmation input */}
      <PaperCard stacked className="flex flex-col gap-3.5">
        <div className="flex flex-wrap gap-2">
          {SAMPLE_PARCELS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setText(s.text);
                setParcel(null);
              }}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold transition cursor-pointer",
                text === s.text
                  ? "border-sage-dark bg-sage text-surface"
                  : "border-border bg-background text-muted hover:text-foreground",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          placeholder={EN.demo.placeholder}
          className="w-full resize-none rounded-xl border-2 border-dashed border-border bg-background p-3.5 font-mono text-sm text-foreground outline-none focus:border-terracotta"
        />

        <PaperButton onClick={run} disabled={busy} className="w-full">
          <PackageSearch size={18} /> {busy ? EN.demo.buttonBusy : EN.demo.buttonIdle}
        </PaperButton>
        <p className="text-xs text-muted">{EN.demo.privacyNote}</p>
      </PaperCard>

      {/* Right: Unfolding Tracked Parcel Card */}
      <PaperCard stacked className="relative min-h-80 bg-[#FFFDF7]">
        <AnimatePresence mode="wait">
          {busy && (
            <motion.div
              key="busy"
              className="absolute inset-0 grid place-items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              >
                <Sparkles className="text-terracotta" size={34} />
              </motion.div>
            </motion.div>
          )}

          {!busy && !parcel && (
            <motion.div
              key="empty"
              className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {EN.demo.emptyState}
            </motion.div>
          )}

          {!busy && parcel && (
            <motion.div
              key="parcel"
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={PAPER_SPRING}
              className="flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-2 border-b border-dashed border-border pb-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sage">
                    {parcel.store} · {parcel.courier}
                  </p>
                  <h3 className="text-base font-bold text-foreground">{parcel.item}</h3>
                  <p className="font-mono text-xs text-muted">{parcel.trackingNumber}</p>
                </div>
                <span className="shrink-0 rounded-full border border-terracotta-dark bg-terracotta px-3 py-1 text-xs font-bold text-surface">
                  {parcel.status}
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs">
                <Clock size={14} className="text-terracotta" />
                <span className="text-muted">{EN.demo.etaLabel}:</span>
                <span className="font-semibold text-foreground">{parcel.eta}</span>
              </div>

              <ol className="flex flex-col gap-2.5 text-sm">
                {parcel.checkpoints.map((cp, i) => (
                  <motion.li
                    key={cp.label}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-start gap-2.5"
                  >
                    {cp.done ? (
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-ok" />
                    ) : (
                      <Circle size={17} className="mt-0.5 shrink-0 text-border" />
                    )}
                    <div className="leading-tight">
                      <span className={cn("block font-semibold", cp.done ? "text-foreground" : "text-muted")}>
                        {cp.label}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-muted">
                        <MapPin size={11} /> {cp.location}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>
      </PaperCard>
    </div>
  );
}
