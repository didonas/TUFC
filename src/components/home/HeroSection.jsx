"use client";

import { ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  ClubEcosystemCanvas,
  ClubEcosystemMobileFlow,
} from "@/components/home/ClubEcosystemSection";
import InkReveal from "@/components/ui/ink-reveal";
import ShutterText from "@/components/ui/shutter-text";
import { ROUTES } from "@/constants";
import { HERO_DATA } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroSection() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const shutterOpacity = useTransform(smoothProgress, [0.06, 0.24], [1, 0]);
  const shutterY = useTransform(smoothProgress, [0.06, 0.24], [0, -48]);
  const inkPointerEvents = useTransform(smoothProgress, (v) => (v > 0.2 ? "none" : "auto"));

  const ecosystemOpacity = useTransform(smoothProgress, [0.2, 0.36], [0, 1]);
  const ecosystemY = useTransform(smoothProgress, [0.2, 0.36], [32, 0]);
  const ecosystemPointerEvents = useTransform(smoothProgress, (v) => (v > 0.2 ? "auto" : "none"));
  const collapseProgress = useTransform(smoothProgress, [0.7, 0.96], [0, 1]);

  return (
    <section
      ref={heroRef}
      aria-label="United Thamizhagam FC home hero"
      className={`hero-original-typography relative -mt-[var(--navbar-height)] w-full bg-background ${
        prefersReducedMotion ? "min-h-[100svh]" : "lg:h-[220svh]"
      }`}
    >
      <h1 className="sr-only">United Thamizhagam FC — 100% Fan-Owned Football Club</h1>
      {/* Desktop Sticky Scroll Choreography: UNITED / THAMIZHAGAM -> Old Emblem Constellation -> Collapse */}
      <div
        className={`hidden w-full items-center justify-center overflow-hidden bg-background pt-[var(--navbar-height)] lg:flex ${
          prefersReducedMotion ? "h-[100svh]" : "sticky top-0 h-[100svh]"
        }`}
      >
        {prefersReducedMotion ? (
          <ClubEcosystemCanvas />
        ) : (
          <>
            {/* Initial Screen Reveal Layer: Club Crest Backdrop + InkReveal Mask */}
            <motion.div
              style={{
                opacity: shutterOpacity,
                pointerEvents: inkPointerEvents,
              }}
              className="absolute inset-0 z-10 overflow-hidden"
            >
              <Image
                src="/images/hero-crest-reveal.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="pointer-events-none select-none object-cover object-center"
              />
              <div className="absolute inset-0">
                <InkReveal
                  maskColor={[251, 247, 246]}
                  brushSize={135}
                  lifetime={1700}
                  stampStep={10}
                />
              </div>
            </motion.div>

            {/* Initial Screen: Typographic Lockup + Context & CTAs */}
            <motion.div
              style={{ opacity: shutterOpacity, y: shutterY }}
              className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between px-[var(--section-padding-x)] pt-[calc(var(--navbar-height)+1.5rem)] pb-8"
            >
              <div aria-hidden="true" className="h-2" />

              <div className="flex items-center justify-center">
                <div className="inline-flex flex-col items-start">
                  <p className="relative z-10 pl-[0.3vw] text-left font-heading text-2xl font-extrabold uppercase leading-[0.72] tracking-[0.22em] text-heading xl:text-3xl 2xl:text-4xl">
                    UNITED
                  </p>
                  <ShutterText
                    text="THAMIZHAGAM"
                    trigger="auto"
                    textClassName="text-primary"
                    className="-mt-[0.3em] uppercase text-[clamp(2.4rem,10.2vw,12.5rem)]"
                  />
                </div>
              </div>

              <div className="pointer-events-auto mx-auto flex w-full max-w-[var(--container-max)] items-end justify-between gap-6">
                <div>
                  <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                    {HERO_DATA.eyebrow} &bull; Chennai, Tamil Nadu
                  </p>
                  <p className="mt-1 font-body text-sm font-medium text-heading sm:text-base">
                    100% fan-owned football club &mdash; {HERO_DATA.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href={ROUTES.JOIN}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>Join the Club</span>
                    <ArrowRight size={14} className="text-accent" aria-hidden="true" />
                  </Link>
                  <Link
                    href={HERO_DATA.ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-section px-5 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:bg-surface hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>{HERO_DATA.ctaLabel}</span>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Scroll Reveal inside Hero: Old Crest Ecosystem Explained -> Collapses Into Crest */}
            <motion.div
              style={{
                opacity: ecosystemOpacity,
                y: ecosystemY,
                pointerEvents: ecosystemPointerEvents,
              }}
              className="relative z-20 h-full w-full"
            >
              <ClubEcosystemCanvas collapseProgress={collapseProgress} />
            </motion.div>
          </>
        )}
      </div>

      {/* Tablet & Mobile Flow */}
      <div className="lg:hidden">
        <div className="flex min-h-[92svh] w-full flex-col justify-between px-[var(--section-padding-x)] pt-[calc(var(--navbar-height)+1.5rem)] pb-8">
          <div aria-hidden="true" />
          <div className="flex items-center justify-center">
            <div className="inline-flex flex-col items-start">
              <p className="relative z-10 pl-[0.3vw] text-left font-heading text-base font-extrabold uppercase leading-[0.72] tracking-[0.2em] text-heading sm:text-xl">
                UNITED
              </p>
              <ShutterText
                text="THAMIZHAGAM"
                trigger="auto"
                textClassName="text-primary"
                className="-mt-[0.28em] uppercase text-[clamp(1.75rem,9.6vw,4.4rem)]"
              />
            </div>
          </div>

          <div className="flex flex-col items-start gap-4">
            <p className="font-body text-sm font-medium text-heading">
              100% fan-owned football club &mdash; {HERO_DATA.subtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={ROUTES.JOIN}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Join the Club</span>
                <ArrowRight size={14} className="text-accent" aria-hidden="true" />
              </Link>
              <Link
                href={HERO_DATA.ctaHref}
                className="inline-flex items-center rounded-full bg-section px-5 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:bg-surface"
              >
                <span>{HERO_DATA.ctaLabel}</span>
              </Link>
            </div>
          </div>
        </div>
        <ClubEcosystemMobileFlow />
      </div>
    </section>
  );
}
