"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { ArrowRight, Calendar, Clock, MapPin, Shield, Trophy, X } from "lucide-react";

const LOWER_IS_BETTER_STATS = new Set([
  "Fouls",
  "Yellow cards",
  "Red cards",
  "Offsides",
]);

function formatMatchday(matchday) {
  if (typeof matchday === "number") {
    return `MD ${String(matchday).padStart(2, "0")}`;
  }
  return String(matchday || "");
}

function TeamCrest({ logo, short, name, size = "md" }) {
  const sizeMap = {
    xl: "h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 p-2",
    lg: "h-12 w-12 sm:h-14 sm:w-14 p-1.5",
    md: "h-9 w-9 p-1",
    sm: "h-7 w-7 p-1",
  };
  const textMap = {
    xl: "text-base sm:text-lg",
    lg: "text-xs sm:text-sm",
    md: "text-[10px]",
    sm: "text-[9px]",
  };

  if (logo) {
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-background ${sizeMap[size] || sizeMap.md}`}
      >
        <Image
          src={logo}
          alt={name || short || "Club crest"}
          width={96}
          height={96}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-surface font-heading font-bold tracking-wider text-heading ${sizeMap[size] || sizeMap.md} ${textMap[size] || textMap.md}`}
      aria-hidden="true"
    >
      {short || "FC"}
    </span>
  );
}

