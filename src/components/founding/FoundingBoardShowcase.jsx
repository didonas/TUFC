"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { FOUNDING_TEAM_DATA } from "@/data/foundingTeam";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const PORTRAIT_FADE_STYLE = {
  maskImage:
    "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.6) 14%, black 34%)",
  WebkitMaskImage:
    "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.6) 14%, black 34%)",
};

export function FoundingBoardShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const {
    snapshotMetrics,
    leaders,
    pillars,
    principles,
    milestones,
    closing,
  } = FOUNDING_TEAM_DATA;

  const [activeCategory, setActiveCategory] = useState("ALL");
  const [activeIndex, setActiveIndex] = useState(leaders.members[0].index);
  const [charterTab, setCharterTab] = useState("wings");
  const tabRefs = useRef([]);

  const visibleMembers =
    activeCategory === "ALL"
      ? leaders.members
      : leaders.members.filter((member) => member.category === activeCategory);

  const currentMember =
    visibleMembers.find((member) => member.index === activeIndex) ??
    visibleMembers[0];

  const currentPos = currentMember
    ? visibleMembers.findIndex((member) => member.index === currentMember.index)
    : 0;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const nextList =
      category === "ALL"
        ? leaders.members
        : leaders.members.filter((member) => member.category === category);
    if (
      nextList.length > 0 &&
      !nextList.some((member) => member.index === activeIndex)
    ) {
      setActiveIndex(nextList[0].index);
    }
  };

  const handleTabKeyDown = (event, idx) => {
    const categories = leaders.categories;
    let nextIdx = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % categories.length;
    else if (event.key === "ArrowLeft")
      nextIdx = (idx - 1 + categories.length) % categories.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = categories.length - 1;
    if (nextIdx === null) return;
    event.preventDefault();
    handleCategoryChange(categories[nextIdx]);
    tabRefs.current[nextIdx]?.focus();
  };

  const handleStep = (direction) => {
    if (visibleMembers.length === 0) return;
    const nextPos =
      (currentPos + direction + visibleMembers.length) % visibleMembers.length;
    setActiveIndex(visibleMembers[nextPos].index);
  };

  if (!currentMember) {
    return null;
  }

  return (
    <div className="rounded-t-[16px] bg-background shadow-[0_-12px_40px_rgba(34,30,30,0.08)]">
      {/* QUICK SNAPSHOT METRICS */}
      <section
        className="pt-10 pb-6 sm:pt-14 sm:pb-8"
        aria-label="Founding Board Snapshot"
      >
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {snapshotMetrics.map((metric) => (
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
                <p className="mt-1.5 font-body text-xs text-heading/70">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 01: SEVEN FOUNDERS MASTER-DETAIL PORTRAIT SHOWCASE */}
      <section
        id="founders-board"
        className="scroll-mt-24 py-6 sm:py-10"
        aria-label="Founding Team Directory"
      >
        <div className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)]">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {leaders.eyebrow}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-heading sm:text-4xl">
                {leaders.title}
              </h2>
              <p className="mt-2 max-w-2xl font-body text-sm text-heading/75">
                {leaders.subtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter founding team by wing"
              className="flex flex-wrap gap-1.5 rounded-[6px] bg-section p-1"
            >
              {leaders.categories.map((category, catIdx) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    ref={(node) => {
                      tabRefs.current[catIdx] = node;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleCategoryChange(category)}
                    onKeyDown={(event) => handleTabKeyDown(event, catIdx)}
                    className={cn(
                      "cursor-pointer whitespace-nowrap rounded-[4px] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      isSelected
                        ? "bg-primary text-on-primary"
                        : "text-heading/70 hover:bg-background hover:text-heading",
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* LEFT: SELECTABLE 7-FOUNDER LIST WITH PORTRAIT THUMBNAILS */}
            <div className="space-y-3 lg:col-span-6">
              {visibleMembers.map((member) => {
                const isSelected = currentMember.index === member.index;

                return (
                  <button
                    key={member.index}
                    type="button"
                    onClick={() => setActiveIndex(member.index)}
                    aria-expanded={isSelected}
                    className={cn(
                      "group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[6px] p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-5",
                      isSelected
                        ? "bg-surface shadow-[0_12px_28px_rgba(102,20,42,0.1)]"
                        : "bg-section hover:bg-surface/75",
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                      <span
                        className={cn(
                          "w-7 shrink-0 font-sports text-2xl leading-none sm:text-3xl",
                          isSelected ? "text-primary" : "text-primary/65",
                        )}
                      >
                        {member.index}
                      </span>

                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-background sm:h-14 sm:w-14">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="56px"
                          className="object-cover object-top"
                        />
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate font-heading text-base font-bold text-heading sm:text-lg">
                            {member.name}
                          </h3>
                          {member.badge ? (
                            <span
                              className={cn(
                                "rounded-[4px] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]",
                                isSelected
                                  ? "bg-primary text-on-primary"
                                  : "bg-background text-primary",
                              )}
                            >
                              {member.badge}
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-0.5 truncate text-xs font-medium text-heading/70">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <span className="hidden shrink-0 rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-heading/70 sm:inline-block">
                      {member.wing}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* RIGHT: STICKY FOUNDER PORTRAIT SPOTLIGHT */}
            <div className="lg:sticky lg:top-24 lg:col-span-6">
              <div className="overflow-hidden rounded-[6px] bg-section p-5 sm:p-7">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentMember.index}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8 }
                    }
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-5"
                  >
                    {/* Top Row + Portrait Banner */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                        SEAT {currentMember.index} / 07
                      </span>
                      <span className="rounded-[4px] bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
                        {currentMember.wing}
                      </span>
                    </div>

                    <div className="relative flex aspect-[16/10] w-full items-end justify-center overflow-hidden rounded-[6px] bg-surface">
                      <div
                        className="relative h-full w-[78%] sm:w-[68%]"
                        style={PORTRAIT_FADE_STYLE}
                      >
                        <Image
                          src={currentMember.image}
                          alt={`${currentMember.name} — ${currentMember.role}`}
                          fill
                          sizes="(max-width: 1024px) 80vw, 480px"
                          className="object-contain object-bottom"
                        />
                      </div>

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-3 font-sports text-5xl leading-none text-primary/25 sm:text-6xl"
                      >
                        #{currentMember.index}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-2xl font-extrabold text-heading sm:text-3xl">
                        {currentMember.name}
                      </h3>
                      <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                        <EnomotiaText text={currentMember.role} />
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <div className="rounded-[4px] bg-background px-3.5 py-2.5">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                          Desk Scope
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-heading">
                          {currentMember.desk}
                        </p>
                      </div>
                      <div className="rounded-[4px] bg-background px-3.5 py-2.5">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                          Seat Status
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-[#1E5631]">
                          {currentMember.status} • {currentMember.tenure}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-heading">
                        {currentMember.focus}
                      </p>
                      <p className="mt-1.5 font-body text-xs leading-relaxed text-heading/80 sm:text-sm">
                        <EnomotiaText text={currentMember.bio} />
                      </p>
                    </div>

                    <ul className="space-y-1.5 rounded-[4px] bg-background p-4 text-xs text-heading/85">
                      {currentMember.mandates.map((mandate) => (
                        <li key={mandate} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>
                            <EnomotiaText text={mandate} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous founder"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] bg-background px-3.5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-heading transition-colors hover:bg-primary hover:text-on-primary"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  <span className="text-xs font-bold tabular-nums text-heading/65">
                    {currentPos + 1} / {visibleMembers.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next founder"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] bg-background px-3.5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-heading transition-colors hover:bg-primary hover:text-on-primary"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: TAMIL HOME CLUB IDENTITY, VOWS & ROADMAP */}
      <section
        className="py-8 sm:py-12"
        aria-label="Tamil Home Club Identity and Vows"
      >
        <div className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                02 / தமிழ் அடையாளம் • Home Club Spirit
              </span>
              <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
                Our Tamil Roots &amp; Vows
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Tamil home club details"
              className="grid w-full grid-cols-3 gap-1.5 rounded-[6px] bg-section p-1 md:w-auto md:min-w-[420px]"
            >
              {[
                { id: "wings", label: "Home Spirit" },
                { id: "standards", label: "Club Vows" },
                { id: "phases", label: "To 2047" },
              ].map((tab) => {
                const selected = charterTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCharterTab(tab.id)}
                    className={cn(
                      "cursor-pointer rounded-[4px] px-3 py-2 text-center text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-xs",
                      selected
                        ? "bg-primary text-on-primary"
                        : "text-heading/70 hover:bg-surface hover:text-heading",
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {charterTab === "wings" && (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {pillars.items.map((pillar) => (
                <article
                  key={pillar.code}
                  className="relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-[6px] bg-section p-5 sm:p-6"
                >
                  {/* Subtle Sikku Kolam Heritage Corner Accent */}
                  <svg
                    viewBox="0 0 64 64"
                    className="pointer-events-none absolute -right-2 -top-2 h-20 w-20 opacity-30"
                    aria-hidden="true"
                  >
                    <circle cx="32" cy="18" r="2.2" fill="#66142A" />
                    <circle cx="18" cy="32" r="2.2" fill="#66142A" />
                    <circle cx="46" cy="32" r="2.2" fill="#66142A" />
                    <circle cx="32" cy="46" r="2.2" fill="#66142A" />
                    <path
                      d="M32 10c10 0 14 10 14 22s-4 22-14 22-14-10-14-22 4-22 14-22zm-22 22c0-10 10-14 22-14s22 4 22 14-10 14-22 14-22-4-22-14z"
                      fill="none"
                      stroke="#CCAE9B"
                      strokeWidth="1.6"
                    />
                  </svg>

                  <div className="relative z-10 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-[4px] bg-primary px-2.5 py-1 text-[11px] font-bold text-on-primary">
                        {pillar.tamilLabel}
                      </span>
                      <span className="rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                        {pillar.tag}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-semibold text-primary">
                      {pillar.leads}
                    </p>
                    <p className="text-xs leading-relaxed text-heading/80 sm:text-sm">
                      <EnomotiaText text={pillar.summary} />
                    </p>
                  </div>

                  <ul className="relative z-10 space-y-1.5 rounded-[4px] bg-background p-3.5 text-xs text-heading/85">
                    {pillar.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-bold text-primary">+</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {charterTab === "standards" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {principles.items.map((item) => (
                <article
                  key={item.code}
                  className="flex flex-col justify-between gap-3 rounded-[6px] bg-section p-5 sm:p-6"
                >
                  <div className="space-y-2">
                    <span className="inline-block rounded-[4px] bg-background px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] text-primary">
                      {item.code}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-heading/80 sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                  <span className="w-fit rounded-[4px] bg-surface px-3 py-1.5 text-[11px] font-bold text-primary">
                    {item.enforcement}
                  </span>
                </article>
              ))}
            </div>
          )}

          {charterTab === "phases" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {milestones.items.map((phase) => (
                <article
                  key={phase.code}
                  className={cn(
                    "flex flex-col justify-between gap-3 rounded-[6px] p-5 sm:p-6",
                    phase.isActive
                      ? "bg-primary text-on-primary"
                      : "bg-section text-heading",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "font-sports text-2xl leading-none",
                          phase.isActive ? "text-accent" : "text-primary",
                        )}
                      >
                        {phase.code}
                      </span>
                      <span
                        className={cn(
                          "rounded-[4px] px-2 py-0.5 text-[10px] font-bold",
                          phase.isActive
                            ? "bg-background/15 text-on-primary"
                            : "bg-background text-primary",
                        )}
                      >
                        {phase.tamilTag}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "rounded-[4px] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]",
                        phase.isActive
                          ? "bg-background/15 text-on-primary"
                          : "bg-background text-heading/75",
                      )}
                    >
                      {phase.status}
                    </span>
                  </div>
                  <h3
                    className={cn(
                      "font-heading text-lg font-bold",
                      phase.isActive ? "text-on-primary" : "text-heading",
                    )}
                  >
                    {phase.title}
                  </h3>
                  <p
                    className={cn(
                      "text-xs leading-relaxed sm:text-sm",
                      phase.isActive ? "text-on-primary/85" : "text-heading/75",
                    )}
                  >
                    <EnomotiaText text={phase.summary} inverted={phase.isActive} />
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 03: COMPACT FOOTER CTA */}
      <section className="pt-4 pb-16 sm:pt-6 sm:pb-20">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[6px] bg-primary p-6 text-on-primary sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                {closing.eyebrow}
              </p>
              <h3 className="font-heading text-xl font-bold text-on-primary sm:text-2xl">
                {closing.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={closing.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-section focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                <span>{closing.primaryCta.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={closing.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-primary-hover px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                <span>{closing.secondaryCta.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
