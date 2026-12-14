"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, Copy, Sparkles, Wand2 } from "lucide-react";
import { parseDemoChat, SAMPLE_CHATS, type DraftOrder } from "@/lib/demoParser";
import { cn } from "@/lib/utils";

/**
 * Landing page demo: paste a chat → see a draft order card with unsure fields
 * highlighted and a polite follow-up message. Runs fully in the browser (demo parser).
 */
export function MagicPasteDemo() {
  const [text, setText] = useState<string>(SAMPLE_CHATS[0].text);
  const [order, setOrder] = useState<DraftOrder | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const run = () => {
    if (!text.trim()) return;
    setBusy(true);
    setOrder(null);
    // small delay so the "magic" feels like it is thinking
    setTimeout(() => {
      setOrder(parseDemoChat(text));
      setBusy(false);
    }, 900);
  };

  const copy = async (msg: string) => {
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {/* left: the messy chat */}
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4">
        <div className="flex flex-wrap gap-2">
          {SAMPLE_CHATS.map((s) => (
            <button
              key={s.label}
              onClick={() => { setText(s.text); setOrder(null); }}
              className={cn(
                "rounded-full border px-3 py-1 text-xs",
                text === s.text ? "border-glow text-glow" : "border-border text-muted hover:text-foreground",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={7}
          placeholder="Paste a chat from Messenger, Shopee, Lazada, TikTok…"
          className="w-full resize-none rounded-xl border border-border bg-background p-3 font-mono text-sm outline-none focus:border-glow"
        />
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={run}
          disabled={busy}
          className="glow-ring flex items-center justify-center gap-2 rounded-xl bg-glow py-3 font-semibold text-[#2a1600] disabled:opacity-70"
        >
          <Wand2 size={18} /> {busy ? "Reading the chat…" : "Magic Paste"}
        </motion.button>
        <p className="text-xs text-muted">Demo runs in your browser. Nothing is uploaded.</p>
      </div>

      {/* right: the drafted order */}
      <div className="relative min-h-80 rounded-2xl border border-border bg-surface p-4">
        <AnimatePresence mode="wait">
          {busy && (
            <motion.div key="busy" className="absolute inset-0 grid place-items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}>
                <Sparkles className="text-glow" size={36} />
              </motion.div>
            </motion.div>
          )}

          {!busy && !order && (
            <motion.div key="empty" className="absolute inset-0 grid place-items-center p-6 text-center text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Your draft order appears here ✨
            </motion.div>
          )}

          {!busy && order && (
            <motion.div key="order" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Draft order</h3>
                <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs text-sea">from {order.source}</span>
              </div>

              <dl className="grid grid-cols-[90px_1fr] gap-x-3 gap-y-2 text-sm">
                {order.fields.map((f, i) => (
                  <motion.div key={f.label} className="contents" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.08 }}>
                    <dt className="text-muted">{f.label}</dt>
                    <dd
                      className={cn(
                        "rounded-md px-2 py-0.5",
                        !f.value && "border border-dashed border-danger/60 text-danger",
                        f.value && f.unsure && "bg-glow/15 text-glow-soft",
                      )}
                    >
                      {f.value ?? "missing"}
                      {f.value && f.unsure && <span className="ml-1 text-xs">(check)</span>}
                    </dd>
                  </motion.div>
                ))}
              </dl>

              {order.followUp ? (
                <div className="mt-1 rounded-xl border border-danger/40 bg-danger/10 p-3 text-sm">
                  <p className="mb-2 flex items-center gap-1.5 font-medium text-danger">
                    <AlertTriangle size={15} /> Missing: {order.missing.join(", ")}
                  </p>
                  <p className="mb-2 text-foreground/90">{order.followUp}</p>
                  <button onClick={() => copy(order.followUp!)} className="flex items-center gap-1 text-xs text-muted hover:text-foreground">
                    <Copy size={12} /> {copied ? "Copied!" : "Copy follow-up"}
                  </button>
                </div>
              ) : (
                <p className="mt-1 rounded-xl bg-ok/10 p-3 text-sm text-ok">All set: ready to pack! 📦</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