function PlayerPortrait({ image, number, name, size = "md" }) {
  const sizeClass = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  if (image) {
    return (
      <span
        className={`relative inline-flex ${sizeClass} shrink-0 overflow-hidden rounded-full bg-surface`}
      >
        <Image
          src={image}
          alt={name || "Player"}
          fill
          sizes="48px"
          className="object-cover object-top"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex ${sizeClass} shrink-0 items-center justify-center rounded-full bg-surface text-xs font-bold tabular-nums text-heading`}
      aria-hidden="true"
    >
      {number ?? "•"}
    </span>
  );
}

function GoalScorersColumn({ scorers = [], align = "left" }) {
  if (!Array.isArray(scorers) || scorers.length === 0) return null;

  return (
    <ul
      className={`mt-2 flex flex-col gap-1 text-xs font-medium text-heading/80 sm:text-sm ${
        align === "right" ? "items-center sm:items-end" : "items-center sm:items-start"
      }`}
    >
      {scorers.map((goal, idx) => (
        <li
          key={`${goal.player}-${goal.minute}-${idx}`}
          className="inline-flex items-center gap-1.5"
        >
          <span className="font-semibold text-heading">{goal.player}</span>
          <span className="rounded-[4px] bg-surface px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-primary">
            {goal.minute}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function MatchesHeroSpotlight({ pastGame, onOpenDetails }) {
  if (!pastGame) return null;

  return (
    <div className="w-full rounded-[6px] bg-section p-5 sm:p-8 lg:p-10">
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2 font-semibold tracking-[0.12em] uppercase text-heading/70">
          <span className="rounded-[4px] bg-primary px-2.5 py-1 text-[11px] font-bold text-on-primary">
            Last Result
          </span>
          <span>{pastGame.competition}</span>
          <span aria-hidden="true">•</span>
          <span>{pastGame.date}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden items-center gap-1.5 text-xs font-medium text-heading/70 sm:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {pastGame.venue}
          </span>
          <span className="rounded-[4px] bg-[#EEF6EE] px-2.5 py-1 text-[11px] font-bold tracking-[0.1em] uppercase text-[#1E5631]">
            Win (+3 PTS)
          </span>
        </div>
      </div>

      {/* Big Crest Scoreboard + Scorers */}
      <div className="my-6 grid grid-cols-1 items-center gap-6 sm:my-8 sm:grid-cols-[1fr_auto_1fr] sm:gap-8 lg:gap-12">
        {/* Home Team + Big Crest + Goal Scorers */}
        <div className="flex flex-col items-center text-center sm:items-end sm:text-right">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-end sm:gap-5">
            <div className="order-2 sm:order-1">
              <p className="font-heading text-lg font-bold tracking-tight text-heading sm:text-2xl lg:text-3xl">
                {pastGame.homeTeam}
              </p>
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                Home • {pastGame.homeShort}
              </span>
            </div>
            <div className="order-1 sm:order-2">
              <TeamCrest
                logo={pastGame.homeLogo}
                short={pastGame.homeShort}
                name={pastGame.homeTeam}
                size="xl"
              />
            </div>
          </div>

          <GoalScorersColumn scorers={pastGame.scorers} align="right" />
        </div>

        {/* Center Big Score */}
        <div className="mx-auto flex flex-col items-center justify-center rounded-[6px] bg-surface px-7 py-4 text-center sm:px-9 sm:py-5">
          <div className="font-heading text-5xl font-extrabold leading-none tabular-nums text-heading sm:text-6xl lg:text-7xl">
            <span className="text-primary">{pastGame.goalsFor}</span>
            <span className="mx-2.5 text-3xl text-heading/30 sm:text-4xl">—</span>
            <span>{pastGame.goalsAgainst}</span>
          </div>
          <span className="mt-2 rounded-[4px] bg-background px-2.5 py-0.5 text-[11px] font-bold tracking-[0.18em] uppercase text-heading/75">
            {pastGame.timing || "FT"}
          </span>
        </div>

        {/* Away Team + Big Crest + Goal Scorers */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-start sm:gap-5">
            <TeamCrest
              logo={pastGame.opponentLogo}
              short={pastGame.opponentShort}
              name={pastGame.opponent}
              size="xl"
            />
            <div>
              <p className="font-heading text-lg font-bold tracking-tight text-heading sm:text-2xl lg:text-3xl">
                {pastGame.opponent}
              </p>
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-heading/65">
                Away • {pastGame.opponentShort}
              </span>
            </div>
          </div>

          <GoalScorersColumn scorers={pastGame.awayScorers} align="left" />
        </div>
      </div>

      {/* Bottom Action Bar */}
      {onOpenDetails && (
        <div className="flex flex-col items-center justify-between gap-3 rounded-[6px] bg-surface px-4 py-3 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs font-medium text-heading/75 sm:hidden">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span>{pastGame.venue}</span>
          </p>
          <span className="hidden text-xs font-semibold tracking-[0.12em] uppercase text-heading/70 sm:inline">
            Match Center
          </span>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => onOpenDetails(pastGame, "timeline")}
              className="rounded-[4px] bg-background px-3.5 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-heading transition-colors hover:bg-secondary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Timeline
            </button>
            <button
              type="button"
              onClick={() => onOpenDetails(pastGame, "lineups")}
              className="rounded-[4px] bg-background px-3.5 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-heading transition-colors hover:bg-secondary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Lineups
            </button>
            <button
              type="button"
              onClick={() => onOpenDetails(pastGame, "stats")}
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-primary px-4 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Stats & Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function PitchSvgLines() {
  return (
    <svg
      viewBox="0 0 400 580"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <rect
        x="10"
        y="10"
        width="380"
        height="560"
        fill="none"
        stroke="rgba(251,247,246,0.32)"
        strokeWidth="2"
      />
      <rect
        x="105"
        y="10"
        width="190"
        height="72"
        fill="none"
        stroke="rgba(251,247,246,0.28)"
        strokeWidth="1.5"
      />
      <rect
        x="150"
        y="10"
        width="100"
        height="26"
        fill="none"
        stroke="rgba(251,247,246,0.25)"
        strokeWidth="1.5"
      />
      <line
        x1="10"
        y1="290"
        x2="390"
        y2="290"
        stroke="rgba(251,247,246,0.32)"
        strokeWidth="1.5"
      />
      <circle
        cx="200"
        cy="290"
        r="44"
        fill="none"
        stroke="rgba(251,247,246,0.28)"
        strokeWidth="1.5"
      />
      <circle cx="200" cy="290" r="3" fill="rgba(251,247,246,0.5)" />
      <rect
        x="105"
        y="498"
        width="190"
        height="72"
        fill="none"
        stroke="rgba(251,247,246,0.28)"
        strokeWidth="1.5"
      />
      <rect
        x="150"
        y="544"
        width="100"
        height="26"
        fill="none"
        stroke="rgba(251,247,246,0.25)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function PitchPlayerNode({ player, isAway = false }) {
  const ratingValue = Number(player.rating);
  const ratingClass =
    !Number.isNaN(ratingValue) && ratingValue >= 7.5
      ? "bg-[#1E5631] text-white"
      : "bg-background text-heading";

  return (
    <div className="flex min-w-0 flex-col items-center gap-1 text-center">
      <div className="relative">
        {player.image ? (
          <span className="relative flex h-10 w-10 overflow-hidden rounded-full bg-surface shadow-sm sm:h-11 sm:w-11">
            <Image
              src={player.image}
              alt={player.name}
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          </span>
        ) : (
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold tabular-nums shadow-sm sm:h-10 sm:w-10 ${
              isAway ? "bg-surface text-heading" : "bg-primary text-on-primary"
            }`}
          >
            {player.number}
          </span>
        )}

        {player.goals > 0 && (
          <span
            className="absolute -right-1.5 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-background px-1 text-[9px] font-bold text-primary shadow-sm"
            title={`${player.goals} Goal`}
          >
            G{player.goals > 1 ? `×${player.goals}` : ""}
          </span>
        )}

        {player.yellow && (
          <span
            className="absolute -left-1 -top-1 inline-block h-3.5 w-2.5 rounded-[2px] bg-[#F5B041] shadow-sm"
            title="Yellow Card"
          />
        )}

        {player.subOut && (
          <span
            className="absolute -bottom-0.5 -right-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[9px] font-bold text-background shadow-sm"
            title="Substituted Off"
          >
            ↓
          </span>
        )}
      </div>

      {player.rating && (
        <span
          className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tabular-nums shadow-xs ${ratingClass}`}
        >
          {player.rating}
        </span>
      )}

      <span className="max-w-[78px] truncate rounded-[3px] bg-secondary/75 px-1.5 py-0.5 text-[10px] font-semibold leading-tight text-white">
        {player.number} {player.short}
      </span>
    </div>
  );
}

function TimelinePanel({ match }) {
  const events = Array.isArray(match.timeline) ? match.timeline : [];

  if (events.length === 0) {
    return (
      <div className="rounded-[6px] bg-section px-5 py-8 text-center text-sm text-heading/70">
        Timeline updates start at kickoff.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {events.map((item, idx) => {
        if (item.type === "Full-Time") {
          return (
            <div
              key={`${item.minute}-${idx}`}
              className="flex flex-col items-center gap-1 py-2 text-center"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-[11px] font-bold tracking-[0.14em] uppercase text-background">
                <Clock className="h-3 w-3" aria-hidden="true" />
                End of Match • {item.minute}
              </span>
              {item.detail && (
                <span className="text-xs font-medium text-heading/70">
                  {item.detail}
                </span>
              )}
            </div>
          );
        }

        if (item.type === "Goal") {
          const isHome = item.team === "home" || item.team === "UTFC";
          return (
            <div
              key={`${item.minute}-${idx}`}
              className="overflow-hidden rounded-[6px] bg-section"
            >
              <div
                className={`flex items-center justify-between px-4 py-2.5 ${
                  isHome ? "bg-primary text-on-primary" : "bg-secondary text-background"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Goal • {item.minute}</span>
                </div>
                {item.scoreAtEvent && (
                  <span className="rounded-[4px] bg-background/15 px-2.5 py-0.5 text-xs font-bold tabular-nums">
                    {match.homeShort} {item.scoreAtEvent} {match.opponentShort}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-bold text-heading">
                    {item.player || (isHome ? match.homeTeam : match.opponent)}
                  </p>
                  <p className="text-xs text-heading/70">
                    {isHome ? match.homeTeam : match.opponent}
                    {item.playerNumber ? ` • ${item.playerNumber}` : ""}
                    {item.detail ? ` — ${item.detail}` : ""}
                  </p>
                </div>

                <PlayerPortrait
                  image={item.playerImage}
                  number={item.playerNumber}
                  name={item.player}
                />
              </div>
            </div>
          );
        }

        if (item.type === "Yellow Card") {
          return (
            <div
              key={`${item.minute}-${idx}`}
              className="flex items-center justify-between gap-4 rounded-[6px] bg-section px-4 py-3.5"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-3.5 w-2.5 rounded-[2px] bg-[#E5A93C]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#9A5B13]">
                    Yellow Card • {item.minute}
                  </span>
                </div>
                <p className="text-sm font-bold text-heading">
                  {item.player}{" "}
                  {item.playerNumber ? (
                    <span className="text-xs font-semibold text-heading/65">
                      {item.playerNumber}
                    </span>
                  ) : null}
                </p>
                {item.detail && (
                  <p className="text-xs text-heading/70">{item.detail}</p>
                )}
              </div>

              <PlayerPortrait
                image={item.playerImage}
                number={item.playerNumber}
                name={item.player}
              />
            </div>
          );
        }

        if (item.type === "Substitution") {
          return (
            <div
              key={`${item.minute}-${idx}`}
              className="space-y-2.5 rounded-[6px] bg-section px-4 py-3.5"
            >
              <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.14em] uppercase text-heading/65">
                <span>Substitution</span>
                <span className="tabular-nums">{item.minute}</span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="flex items-center gap-2 rounded-[4px] bg-surface px-3 py-2">
                  <span className="rounded-[3px] bg-[#EEF6EE] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#1E5631]">
                    IN ↑
                  </span>
                  <span className="text-xs font-bold text-heading">
                    {item.playerIn}
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-[4px] bg-surface px-3 py-2">
                  <span className="rounded-[3px] bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold uppercase text-primary">
                    OUT ↓
                  </span>
                  <span className="text-xs font-bold text-heading">
                    {item.playerOut}
                  </span>
                </div>
              </div>

              {item.detail && (
                <p className="text-xs text-heading/70">{item.detail}</p>
              )}
            </div>
          );
        }

        return (
          <div
            key={`${item.minute}-${idx}`}
            className="flex items-center justify-between gap-4 rounded-[6px] bg-section px-4 py-3"
          >
            <span className="text-xs font-semibold text-heading">
              {item.detail}
            </span>
            <span className="shrink-0 rounded-[4px] bg-surface px-2 py-0.5 text-[11px] font-bold tabular-nums text-heading/70">
              {item.minute}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function LineupsPanel({ match }) {
  const lineups = match.lineups;
  if (!lineups) return null;

  const homeRows = Array.isArray(lineups.homeRows) ? lineups.homeRows : [];
  const awayRows = Array.isArray(lineups.awayRows) ? lineups.awayRows : [];
  const hasAwayPitch = awayRows.length > 0;
  const homeBench = Array.isArray(lineups.homeBench) ? lineups.homeBench : [];
  const awayBench = Array.isArray(lineups.awayBench) ? lineups.awayBench : [];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[6px] bg-[#2F6A41] text-white">
        <div className="flex items-center justify-between bg-[#255534] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <TeamCrest
              logo={match.homeLogo}
              short={match.homeShort}
              name={match.homeTeam}
              size="sm"
            />
            <span className="text-xs font-bold tracking-[0.06em] uppercase">
              {match.homeTeam}
            </span>
          </div>
          <span className="rounded-[4px] bg-white/15 px-2 py-0.5 text-[11px] font-bold tracking-[0.08em]">
            {lineups.homeFormation}
          </span>
        </div>

        <div className="relative min-h-[420px] px-3 py-5 sm:px-5">
          <PitchSvgLines />

          <div className="relative z-10 flex flex-col gap-5">
            <div className="flex flex-col gap-4">
              {homeRows.map((row, rowIdx) => (
                <div
                  key={`home-row-${rowIdx}`}
                  className="grid justify-items-center gap-2"
                  style={{
                    gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))`,
                  }}
                >
                  {row.map((player) => (
                    <PitchPlayerNode
                      key={`home-${player.number}-${player.short}`}
                      player={player}
                    />
                  ))}
                </div>
              ))}
            </div>

            {hasAwayPitch && (
              <div className="mt-4 flex flex-col gap-4 pt-3">
                {[...awayRows].reverse().map((row, rowIdx) => (
                  <div
                    key={`away-row-${rowIdx}`}
                    className="grid justify-items-center gap-2"
                    style={{
                      gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {row.map((player) => (
                      <PitchPlayerNode
                        key={`away-${player.number}-${player.short}`}
                        player={player}
                        isAway
                      />
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between bg-[#255534] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <TeamCrest
              logo={match.opponentLogo}
              short={match.opponentShort}
              name={match.opponent}
              size="sm"
            />
            <span className="text-xs font-bold tracking-[0.06em] uppercase">
              {match.opponent}
            </span>
          </div>
          <span className="rounded-[4px] bg-white/15 px-2 py-0.5 text-[11px] font-bold tracking-[0.08em]">
            {lineups.awayFormation || "Projected"}
          </span>
        </div>
      </div>

      {(homeBench.length > 0 || awayBench.length > 0) && (
        <div className="rounded-[6px] bg-section p-4">
          <p className="mb-3 text-center text-[11px] font-bold tracking-[0.16em] uppercase text-heading/65">
            Bench
          </p>
          <div
            className={`grid gap-4 ${
              awayBench.length > 0 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {homeBench.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-primary">
                  {match.homeShort}
                </p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {homeBench.map((sub) => (
                    <div
                      key={`hb-${sub.number}`}
                      className="flex items-center justify-between rounded-[4px] bg-surface px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-heading">
                        <span className="mr-1.5 font-bold tabular-nums text-heading/65">
                          {sub.number}
                        </span>
                        {sub.name}
                      </span>
                      <span className="text-[10px] font-bold uppercase text-heading/65">
                        {sub.subIn ? `IN ${sub.subIn}` : sub.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {awayBench.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-heading/65">
                  {match.opponentShort}
                </p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {awayBench.map((sub) => (
                    <div
                      key={`ab-${sub.number}`}
                      className="flex items-center justify-between rounded-[4px] bg-surface px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-heading">
                        <span className="mr-1.5 font-bold tabular-nums text-heading/65">
                          {sub.number}
                        </span>
                        {sub.name}
                      </span>
                      <span className="text-[10px] font-bold uppercase text-heading/65">
                        {sub.subIn ? `IN ${sub.subIn}` : sub.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function TeamStatsPanel({ match }) {
  const stats = Array.isArray(match.teamStats) ? match.teamStats : [];

  if (stats.length === 0) {
    return (
      <div className="rounded-[6px] bg-section px-5 py-8 text-center text-sm text-heading/70">
        Match stats publish after full-time.
      </div>
    );
  }

  return (
    <div className="rounded-[6px] bg-section p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <TeamCrest
            logo={match.homeLogo}
            short={match.homeShort}
            name={match.homeTeam}
            size="sm"
          />
          <span className="text-xs font-bold tracking-[0.12em] uppercase text-heading">
            {match.homeShort}
          </span>
        </div>

        <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-heading/65">
          Team Stats
        </span>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold tracking-[0.12em] uppercase text-heading">
            {match.opponentShort}
          </span>
          <TeamCrest
            logo={match.opponentLogo}
            short={match.opponentShort}
            name={match.opponent}
            size="sm"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        {stats.map((row) => {
          const homeVal = Number(row.homeNum ?? row.home);
          const awayVal = Number(row.awayNum ?? row.away);
          const lowerWins = LOWER_IS_BETTER_STATS.has(row.label);
          const hasComparison =
            !Number.isNaN(homeVal) &&
            !Number.isNaN(awayVal) &&
            homeVal !== awayVal;

          const homeLeads =
            hasComparison && (lowerWins ? homeVal < awayVal : homeVal > awayVal);
          const awayLeads =
            hasComparison && (lowerWins ? awayVal < homeVal : awayVal > homeVal);

          return (
            <div
              key={row.label}
              className="grid grid-cols-[1fr_auto_1fr] items-center rounded-[4px] bg-surface px-3 py-2.5"
            >
              <div className="flex justify-start">
                <span
                  className={`inline-flex min-w-10 items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                    homeLeads
                      ? "bg-primary text-on-primary"
                      : "text-heading/70"
                  }`}
                >
                  {row.home}
                </span>
              </div>

              <span className="px-3 text-center text-xs font-medium text-heading">
                {row.label}
              </span>

              <div className="flex justify-end">
                <span
                  className={`inline-flex min-w-10 items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                    awayLeads
                      ? "bg-secondary text-background"
                      : "text-heading/70"
                  }`}
                >
                  {row.away}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MatchInfoPanel({ match }) {
  const info = Array.isArray(match.matchInfo) ? match.matchInfo : [];

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {info.map((item) => (
        <div key={item.label} className="rounded-[6px] bg-section px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-heading/65">
            {item.label}
          </p>
          <p className="mt-1 text-sm font-semibold text-heading">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

function MatchDetailsModal({ match, initialTab, onClose }) {
  const isCompleted = match.status === "completed";
  const tabs = isCompleted
    ? [
        { id: "timeline", label: "Timeline" },
        { id: "lineups", label: "Lineups" },
        { id: "stats", label: "Stats" },
      ]
    : [
        { id: "lineups", label: "Lineups" },
        { id: "info", label: "Match Info" },
      ];

  const [activeTab, setActiveTab] = useState(
    tabs.some((t) => t.id === initialTab) ? initialTab : tabs[0].id,
  );
  const titleId = useId();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-secondary/65 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[10px] bg-background shadow-2xl sm:rounded-[6px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 bg-surface px-4 pt-4 pb-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <p
              id={titleId}
              className="text-[11px] font-bold tracking-[0.16em] uppercase text-heading/70"
            >
              {match.competition} • {match.date}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close match details"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="my-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:justify-end sm:gap-3 sm:text-right">
              <span className="order-2 text-xs font-bold tracking-[0.06em] uppercase text-heading sm:order-1 sm:text-sm">
                {match.homeTeam}
              </span>
              <div className="order-1 sm:order-2">
                <TeamCrest
                  logo={match.homeLogo}
                  short={match.homeShort}
                  name={match.homeTeam}
                  size="md"
                />
              </div>
            </div>

            <div className="flex flex-col items-center justify-center px-2 text-center">
              {isCompleted ? (
                <>
                  <div className="font-heading text-3xl font-bold leading-none tabular-nums text-heading sm:text-4xl">
                    <span className="text-primary">{match.goalsFor}</span>
                    <span className="mx-1.5 text-xl text-heading/35">—</span>
                    <span>{match.goalsAgainst}</span>
                  </div>
                  <span className="mt-1 rounded-[4px] bg-section px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase text-heading/70">
                    {match.timing || "FT"}
                  </span>
                </>
              ) : (
                <>
                  <span className="font-heading text-xl font-bold leading-none text-heading sm:text-2xl">
                    VS
                  </span>
                  <span className="mt-1 rounded-[4px] bg-section px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase text-primary">
                    {match.kickoff}
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:justify-start sm:gap-3 sm:text-left">
              <TeamCrest
                logo={match.opponentLogo}
                short={match.opponentShort}
                name={match.opponent}
                size="md"
              />
              <span className="text-xs font-bold tracking-[0.06em] uppercase text-heading sm:text-sm">
                {match.opponent}
              </span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Match sections"
            className="grid gap-1.5 rounded-[6px] bg-section p-1"
            style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-[4px] px-3 py-2 text-xs font-bold tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    selected
                      ? "bg-primary text-on-primary"
                      : "text-heading/70 hover:bg-surface hover:text-heading"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {activeTab === "timeline" && <TimelinePanel match={match} />}
          {activeTab === "lineups" && <LineupsPanel match={match} />}
          {activeTab === "stats" && <TeamStatsPanel match={match} />}
          {activeTab === "info" && <MatchInfoPanel match={match} />}
        </div>
      </div>
    </div>
  );
}

export function MatchesHub({
  pastGame = null,
  completedMatches = [],
  upcomingMatches = [],
}) {
  const safeCompleted = Array.isArray(completedMatches) ? completedMatches : [];
  const safeUpcoming = Array.isArray(upcomingMatches) ? upcomingMatches : [];

  const [modalState, setModalState] = useState(null);

  const openMatchDetails = (match, tab = null) => {
    setModalState({
      match,
      tab: tab || (match.status === "completed" ? "timeline" : "lineups"),
    });
  };

  return (
    <div className="bg-background">
      {/* HERO & BIG FEATURED LAST MATCH RESULT */}
      <section className="hero-original-typography pt-4 pb-10 sm:pt-8 sm:pb-12">
        <div className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-6 px-[var(--section-padding-x)] sm:gap-8">
          <h1
            className="w-full select-none text-center font-heading font-semibold lowercase leading-[0.86] tracking-[-0.02em] text-heading"
            style={{ fontSize: "clamp(3.25rem, 11vw, 8.25rem)" }}
          >
            matches
          </h1>

          <MatchesHeroSpotlight
            pastGame={pastGame}
            onOpenDetails={openMatchDetails}
          />
        </div>
      </section>

      {/* COMPLETED & UPCOMING LISTS */}
      <section className="pt-2 pb-16 sm:pt-4 sm:pb-20" aria-label="Match Schedule and Results">
        <div className="mx-auto w-full max-w-[var(--container-max)] space-y-12 px-[var(--section-padding-x)] sm:space-y-14">
          {/* 01 / COMPLETED RESULTS */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                  01 / Results
                </span>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
                  Completed Matches
                </h2>
              </div>
              <span className="rounded-[4px] bg-section px-3 py-1 text-xs font-bold tracking-[0.1em] uppercase text-heading/70">
                {safeCompleted.length} Played
              </span>
            </div>

            <div className="space-y-4">
              {safeCompleted.map((match) => (
                <article
                  key={match.id}
                  className="rounded-[6px] bg-section p-5 transition-colors hover:bg-surface sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2 font-semibold tracking-[0.12em] uppercase text-heading/70">
                      <span className="rounded-[4px] bg-background px-2.5 py-1 text-primary">
                        {formatMatchday(match.matchday)}
                      </span>
                      <span>DIVUP5</span>
                      <span aria-hidden="true">•</span>
                      <span>{match.date}</span>
                    </div>

                    <span className="rounded-[4px] bg-[#EEF6EE] px-2.5 py-1 text-[11px] font-bold tracking-[0.1em] uppercase text-[#1E5631]">
                      Win (+3 PTS)
                    </span>
                  </div>

                  <div className="my-5 grid grid-cols-[1fr_auto_1fr] items-start gap-3 sm:items-center sm:gap-6">
                    <div className="flex flex-col items-center text-center sm:items-end sm:text-right">
                      <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-end sm:gap-3">
                        <span className="order-2 font-heading text-sm font-bold text-heading sm:order-1 sm:text-lg">
                          {match.homeTeam}
                        </span>
                        <div className="order-1 sm:order-2">
                          <TeamCrest
                            logo={match.homeLogo}
                            short={match.homeShort}
                            name={match.homeTeam}
                            size="lg"
                          />
                        </div>
                      </div>
                      <GoalScorersColumn scorers={match.scorers} align="right" />
                    </div>

                    <div className="flex flex-col items-center justify-center rounded-[6px] bg-surface px-4 py-2.5 text-center sm:px-6 sm:py-3">
                      <div className="font-heading text-3xl font-bold leading-none tabular-nums text-heading sm:text-4xl">
                        <span className="text-primary">{match.goalsFor}</span>
                        <span className="mx-2 text-xl text-heading/30">—</span>
                        <span>{match.goalsAgainst}</span>
                      </div>
                      <span className="mt-1.5 text-[10px] font-bold tracking-[0.16em] uppercase text-heading/70">
                        {match.timing || "FT"}
                      </span>
                    </div>

                    <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                      <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-start sm:gap-3">
                        <TeamCrest
                          logo={match.opponentLogo}
                          short={match.opponentShort}
                          name={match.opponent}
                          size="lg"
                        />
                        <span className="font-heading text-sm font-bold text-heading sm:text-lg">
                          {match.opponent}
                        </span>
                      </div>
                      <GoalScorersColumn scorers={match.awayScorers} align="left" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 rounded-[6px] bg-surface p-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-heading/75">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span>{match.venue}</span>
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openMatchDetails(match, "timeline")}
                        className="rounded-[4px] bg-background px-3 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-heading transition-colors hover:bg-secondary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        Timeline
                      </button>
                      <button
                        type="button"
                        onClick={() => openMatchDetails(match, "lineups")}
                        className="rounded-[4px] bg-background px-3 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-heading transition-colors hover:bg-secondary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        Lineups
                      </button>
                      <button
                        type="button"
                        onClick={() => openMatchDetails(match, "stats")}
                        className="inline-flex items-center gap-1.5 rounded-[4px] bg-primary px-3.5 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span>Stats & Details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 02 / UPCOMING FIXTURES */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                  02 / Schedule
                </span>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
                  Upcoming Fixtures
                </h2>
              </div>
              <span className="rounded-[4px] bg-section px-3 py-1 text-xs font-bold tracking-[0.1em] uppercase text-heading/70">
                {safeUpcoming.length} Scheduled
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {safeUpcoming.map((fixture) => (
                <article
                  key={fixture.id}
                  className="flex flex-col justify-between gap-4 rounded-[6px] bg-section p-5 transition-colors hover:bg-surface"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold tracking-[0.14em] uppercase text-primary">
                        {formatMatchday(fixture.matchday)} • DIVUP5
                      </span>
                      {fixture.isNext ? (
                        <span className="rounded-[4px] bg-primary px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase text-on-primary">
                          Next Match
                        </span>
                      ) : (
                        <span className="rounded-[4px] bg-background px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase text-heading/70">
                          Scheduled
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-[6px] bg-surface px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <TeamCrest
                          logo={fixture.homeLogo}
                          short={fixture.homeShort}
                          name={fixture.homeTeam}
                          size="sm"
                        />
                        <span className="font-heading text-sm font-bold text-heading sm:text-base">
                          {fixture.homeShort}
                        </span>
                      </div>

                      <div className="text-center">
                        <span className="block text-[10px] font-bold tracking-[0.16em] uppercase text-heading/65">
                          VS
                        </span>
                        <span className="text-xs font-bold text-primary">
                          {fixture.kickoff}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 text-right">
                        <span className="font-heading text-sm font-bold text-heading sm:text-base">
                          {fixture.opponent}
                        </span>
                        <TeamCrest
                          logo={fixture.opponentLogo}
                          short={fixture.opponentShort}
                          name={fixture.opponent}
                          size="sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-heading/75">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Calendar className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {fixture.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Shield className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {fixture.venue}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openMatchDetails(fixture, "lineups")}
                      className="inline-flex items-center gap-1.5 rounded-[4px] bg-background px-3 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-heading transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <span>Match Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {modalState && (
        <MatchDetailsModal
          key={`${modalState.match.id}-${modalState.tab}`}
          match={modalState.match}
          initialTab={modalState.tab}
          onClose={() => setModalState(null)}
        />
      )}
    </div>
  );
}
