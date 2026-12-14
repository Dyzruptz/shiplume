import { BadgeCheck, Camera, Clock, Compass, Globe, Sparkles } from "lucide-react";
import { Logo } from "@/frontend/components/brand/Logo";
import { PaperDiorama } from "@/frontend/components/brand/PaperDiorama";
import { HarborHero } from "@/frontend/components/landing/HarborHero";
import { MagicPasteDemo } from "@/frontend/components/landing/MagicPasteDemo";
import { PaperCard } from "@/frontend/components/ui/PaperCard";
import { EN } from "@/frontend/messages/en";

const FEATURE_ICONS = [Globe, Camera, Compass, Clock, Sparkles, BadgeCheck];

export default function Home() {
  return (
    <>
      {/* FULL-BLEED INTERACTIVE PAPERCRAFT HARBOR HERO (CONCEPT A + B) */}
      <HarborHero />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-5 pb-24 pt-16 sm:pt-20">
        {/* PLATFORMS */}
        <section className="flex flex-col items-center gap-4 text-center">
          <p className="text-sm font-medium text-muted">{EN.platforms.label}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {EN.platforms.list.map((platform) => (
              <span
                key={platform}
                className="paper-card rounded-full px-4 py-1.5 text-sm font-semibold text-foreground"
              >
                {platform}
              </span>
            ))}
          </div>
        </section>

        {/* INTERACTIVE DIORAMA PREVIEW */}
        <section id="how-it-works" className="grid scroll-mt-20 items-center gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-3">
            <span className="w-fit rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-sage">
              Interactive Tracking View
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Watch every parcel unfold its journey.
            </h2>
            <p className="text-muted leading-relaxed">
              Move your cursor over the diorama for layered paper depth, or click any stop below to jump the kraft parcel along the trail.
            </p>
          </div>
          <PaperDiorama autoPlay />
        </section>

        {/* FULL PASTE & TRACK DEMO */}
        <section id="try" className="flex scroll-mt-20 flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-serif text-3xl font-bold tracking-tight">{EN.demo.title}</h2>
            <p className="max-w-2xl text-muted">{EN.demo.subtitle}</p>
          </div>
          <MagicPasteDemo />
        </section>

        {/* UPCOMING FEATURES */}
        <section id="features" className="flex scroll-mt-20 flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-serif text-3xl font-bold tracking-tight">{EN.features.title}</h2>
            <p className="max-w-xl text-muted">{EN.features.subtitle}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EN.features.items.map((item, idx) => {
              const Icon = FEATURE_ICONS[idx];
              return (
                <PaperCard
                  key={item.title}
                  className="transition hover:-translate-y-1 hover:border-terracotta/60"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-background text-terracotta">
                      <Icon size={20} />
                    </span>
                    <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 text-[11px] font-bold text-sage">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mb-1.5 font-bold text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.body}</p>
                </PaperCard>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface/80 py-8 text-center text-sm text-muted">
        <Logo className="mb-2 text-lg text-foreground" />
        <p>{EN.footer.note}</p>
      </footer>
    </>
  );
}
