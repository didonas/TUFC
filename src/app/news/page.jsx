import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { NewsFeed } from "@/components/news/NewsFeed";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { NEWS_PAGE_DATA } from "@/data/news";

export const metadata = {
  title: "Club News & Dispatches",
  description:
    "Official announcements, matchday logs, DIVUP updates, and open trial alerts from United Thamizhagam FC.",
};

export default function NewsPage() {
  const { hero, featured } = NEWS_PAGE_DATA;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={
          <div className="rounded-t-[16px] bg-background shadow-[0_-12px_40px_rgba(34,30,30,0.08)]">
            {/* SNAPSHOT + FEATURED DISPATCH */}
            <section
              className="pt-10 pb-8 sm:pt-14 sm:pb-10"
              aria-label="Featured Club Dispatch"
            >
              <div className="mx-auto w-full max-w-[var(--container-max)] space-y-8 px-[var(--section-padding-x)]">
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                  {featured.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex flex-col justify-between rounded-[6px] bg-section p-4 sm:p-5"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                        {metric.label}
                      </span>
                      <p className="mt-2.5 font-sports text-3xl leading-none tracking-wide text-heading sm:text-4xl">
                        {metric.value}
                      </p>
                      {metric.note ? (
                        <p className="mt-1.5 font-body text-xs text-heading/70">
                          {metric.note}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                        01 / Featured
                      </span>
                      <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
                        Season Kickoff Dispatch
                      </h2>
                    </div>
                    <span className="rounded-[4px] bg-section px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-heading/70">
                      {featured.date} • {featured.readTime}
                    </span>
                  </div>

                  <article className="grid grid-cols-1 items-center gap-6 rounded-[6px] bg-section p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
                    <div className="space-y-4 lg:col-span-6">
                      <span className="inline-block rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                        {featured.eyebrow}
                      </span>

                      <h3 className="font-heading text-2xl font-bold leading-snug text-heading sm:text-3xl">
                        {featured.title}
                      </h3>

                      <p className="font-body text-sm leading-relaxed text-heading/80 sm:text-base">
                        <EnomotiaText text={featured.summary} />
                      </p>

                      <div>
                        <Link
                          href={featured.ctaHref}
                          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          <span>{featured.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-surface">
                        <Image
                          src={featured.image}
                          alt={featured.imageAlt}
                          fill
                          priority
                          sizes="(max-width: 1024px) 92vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            {/* 02 / DISPATCHES ARCHIVE */}
            <NewsFeed />
          </div>
        }
      />
    </main>
  );
}
