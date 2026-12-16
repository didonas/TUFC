"use client";

import { ArrowRight, Calendar, MapPin, Shield, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ROUTES } from "@/constants";
import {
  DIVUP_DERIVED_RECORDS,
  MATCHES_PAGE_DATA,
  SHARED_SEASON_META,
} from "@/data/matches";
import { cn } from "@/lib/utils";

function ClubCrest({ logo, short, name }) {
  if (logo) {
    return (
      <span className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-background p-1.5 sm:h-16 sm:w-16">
        <Image
          src={logo}
          alt={name || short || "Club crest"}
          width={64}
          height={64}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-background font-heading text-xs font-bold tracking-wider text-heading sm:h-16 sm:w-16"
      aria-hidden="true"
    >
      {short || "FC"}
    </span>
  );
}

export function MatchdayHubSection() {
  const { pastGame, nextGame } = MATCHES_PAGE_DATA;
  const { scorecardStats } = DIVUP_DERIVED_RECORDS;
  const [matchView, setMatchView] = useState("result");

  const pointsValue = pastGame ? 3 : 0;
  const targetPoints = SHARED_SEASON_META.promotionTarget || 18;
  const progressPct = Math.min(
    100,
    Math.round((pointsValue / targetPoints) * 100),
  );

  return (
    <section
      aria-label="Matchday Hub and DIVUP5 Season Ladder"
      className="relative z-20 w-full bg-background py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              MATCHDAY &amp; DIVUP5 HUB
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl">
              On the Pitch &amp; Up the Table.
            </h2>
          </div>

          <Link
            href={ROUTES.MATCHES}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-section px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Open Match Center</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 2-Column Interactive Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Interactive Last Result / Next Fixture Card */}
          <div className="flex flex-col justify-between rounded-[6px] bg-section p-5 sm:p-7 lg:col-span-7">
            <div className="space-y-5">
              {/* Switcher Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Switch between last result and next fixture"
                  className="inline-grid grid-cols-2 gap-1 rounded-[6px] bg-background p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={matchView === "result"}
                    onClick={() => setMatchView("result")}
                    className={cn(
                      "cursor-pointer rounded-[4px] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      matchView === "result"
                        ? "bg-primary text-on-primary"
                        : "text-heading/70 hover:bg-surface hover:text-heading",
                    )}
                  >
                    Last Result
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={matchView === "next"}
                    onClick={() => setMatchView("next")}
                    className={cn(
                      "cursor-pointer rounded-[4px] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      matchView === "next"
                        ? "bg-primary text-on-primary"
                        : "text-heading/70 hover:bg-surface hover:text-heading",
                    )}
                  >
                    Next Fixture
                  </button>
                </div>

                {matchView === "result" && pastGame ? (
                  <span className="rounded-[4px] bg-[#EEF6EE] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#1E5631]">
                    Win (+3 PTS)
                  </span>
                ) : nextGame ? (
                  <span className="rounded-[4px] bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-on-primary">
                    Next Match • MD 0{nextGame.matchday}
                  </span>
                ) : null}
              </div>

              {/* Tab 1: Last Result */}
              {matchView === "result" && pastGame ? (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-heading/65">
                    <span>{pastGame.competition}</span>
                    <span aria-hidden="true">•</span>
                    <span>{pastGame.date}</span>
                  </div>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-3 sm:items-center sm:gap-5">
                    <div className="flex flex-col items-center text-center sm:items-end sm:text-right">
                      <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-end sm:gap-3">
                        <span className="order-2 font-heading text-sm font-bold text-heading sm:order-1 sm:text-lg">
                          {pastGame.homeTeam}
                        </span>
                        <div className="order-1 sm:order-2">
                          <ClubCrest
                            logo={pastGame.homeLogo}
                            short={pastGame.homeShort}
                            name={pastGame.homeTeam}
                          />
                        </div>
                      </div>
                      {Array.isArray(pastGame.scorers) && (
                        <div className="mt-2 space-y-0.5 text-xs font-medium text-heading/75">
                          {pastGame.scorers.map((g) => (
                            <p key={`${g.player}-${g.minute}`}>
                              {g.player}{" "}
                              <span className="font-bold text-primary">
                                {g.minute}
                              </span>
                            </p>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-center justify-center rounded-[6px] bg-surface px-4 py-3 text-center sm:px-6">
                      <div className="font-heading text-4xl font-extrabold leading-none tabular-nums text-heading sm:text-5xl">
                        <span className="text-primary">{pastGame.goalsFor}</span>
                        <span className="mx-2 text-2xl text-heading/30">—</span>
                        <span>{pastGame.goalsAgainst}</span>
                      </div>
                      <span className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-heading/70">
                        {pastGame.timing || "FT"}
                      </span>
                    </div>

                    <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                      <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-start sm:gap-3">
                        <ClubCrest
                          logo={pastGame.opponentLogo}
                          short={pastGame.opponentShort}
                          name={pastGame.opponent}
                        />
                        <span className="font-heading text-sm font-bold text-heading sm:text-lg">
                          {pastGame.opponent}
                        </span>
                      </div>
                      {Array.isArray(pastGame.awayScorers) && (
                        <div className="mt-2 space-y-0.5 text-xs font-medium text-heading/75">
                          {pastGame.awayScorers.map((g) => (
                            <p key={`${g.player}-${g.minute}`}>
                              {g.player}{" "}
                              <span className="font-bold text-heading/85">
                                {g.minute}
                              </span>
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : nextGame ? (
                /* Tab 2: Next Fixture */
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-heading/65">
                    <span>{nextGame.competition}</span>
                    <span aria-hidden="true">•</span>
                    <span>{nextGame.date}</span>
                  </div>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-[6px] bg-surface p-4 sm:gap-5 sm:p-5">
                    <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-end sm:gap-3 sm:text-right">
                      <span className="order-2 font-heading text-sm font-bold text-heading sm:order-1 sm:text-lg">
                        {nextGame.homeTeam}
                      </span>
                      <div className="order-1 sm:order-2">
                        <ClubCrest
                          logo={nextGame.homeLogo}
                          short={nextGame.homeShort}
                          name={nextGame.homeTeam}
                        />
                      </div>
                    </div>

                    <div className="text-center">
                      <span className="block font-heading text-2xl font-bold text-heading">
                        VS
                      </span>
                      <span className="mt-1 inline-block rounded-[4px] bg-background px-2.5 py-0.5 text-[11px] font-bold uppercase text-primary">
                        {nextGame.kickoff}
                      </span>
                    </div>

                    <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-start sm:gap-3 sm:text-left">
                      <ClubCrest
                        logo={nextGame.opponentLogo}
                        short={nextGame.opponentShort}
                        name={nextGame.opponent}
                      />
                      <span className="font-heading text-sm font-bold text-heading sm:text-lg">
                        {nextGame.opponent}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    <div className="rounded-[4px] bg-background p-3">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                        Gates Open
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-heading">
                        {nextGame.gatesOpen}
                      </p>
                    </div>
                    <div className="rounded-[4px] bg-background p-3">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                        Warm-Up
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-heading">
                        {nextGame.warmup}
                      </p>
                    </div>
                    <div className="col-span-2 rounded-[4px] bg-background p-3 sm:col-span-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                        Entry Gate
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-heading">
                        {nextGame.entryGate}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[6px] bg-surface px-4 py-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-heading/75">
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {(matchView === "result" ? pastGame?.venue : nextGame?.venue) ||
                  "Chennai Grassroots Complex"}
              </span>

              <Link
                href={ROUTES.MATCHES}
                className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary-hover"
              >
                <span>
                  {matchView === "result"
                    ? "Lineups, Timeline & Stats"
                    : "Match Info & Projected XI"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: DIVUP5 Tracker + 100% Fan-Owned Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* DIVUP5 Ladder Progress Card */}
            <div className="rounded-[6px] bg-section p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  {SHARED_SEASON_META.division} • Season {SHARED_SEASON_META.seasonNumber}
                </span>
                <span className="text-xs font-bold tabular-nums text-primary">
                  {pointsValue} / {targetPoints} PTS
                </span>
              </div>

              <div className="mt-4">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-heading text-lg font-bold text-heading">
                    Promotion Target
                  </p>
                  <span className="text-xs font-semibold text-heading/70">
                    {progressPct}% complete
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-surface">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {scorecardStats.slice(2, 6).map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[4px] bg-background px-3 py-2.5"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-heading/65">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-sports text-2xl leading-none text-heading">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-end">
                <Link
                  href={ROUTES.DIVUP}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary-hover"
                >
                  <span>Full DIVUP Ladder</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* 100% Fan-Owned Action Card */}
            <div className="flex flex-1 flex-col justify-between rounded-[6px] bg-primary p-5 text-on-primary sm:p-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-background/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  100% Fan-Owned Club
                </span>
                <h3 className="font-heading text-xl font-bold leading-snug text-on-primary sm:text-2xl">
                  Vote in live supporter polls or join Year 01 membership.
                </h3>
                <p className="text-xs leading-relaxed text-on-primary/80 sm:text-sm">
                  One member, one equal vote. Drop suggestions, back Player of the Week, and shape
                  matchdays.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <Link
                  href={ROUTES.COMMUNITY}
                  className="inline-flex items-center gap-1.5 rounded-full bg-background px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primary transition-colors hover:bg-section focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Polls</span>
                </Link>
                <Link
                  href={ROUTES.JOIN}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary-hover px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-on-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  <span>Membership Tiers</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
