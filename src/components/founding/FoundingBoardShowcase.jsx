"use client";

import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { FOUNDING_TEAM_DATA } from "@/data/foundingTeam";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function FounderDossierContent({ member }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
          SEAT {member.index} / 07
        </span>
        <span
          className={cn(
            "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
            member.isTba ? "bg-background/80 text-text" : "bg-primary text-on-primary",
          )}
        >
          {member.wing ?? member.category}
        </span>
      </div>

      <h3 className="mt-3 font-subheading text-2xl font-extrabold leading-tight text-heading sm:text-[1.75rem]">
        {member.name}
      </h3>

      <p className="mt-1 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-primary">
        <EnomotiaText text={member.role} />
      </p>

      {member.desk || member.status ? (
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {member.desk ? (
            <div className="rounded-[6px] bg-background/80 px-3 py-2">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                Desk Scope
              </p>
              <p className="mt-0.5 font-body text-xs font-semibold text-heading">{member.desk}</p>
            </div>
          ) : null}
          {member.status ? (
            <div className="rounded-[6px] bg-background/80 px-3 py-2">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                Seat Status
              </p>
              <p className="mt-0.5 font-body text-xs font-semibold text-heading">
                {member.status}
                {member.tenure ? ` • ${member.tenure}` : ""}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mt-5">
        <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-heading/85">
          {member.focus}
        </p>
        <p className="mt-2 font-body text-sm leading-relaxed text-text">
          <EnomotiaText text={member.bio} />
        </p>
      </div>

      {member.mandates?.length ? (
        <div className="mt-5">
          <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Core Ownership
          </p>
          <ul className="mt-2.5 space-y-2 font-body text-xs leading-relaxed text-heading/90 sm:text-sm">
            {member.mandates.map((mandate) => (
              <li key={mandate} className="flex items-start gap-2.5">
                <span className="mt-0.5 font-bold text-primary" aria-hidden="true">
                  +
                </span>
                <span>
                  <EnomotiaText text={mandate} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function FoundingBoardShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const { leaders } = FOUNDING_TEAM_DATA;
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [activeIndex, setActiveIndex] = useState(leaders.members[0].index);
  const tabRefs = useRef([]);

  const visibleMembers =
    activeCategory === "ALL"
      ? leaders.members
      : leaders.members.filter((member) => member.category === activeCategory);

  const currentMember =
    visibleMembers.find((member) => member.index === activeIndex) ?? visibleMembers[0];

  const currentPos = currentMember
    ? visibleMembers.findIndex((member) => member.index === currentMember.index)
    : 0;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const nextList =
      category === "ALL"
        ? leaders.members
        : leaders.members.filter((member) => member.category === category);
    if (nextList.length > 0 && !nextList.some((member) => member.index === activeIndex)) {
      setActiveIndex(nextList[0].index);
    }
  };

  const handleTabKeyDown = (event, idx) => {
    const categories = leaders.categories;
    let nextIdx = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % categories.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + categories.length) % categories.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = categories.length - 1;
    if (nextIdx === null) return;
    event.preventDefault();
    handleCategoryChange(categories[nextIdx]);
    tabRefs.current[nextIdx]?.focus();
  };

  const handleStep = (direction) => {
    if (visibleMembers.length === 0) return;
    const nextPos = (currentPos + direction + visibleMembers.length) % visibleMembers.length;
    setActiveIndex(visibleMembers[nextPos].index);
  };

  if (!currentMember) {
    return null;
  }

  return (
    <section id="founders-board" className="scroll-mt-24 bg-background py-24 md:py-32">
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Header + Crisp Category Filter Tabs */}
        <RevealBlock className="flex flex-col justify-between gap-8 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {leaders.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
              {leaders.title}
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              {leaders.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter founding team by seat status"
            className="flex flex-wrap items-center gap-2"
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
                    "cursor-pointer whitespace-nowrap rounded-full px-4 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    isSelected
                      ? "bg-primary text-on-primary"
                      : "bg-section text-heading hover:bg-surface hover:text-primary",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Master-Detail Asymmetric 12-Column Split */}
        <div className="mt-2 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Rail: Clickable 7-Seat Cards */}
          <div className="space-y-3 lg:col-span-7">
            {visibleMembers.map((member) => {
              const isSelected = currentMember.index === member.index;

              return (
                <div key={member.index}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(member.index)}
                    aria-expanded={isSelected}
                    className={cn(
                      "group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[6px] px-5 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      isSelected ? "bg-surface" : "bg-section hover:bg-surface/65",
                    )}
                  >
                    <div className="grid flex-1 grid-cols-[2.75rem_1fr] items-baseline gap-4 sm:grid-cols-[3.5rem_1fr]">
                      <span
                        className={cn(
                          "font-sports text-3xl leading-none tracking-wider transition-colors sm:text-4xl",
                          isSelected ? "text-primary" : "text-primary/65 group-hover:text-primary",
                        )}
                      >
                        {member.index}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3
                            className={cn(
                              "font-subheading text-xl font-bold sm:text-2xl",
                              member.isTba ? "text-heading/70" : "text-heading",
                            )}
                          >
                            {member.name}
                          </h3>
                          {member.badge ? (
                            <span
                              className={cn(
                                "rounded-[6px] px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                                member.isTba
                                  ? "bg-background/80 text-text"
                                  : "bg-primary text-on-primary",
                              )}
                            >
                              {member.badge}
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1.5 font-subheading text-xs font-semibold uppercase tracking-[0.14em] text-text">
                          {member.role}
                        </p>

                        {member.desk ? (
                          <p className="mt-1.5 font-body text-xs text-heading/80">
                            {member.wing} • {member.desk}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <span className="shrink-0 text-primary">
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className={cn(
                          "hidden transition-transform duration-200 lg:block",
                          isSelected
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-1 opacity-45 group-hover:translate-x-0 group-hover:opacity-100",
                        )}
                      />
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={cn(
                          "transition-transform duration-200 lg:hidden",
                          isSelected ? "rotate-180" : "",
                        )}
                      />
                    </span>
                  </button>

                  {/* Mobile / Tablet Inline Disclosure Card */}
                  {isSelected ? (
                    <div className="mt-2 rounded-[6px] bg-surface/75 p-5 lg:hidden">
                      <FounderDossierContent member={member} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right Rail: Fixed Sticky Active Founder Dossier Card (Desktop, Zero Inner Scrollbar) */}
          <aside
            aria-live="polite"
            className="hidden min-h-[27rem] flex-col justify-between rounded-[6px] bg-surface p-6 lg:sticky lg:top-24 lg:col-span-5 lg:flex xl:p-7"
          >
            {prefersReducedMotion ? (
              <FounderDossierContent member={currentMember} />
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentMember.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FounderDossierContent member={currentMember} />
                </motion.div>
              </AnimatePresence>
            )}

            {/* Sequential Founder Navigation */}
            <div className="mt-7 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous founding seat"
                className="inline-flex cursor-pointer items-center gap-2 rounded-[6px] bg-background px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Prev</span>
              </button>

              <span className="font-sports text-xl tracking-wider text-heading tabular-nums">
                {String(currentPos + 1).padStart(2, "0")} /{" "}
                {String(visibleMembers.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next founding seat"
                className="inline-flex cursor-pointer items-center gap-2 rounded-[6px] bg-background px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Next</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
