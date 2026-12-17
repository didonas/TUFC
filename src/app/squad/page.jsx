import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { PlayersOfWeekSection } from "@/components/squad/PlayersOfWeekSection";
import { SquadDirectory } from "@/components/squad/SquadDirectory";
import { SquadPngShowcase } from "@/components/squad/SquadPngShowcase";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { SQUAD_DATA } from "@/data/clubPages";

export const metadata = {
  title: "Squad",
  description:
    "United Thamizhagam FC Players of the Week across Main Team, U19, and U16, interactive squad showcase, tactical structure, and first-team roster.",
};

export default function SquadPage() {
  const { system, roster, trialsBanner } = SQUAD_DATA;

  return (
    <main className="overflow-x-clip bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="squad"
            description="High-tempo pressing, clean ball progression, and a dressing room locked in for all ninety minutes."
            bullets={[
              "4-3-3 vertical press identity",
              "Main Team, U19 & U16 matchweek standouts",
              "Open trials every ten-match cycle",
            ]}
          />
        }
        secondSection={<PlayersOfWeekSection />}
      />

      <SquadPngShowcase />

      <section className="bg-surface py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock>
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {system.eyebrow}
            </p>
            <h2 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
              {system.title}
            </h2>
            <p className="mt-6 max-w-3xl font-body text-base leading-relaxed text-text sm:text-lg">
              {system.description}
            </p>

            <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
              {system.specs.map((spec) => (
                <div key={spec.label}>
                  <p className="font-sports text-4xl tracking-wide text-primary sm:text-5xl">
                    {spec.value}
                  </p>
                  <p className="mt-2 font-subheading text-xs font-semibold uppercase tracking-[0.14em] text-heading">
                    {spec.label}
                  </p>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      <section id="roster" className="scroll-mt-24 bg-background py-24 md:py-32">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
                {roster.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl xl:text-[3.5rem]">
                {roster.title}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="font-body text-base leading-relaxed text-text sm:text-lg">
                {roster.subtitle} Select any player to open their full spotlight and season
                performance table.
              </p>
            </div>
          </RevealBlock>

          <SquadDirectory />
        </div>
      </section>

      <section id="trials" className="w-full scroll-mt-24 bg-primary py-24 md:py-32">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.24em] text-accent sm:text-sm">
                {trialsBanner.eyebrow} &bull; DIVUP CYCLE
              </p>
              <h2 className="mt-5 font-heading text-4xl font-extrabold leading-[0.95] tracking-tight text-on-primary sm:text-6xl xl:text-[4.5rem]">
                {trialsBanner.title}
              </h2>
              <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-on-primary/85 sm:text-xl">
                {trialsBanner.description}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link
                  href={trialsBanner.ctaHref}
                  className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-background px-9 py-4 font-subheading text-xs font-bold uppercase tracking-[0.18em] text-heading transition-opacity hover:opacity-90 focus:outline-none sm:text-sm"
                >
                  <span>{trialsBanner.ctaLabel}</span>
                  <ArrowRight size={16} className="text-primary" aria-hidden="true" />
                </Link>

                <a
                  href="#roster"
                  className="inline-flex items-center gap-2 whitespace-nowrap font-subheading text-xs font-bold uppercase tracking-[0.18em] text-accent transition-opacity hover:opacity-80 focus:outline-none sm:text-sm"
                >
                  <span>Roster</span>
                </a>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5 lg:col-start-8">
              {[
                { label: "Selection Window", value: "Pre-DIVUP 10-Match Block" },
                { label: "Match Assessment", value: "11v11 Live Tactical Trial" },
                { label: "Priority Slots", value: "GK • CB • Holding 6 • #9" },
                { label: "Home Complex", value: "Chennai Grassroots Ground" },
              ].map((item) => (
                <div key={item.label} className="flex items-baseline justify-between gap-6 py-2">
                  <span className="shrink-0 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                    {item.label}
                  </span>
                  <span className="text-right font-subheading text-lg font-bold text-on-primary sm:text-xl">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>
    </main>
  );
}
