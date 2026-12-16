"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ROUTES } from "@/constants";
import { CLUB_REEL_IMAGES, CLUB_STATS } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function StatsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = CLUB_REEL_IMAGES.length;
  const currentImage = CLUB_REEL_IMAGES[activeIndex] ?? CLUB_REEL_IMAGES[0];

  useEffect(() => {
    if (paused || prefersReducedMotion || total <= 1) {
      return undefined;
    }

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3200);

    return () => window.clearInterval(id);
  }, [paused, prefersReducedMotion, total]);

  return (
    <section
      aria-label="Club snapshot and matchday gallery"
      className="w-full bg-background py-20 md:py-28"
    >
      <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-center gap-10 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-12">
        {/* Left: Authentic Club Metrics */}
        <div className="lg:col-span-5">
          <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
            CLUB SNAPSHOT &amp; MATCHDAY REEL
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
            Built From Open Trials to Matchday.
          </h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
            Every player earns their place on grass through open merit trials, competing under a
            transparent ten-match DIVUP framework.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:grid-cols-1">
            {CLUB_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline justify-between gap-4 rounded-[6px] bg-section px-5 py-4"
              >
                <dt className="font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading">
                  {stat.label}
                </dt>
                <dd className="font-sports text-3xl leading-none tracking-wide text-primary tabular-nums sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7">
            <Link
              href={ROUTES.MATCHES}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>View Matchday Ledger</span>
              <ArrowRight size={14} className="text-accent" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Curated Matchday Action Viewer */}
        <div className="lg:col-span-7">
          <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-section">
            <Image
              src={currentImage}
              alt={`United Thamizhagam FC matchday field action moment ${activeIndex + 1}`}
              fill
              sizes="(max-width: 1024px) 92vw, 56vw"
              className="object-cover"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.16em] text-text tabular-nums">
              Frame {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-label={paused ? "Play matchday reel" : "Pause matchday reel"}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-surface hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                aria-label="Previous action photo"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-surface hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                aria-label="Next action photo"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-surface hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
