"use client";

import { ArrowDown } from "lucide-react";
import { FirstSectionFadeUp } from "@/components/layout/SectionTransition";
import { DIVUP_HERO } from "@/data/divup";

export function DivupHeroSection() {
  return (
    <section className="relative flex h-[100svh] items-center overflow-hidden bg-background pt-[var(--navbar-height)]">
      {/* Diagonal maroon geometric accents inspired by the DIVUP official cover, without borders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[42vh] w-[28vw] min-w-[140px] bg-primary/75"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[26vh] bg-primary/85"
        style={{ clipPath: "polygon(0 72%, 100% 0, 100% 100%, 0 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 22% 45%, rgba(102, 20, 42, 0.14) 0%, rgba(251, 247, 246, 0) 58%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)] py-[var(--section-padding-y)]">
        <FirstSectionFadeUp className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            <span>{DIVUP_HERO.clubLabel}</span>
            <span aria-hidden="true" className="text-divider">
              •
            </span>
            <span className="text-heading/75">{DIVUP_HERO.programLabel}</span>
          </div>

          <h1 className="mt-5 font-heading text-[clamp(3.75rem,10vw,7.25rem)] font-extrabold uppercase leading-[0.86] tracking-tight text-heading">
            {DIVUP_HERO.title}
          </h1>

          <div className="mt-3 inline-block bg-primary px-4 py-1.5">
            <span className="font-body text-xs font-bold uppercase tracking-[0.22em] text-on-primary sm:text-sm">
              {DIVUP_HERO.tagline}
            </span>
          </div>

          <p className="mt-7 font-heading text-xl font-bold uppercase tracking-wide text-heading/95 sm:text-2xl">
            {DIVUP_HERO.subtitle}
          </p>

          <p className="mt-6 max-w-2xl font-body text-xs font-semibold uppercase leading-relaxed tracking-[0.16em] text-text sm:text-sm">
            {DIVUP_HERO.pillars.join(" ")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#concept"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.16em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none sm:text-sm"
            >
              <span>Read Regulations</span>
              <ArrowDown size={15} className="text-accent" aria-hidden="true" />
            </a>

            <span className="font-body text-xs font-medium uppercase tracking-[0.18em] text-text/85">
              {DIVUP_HERO.footerMeta}
            </span>
          </div>
        </FirstSectionFadeUp>
      </div>
    </section>
  );
}
