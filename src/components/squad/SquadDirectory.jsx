"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { SQUAD_DATA } from "@/data/clubPages";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const DEFAULT_TIERS = ["Team", "Under19", "Under16"];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const PORTRAIT_EDGE_MASK_STYLE = {
  maskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  WebkitMaskComposite: "source-in",
};

function formatJerseyNumber(number) {
  const value = String(number ?? "").trim();
  if (!value) {
    return "";
  }
  return value.startsWith("#") ? value : `#${value}`;
}

function getTabId(tier) {
  return `squad-directory-tab-${String(tier)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;
}

function getPlayerSlug(player, index) {
  if (player?.id) {
    return String(player.id);
  }
  const slug = String(player?.name ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return slug || `player-${String(player?.number ?? index).replace(/^#/, "")}`;
}

export function SquadDirectory() {
  const roster = SQUAD_DATA.roster;
  const tiers =
    Array.isArray(roster?.tiers) && roster.tiers.length > 0 ? roster.tiers : DEFAULT_TIERS;
  const prefersReducedMotion = useReducedMotion();
  const [selectedTier, setSelectedTier] = useState(() => tiers[0] ?? DEFAULT_TIERS[0]);
  const tabRefs = useRef([]);

  if (!roster) {
    return null;
  }

  const activeTier = tiers.includes(selectedTier) ? selectedTier : (tiers[0] ?? DEFAULT_TIERS[0]);
  const tierPlayers = roster.byTier?.[activeTier] ?? [];

  const handleTabKeyDown = (event, index) => {
    if (tiers.length === 0) {
      return;
    }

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

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    setSelectedTier(tiers[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="mt-10">
      {/* Words-Only Tier Tabs with Clean Typographic Underline */}
      <div
        role="tablist"
        aria-label="Filter squad by team tier"
        className="flex flex-wrap items-center gap-x-8 gap-y-3"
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
              aria-controls="squad-directory-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedTier(tier)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={cn(
                "cursor-pointer rounded-sm bg-transparent p-0 pb-2 font-subheading text-base tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-lg",
                isSelected
                  ? "font-extrabold text-heading underline decoration-primary decoration-2 underline-offset-8"
                  : "font-bold text-heading/80 no-underline hover:text-primary",
              )}
            >
              {tier}
            </button>
          );
        })}
      </div>

      {/* Compact 23-Player Directory — Open Transparent Cutouts With Centered Final Row */}
      <div
        id="squad-directory-panel"
        role="tabpanel"
        aria-labelledby={getTabId(activeTier)}
        className="mt-8"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTier}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, y: -8 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: EASE_EDITORIAL,
            }}
            className="flex flex-wrap justify-center gap-x-4 gap-y-6"
          >
            {tierPlayers.map((player, index) => {
              const playerSlug = getPlayerSlug(player, index);
              const displayNumber = formatJerseyNumber(player.number);
              const plainNumber = String(player.number ?? "").replace(/^#/, "");

              return (
                <Link
                  key={`${activeTier}-${playerSlug}-${index}`}
                  href={`/squad/${playerSlug}`}
                  className="group block w-[calc((100%-1rem-2px)/2)] shrink-0 grow-0 min-w-0 rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-[calc((100%-3rem-2px)/4)] md:w-[calc((100%-5rem-4px)/6)]"
                >
                  <div className="relative aspect-[4/5] w-full pt-3">
                    <div
                      className={cn(
                        "relative h-full w-full origin-bottom",
                        prefersReducedMotion
                          ? ""
                          : "transition-transform duration-300 group-hover:scale-[1.04] group-focus-visible:scale-[1.04]",
                      )}
                      style={PORTRAIT_EDGE_MASK_STYLE}
                    >
                      {player.image ? (
                        <Image
                          src={player.image}
                          alt={`${player.name} — #${plainNumber} ${player.role}`}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 30vw, (max-width: 768px) 22vw, 15vw"
                          className="object-contain object-bottom"
                        />
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-2 min-w-0">
                    <div className="flex min-w-0 items-baseline gap-1.5">
                      <span className="shrink-0 font-sports text-sm leading-none tracking-wider text-primary sm:text-base">
                        {displayNumber}
                      </span>
                      <h3 className="min-w-0 truncate font-subheading text-xs font-bold leading-tight text-heading transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary sm:text-sm">
                        {player.name}
                      </h3>
                    </div>
                    <p className="mt-0.5 truncate font-subheading text-[10px] font-medium uppercase tracking-[0.12em] text-text">
                      {player.role}
                    </p>
                  </div>
                </Link>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
