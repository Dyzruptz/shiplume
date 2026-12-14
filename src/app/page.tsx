import { BadgeCheck, Camera, Radio, ReceiptText, Share2, Sparkles } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { GlowTrail } from "@/components/brand/GlowTrail";
import { IntroStory } from "@/components/landing/IntroStory";
import { MagicPasteDemo } from "@/components/landing/MagicPasteDemo";
import { ReplayIntroButton } from "@/components/landing/ReplayIntroButton";

const PLATFORMS = ["Messenger", "Instagram", "TikTok", "FB Live", "Viber", "Shopee", "Lazada", "Temu", "Amazon"];

const FEATURES = [
  { icon: Sparkles, title: "Magic Paste", body: "Paste a chat or screenshot from anywhere. AI drafts the order, you approve it.", tag: "V1" },
  { icon: Camera, title: "Parcel Story", body: "Buyers get a glowing tracking link with a “packed for you” photo. No app, no login.", tag: "V1" },
  { icon: Share2, title: "Share-to-Shiplume", body: "Long-press a screenshot → Share → Shiplume. The order is drafted before you blink.", tag: "V1.5" },
  { icon: Radio, title: "Mine Catcher", body: "Live selling? It catches every “mine”, keeps a waitlist, and drafts orders when you end the live.", tag: "V2" },
  { icon: BadgeCheck, title: "Proof Wall", body: "A verified count of delivered orders. Your legit check, done for you.", tag: "V2" },
  { icon: ReceiptText, title: "Receipt Radar", body: "Flags a GCash or Maya reference number that was already used on another order.", tag: "V2" },
];

export default function Home() {
  return (
    <>
      <IntroStory />

      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Logo className="text-xl" />
          <div className="flex items-center gap-1">
            <ReplayIntroButton />
            <a href="#try" className="rounded-full bg-glow px-4 py-1.5 text-sm font-semibold text-[#2a1600]">
              Try free
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-28 px-5 pb-24 pt-16">
        {/* HERO */}
        <section className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
              For sellers on every chat app and marketplace 🇵🇭
            </p>
            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
              From message <br /> to <span className="text-glow glow-text">doorstep.</span>
            </h1>
            <p className="max-w-md text-lg text-muted">
              Paste a messy Taglish or Bisaya chat. Shiplume drafts the order, catches what’s missing, and gives your buyer a
              glowing trail to follow.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#try" className="glow-ring rounded-full bg-glow px-6 py-3 font-semibold text-[#2a1600]">
                Try Magic Paste: no sign up
              </a>
              <a href="#features" className="rounded-full border border-border px-6 py-3 hover:border-muted">
                See what’s coming
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-surface/60 p-6">
            <GlowTrail loop duration={4} />
          </div>
        </section>

        {/* PLATFORMS */}
        <section className="flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-muted">Works with chats and orders from</p>
          <div className="flex flex-wrap justify-center gap-2">
            {PLATFORMS.map((p) => (
              <span key={p} className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm">
                {p}
              </span>
            ))}
          </div>
        </section>

        {/* TRY IT */}
        <section id="try" className="flex scroll-mt-24 flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-semibold tracking-tight">Try it on a real-looking chat</h2>
            <p className="text-muted">Pick a sample or paste your own. Unsure fields glow, and missing ones get a polite follow-up.</p>
          </div>
          <MagicPasteDemo />
        </section>

        {/* FEATURES */}
        <section id="features" className="flex scroll-mt-24 flex-col gap-6">
          <h2 className="text-3xl font-semibold tracking-tight">More than order taking</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <article key={f.title} className="group rounded-2xl border border-border bg-surface p-5 transition hover:border-glow/60">
                <div className="mb-3 flex items-center justify-between">
                  <f.icon className="text-glow" size={22} />
                  <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] text-muted">{f.tag}</span>
                </div>
                <h3 className="mb-1 font-semibold">{f.title}</h3>
                <p className="text-sm text-muted">{f.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 py-8 text-center text-sm text-muted">
        <Logo className="mb-2 text-base" />
        <p>Built by a team of 4, for fun and experience. © 2026 Shiplume</p>
      </footer>
    </>
  );
}
