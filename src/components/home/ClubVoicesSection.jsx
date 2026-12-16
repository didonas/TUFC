"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ENOMOTIA_URL } from "@/constants";
import { CLUB_VOICES } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const AUTO_ADVANCE_MS = 5500;

export function ClubVoicesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || prefersReducedMotion) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CLUB_VOICES.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timerId);
  }, [paused, prefersReducedMotion]);

  const current = CLUB_VOICES[activeIndex];

  return (
    <section
      aria-label="Club squad testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative z-20 flex min-h-[82svh] w-full flex-col items-center justify-center bg-section px-[var(--section-padding-x)] py-20"
    >
      <div className="mx-auto w-full max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center gap-10 md:flex-row md:gap-16"
          >
            {/* Left: Transparent studio PNG portrait blending cleanly into soft blush background */}
            <div className="relative aspect-[3/4] w-[220px] shrink-0 sm:w-[270px] [mask-image:radial-gradient(ellipse_86%_90%_at_50%_42%,black_64%,transparent_100%)]">
              <Image
                src={current.image}
                alt={`${current.name} — ${current.role}`}
                fill
                unoptimized
                sizes="(max-width: 640px) 220px, 270px"
                className="object-contain object-center"
              />
            </div>

            {/* Right: High-Contrast Typographic Statement & Compact Attribution */}
            <div className="max-w-lg text-left">
              <blockquote className="font-heading text-2xl font-bold leading-[1.2] tracking-tight sm:text-3xl">
                {current.segments.map((segment, idx) => (
                  <span key={idx} className={segment.highlight ? "text-primary" : "text-heading"}>
                    {segment.text}
                  </span>
                ))}
              </blockquote>

              <p className="mt-6 font-subheading text-sm font-bold text-heading">{current.name}</p>
              <p className="mt-0.5 font-body text-xs font-medium text-text">{current.role}</p>
              {current.mark.toLowerCase() === "enomotia" ? (
                <p className="mt-2">
                  <a
                    href={ENOMOTIA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm font-heading text-2xl font-extrabold lowercase tracking-tight text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {current.mark}
                  </a>
                </p>
              ) : (
                <p className="mt-2 font-heading text-2xl font-extrabold lowercase tracking-tight text-heading">
                  {current.mark}
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Minimalist 4-dot slide indicator */}
        <div
          role="tablist"
          aria-label="Select club voice"
          className="mt-14 flex items-center justify-center gap-2"
        >
          {CLUB_VOICES.map((voice, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={voice.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show quote from ${voice.name}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive ? "w-6 bg-primary" : "w-2 bg-heading/30 hover:bg-primary/70"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
