"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { SQUAD_DATA } from "@/data/clubPages";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const PORTRAIT_EDGE_MASK_STYLE = {
  maskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  WebkitMaskComposite: "source-in",
};

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

function formatJerseyNumber(number) {
  const value = String(number ?? "").trim();
  if (!value) return "";
  return value.startsWith("#") ? value : `#${value}`;
}

function getTabId(tier) {
  return `players-of-week-tab-${String(tier)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;
}

export function PlayersOfWeekSection() {
  const { playersOfTheWeek } = SQUAD_DATA;
  const prefersReducedMotion = useReducedMotion();
  const tiers = playersOfTheWeek?.tiers ?? ["Main Team", "U19", "U16"];
  const [selectedTier, setSelectedTier] = useState(() => tiers[0] ?? "Main Team");
  const [focusedIndex, setFocusedIndex] = useState(0);
  const tabRefs = useRef([]);

  if (!playersOfTheWeek) {
    return null;
  }

  const activeTier = tiers.includes(selectedTier) ? selectedTier : (tiers[0] ?? "Main Team");
  const tierPlayers = playersOfTheWeek.byTier?.[activeTier] ?? [];
  const safeFocusedIndex =
    tierPlayers.length > 0 ? Math.min(focusedIndex, tierPlayers.length - 1) : 0;
  const focusedPlayer = tierPlayers[safeFocusedIndex] ?? null;

  const handleTierChange = (tier) => {
    setSelectedTier(tier);
    setFocusedIndex(0);
  };

  const handleTabKeyDown = (event, index) => {
    if (tiers.length === 0) return;

    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tiers.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tiers.length) % tiers.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tiers.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    handleTierChange(tiers[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleCyclePlayer = (direction) => {
    if (tierPlayers.length <= 1) return;
    setFocusedIndex((prev) => (prev + direction + tierPlayers.length) % tierPlayers.length);
  };

  return (
    <section
      id="players-of-the-week"
      aria-labelledby="players-of-the-week-heading"
      className="scroll-mt-24 overflow-x-clip bg-section py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Editorial Header + Tier Switcher (Main Team, U19, U16) */}
        <RevealBlock className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {playersOfTheWeek.eyebrow}
            </p>
            <h2
              id="players-of-the-week-heading"
              className="mt-3 font-heading text-4xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl xl:text-[3.5rem]"
            >
              {playersOfTheWeek.title}
            </h2>
            {playersOfTheWeek.subtitle ? (
              <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-text sm:text-lg">
                {playersOfTheWeek.subtitle}
              </p>
            ) : null}
          </div>

          <div
            role="tablist"
            aria-label="Players of the Week squad tiers"
            className="flex flex-wrap items-center gap-2 lg:shrink-0"
          >
            {tiers.map((tier, index) => {
              const isSelected = activeTier === tier;

              return (
                <button
                  key={tier}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={getTabId(tier)}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="players-of-the-week-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleTierChange(tier)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    "cursor-pointer whitespace-nowrap rounded-full px-5 py-2.5 font-subheading text-xs font-extrabold uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm",
                    isSelected
                      ? "bg-primary text-on-primary"
                      : "text-heading/85 hover:bg-surface hover:text-primary",
                  )}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Active Tier 3-Up Open Cutout Showcase — Minimal Stats Only */}
        <div
          id="players-of-the-week-panel"
          role="tabpanel"
          aria-labelledby={getTabId(activeTier)}
          className="mt-12 md:mt-16"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTier}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 gap-y-14 md:grid-cols-3 md:gap-x-8 lg:gap-x-12"
            >
              {tierPlayers.map((player, index) => {
                const isFocused = safeFocusedIndex === index;
                const displayNumber = formatJerseyNumber(player.number);
                const plainNumber = String(player.number ?? "").replace(/^#/, "");
                const playerHref = player.id ? `/squad/${player.id}` : null;

                return (
                  <article
                    key={player.id ?? `${activeTier}-${plainNumber}-${index}`}
                    className="group relative flex flex-col"
                  >
                    {/* Transparent PNG Cutout + Huge Jersey Number Behind */}
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? { opacity: isFocused ? 1 : 0.7 }
                          : {
                              scale: isFocused ? 1.04 : 0.96,
                              y: isFocused ? -6 : 0,
                              opacity: isFocused ? 1 : 0.68,
                            }
                      }
                      transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                      style={{ transformOrigin: "bottom center" }}
                      className="relative min-h-[260px] w-full shrink-0"
                    >
                      <div className="relative aspect-[4/5] min-h-[260px] w-full shrink-0">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-2 z-0 flex select-none justify-center font-sports text-[9.5rem] leading-[0.82] tracking-wider text-primary/15 sm:text-[11rem] lg:text-[12.5rem]"
                        >
                          {displayNumber}
                        </span>

                        {playerHref ? (
                          <Link
                            href={playerHref}
                            tabIndex={-1}
                            aria-label={`View ${player.name} — #${plainNumber} ${player.role}`}
                            className="absolute inset-x-2 bottom-0 top-3 z-10 block focus:outline-none"
                            style={PORTRAIT_EDGE_MASK_STYLE}
                          >
                            {player.image ? (
                              <Image
                                src={player.image}
                                alt={`${player.name} — #${plainNumber} ${player.role}`}
                                fill
                                unoptimized
                                sizes="(max-width: 767px) 88vw, 30vw"
                                className={cn(
                                  "origin-bottom object-contain object-bottom",
                                  !prefersReducedMotion &&
                                    "transition-transform duration-500 ease-out group-hover:scale-[1.03]",
                                )}
                              />
                            ) : null}
                          </Link>
                        ) : (
                          <div
                            className="absolute inset-x-2 bottom-0 top-3 z-10"
                            style={PORTRAIT_EDGE_MASK_STYLE}
                          >
                            {player.image ? (
                              <Image
                                src={player.image}
                                alt={`${player.name} — #${plainNumber} ${player.role}`}
                                fill
                                unoptimized
                                sizes="(max-width: 767px) 88vw, 30vw"
                                className="origin-bottom object-contain object-bottom"
                              />
                            ) : null}
                          </div>
                        )}
                      </div>
                    </motion.div>

                    {/* Minimal Open Stats: Jersey Number, Name/Role, Total Goals, Best Match */}
                    <div
                      className={cn(
                        "relative z-10 flex flex-1 flex-col pt-3 transition-opacity duration-300",
                        isFocused ? "opacity-100" : "opacity-75 group-hover:opacity-100",
                      )}
                    >
                      <h3 className="font-subheading text-2xl font-extrabold leading-tight tracking-tight text-heading sm:text-3xl">
                        {playerHref ? (
                          <Link
                            href={playerHref}
                            className="inline-block text-left transition-colors duration-200 hover:text-primary focus:outline-none focus-visible:text-primary"
                          >
                            {player.name}
                          </Link>
                        ) : (
                          <span>{player.name}</span>
                        )}
                      </h3>

                      <p className="mt-1 font-subheading text-xs font-bold uppercase tracking-[0.15em] text-text">
                        {player.role}
                      </p>

                      <dl className="mt-5 grid grid-cols-2 gap-4">
                        <div>
                          <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                            Total Goals
                          </dt>
                          <dd className="mt-1 font-sports text-4xl leading-none tracking-wide text-primary">
                            {player.totalGoals}
                          </dd>
                        </div>

                        <div>
                          <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                            Best Match
                          </dt>
                          <dd className="mt-1.5 font-body text-xs font-bold leading-snug text-heading sm:text-sm">
                            {player.bestMatch}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Sequential Focus Controls */}
          {tierPlayers.length > 0 ? (
            <div className="mt-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div aria-live="polite" className="min-h-[2rem]">
                <AnimatePresence mode="wait" initial={false}>
                  {focusedPlayer ? (
                    <motion.div
                      key={`${activeTier}-${focusedPlayer.id ?? safeFocusedIndex}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                      className="flex flex-wrap items-baseline gap-x-3 gap-y-1"
                    >
                      <span className="font-sports text-2xl leading-none tracking-wider text-primary">
                        {formatJerseyNumber(focusedPlayer.number)}
                      </span>
                      <span className="font-subheading text-lg font-extrabold text-heading">
                        {focusedPlayer.name}
                      </span>
                      <span className="font-subheading text-xs font-bold uppercase tracking-[0.16em] text-text">
                        {focusedPlayer.bestMatch}
                      </span>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              {tierPlayers.length > 1 ? (
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => handleCyclePlayer(-1)}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:text-primary focus:outline-none focus-visible:text-primary"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  <span className="font-sports text-xl tracking-wider text-text">
                    {String(safeFocusedIndex + 1).padStart(2, "0")} /{" "}
                    {String(tierPlayers.length).padStart(2, "0")}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleCyclePlayer(1)}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:text-primary focus:outline-none focus-visible:text-primary"
                  >
                    <span>Next</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
