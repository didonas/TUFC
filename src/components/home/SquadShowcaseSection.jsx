"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HOME_SQUAD_LINEUP } from "@/data/home";
import { cn } from "@/lib/utils";

const FEATURED_CORES = [
  {
    number: "10",
    badge: "MD01 Winner",
    image: "/images/squad/thigh-p1.png",
  },
  {
    number: "09",
    badge: "34' Goal",
    image: "/images/squad/thigh-p2.png",
  },
  {
    number: "07",
    badge: "1 Assist",
    image: "/images/squad/thigh-p3.png",
  },
  {
    number: "04",
    badge: "Captain",
    image: "/images/squad/thigh-away.png",
  },
  {
    number: "01",
    badge: "Goalkeeper",
    image: "/images/squad/thigh-gk.png",
  },
];

const UNIT_TABS = [
  { id: "ALL", label: "All (22)" },
  { id: "FORWARDS", label: "Forwards" },
  { id: "MIDFIELDERS", label: "Midfielders" },
  { id: "DEFENDERS", label: "Defenders" },
  { id: "GOALKEEPERS", label: "Keepers" },
];

export function SquadShowcaseSection() {
  const { ctaHref, players } = HOME_SQUAD_LINEUP;
  const [selectedUnit, setSelectedUnit] = useState("ALL");

  const featuredPlayers = FEATURED_CORES.map((spec) => {
    const match = players.find((p) => p.number === spec.number) ?? players[0];
    return {
      ...match,
      badge: spec.badge,
      image: spec.image,
    };
  });

  const filteredRoster =
    selectedUnit === "ALL"
      ? players
      : players.filter((p) => p.unit === selectedUnit);

  return (
    <section
      aria-label="United Thamizhagam FC First Team Squad"
      className="relative z-20 w-full bg-background py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] space-y-8 px-[var(--section-padding-x)]">
        {/* Clean Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              04 / First Team • DIVUP5
            </span>
            <h2 className="mt-2 font-heading text-4xl font-extrabold lowercase leading-none tracking-tight text-heading sm:text-5xl md:text-6xl">
              squad
            </h2>
          </div>

          <Link
            href={ctaHref}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Explore Full Squad</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 5 Unique First-Team Player Cutout Cards (Zero Repeated Clones) */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {featuredPlayers.map((player) => (
            <Link
              key={player.number}
              href={ctaHref}
              className="group flex flex-col justify-between overflow-hidden rounded-[6px] bg-section p-3.5 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sports text-2xl leading-none text-primary">
                    #{player.number}
                  </span>
                  <span className="rounded-[4px] bg-background px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-heading/75">
                    {player.badge}
                  </span>
                </div>

                <div className="relative mt-2 aspect-[560/680] w-full overflow-hidden">
                  <div
                    className="relative h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
                    style={{
                      maskImage:
                        "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.5) 14%, black 34%)",
                      WebkitMaskImage:
                        "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.5) 14%, black 34%)",
                    }}
                  >
                    <Image
                      src={player.image}
                      alt={`${player.name} — #${player.number} ${player.position}`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 240px"
                      className="object-contain object-bottom"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-2 space-y-0.5 pt-1 text-center">
                <p className="truncate font-heading text-sm font-bold text-heading transition-colors group-hover:text-primary sm:text-base">
                  {player.name}
                </p>
                <p className="truncate text-[11px] font-semibold text-heading/65">
                  {player.position}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Full 22-Man Squad Quick Unit Browser */}
        <div className="space-y-4 rounded-[6px] bg-section p-4 sm:p-6">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                22-Player First Team Roster
              </span>
              <span className="rounded-[4px] bg-background px-2 py-0.5 text-[10px] font-bold uppercase text-heading/70">
                4-3-3 Shape
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filter home squad roster by unit"
              className="flex flex-wrap gap-1.5 rounded-[6px] bg-background p-1"
            >
              {UNIT_TABS.map((tab) => {
                const active = selectedUnit === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedUnit(tab.id)}
                    className={cn(
                      "cursor-pointer rounded-[4px] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      active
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

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredRoster.map((player) => (
              <Link
                key={player.number}
                href={ctaHref}
                className="flex items-center justify-between gap-2 rounded-[4px] bg-background px-3 py-2.5 transition-colors hover:bg-surface"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="w-6 shrink-0 font-sports text-lg leading-none text-primary">
                    {player.number}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-heading">
                      {player.name}
                    </p>
                    <p className="truncate text-[10px] font-medium text-heading/65">
                      {player.position}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
