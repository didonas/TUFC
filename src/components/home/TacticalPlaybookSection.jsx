"use client";

import { ArrowRight, Compass, Crosshair, Eye, Layers } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ROUTES } from "@/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const PLAYERS = [
  {
    number: "01",
    name: "Dinesh Pandiyan",
    short: "Dinesh",
    unit: "GK",
    image: "/images/squad/pro/argentina-emiliano-martinez.png",
  },
  {
    number: "02",
    name: "Gowtham Sekar",
    short: "Gowtham",
    unit: "RB",
    image: "/images/squad/pro/argentina-nahuel-molina.png",
  },
  {
    number: "04",
    name: "Mithun Chakravarthy",
    short: "Mithun (C)",
    unit: "CB",
    image: "/images/squad/pro/argentina-cristian-romero.png",
  },
  {
    number: "05",
    name: "Nithish Babu K.",
    short: "Nithish",
    unit: "CB",
    image: "/images/squad/pro/brazil-marquinhos.png",
  },
  {
    number: "03",
    name: "Saravanan Elango",
    short: "Saravanan",
    unit: "LB",
    image: "/images/squad/pro/brazil-eder-militao.png",
  },
  {
    number: "06",
    name: "Surya Prakash",
    short: "Surya",
    unit: "DM",
    image: "/images/squad/pro/brazil-casemiro.png",
  },
  {
    number: "08",
    name: "Kavin Arasu",
    short: "Kavin",
    unit: "CM",
    image: "/images/squad/pro/argentina-alexis-mac-allister.png",
  },
  {
    number: "10",
    name: "Roshan Dev",
    short: "Roshan",
    unit: "AM",
    image: "/images/squad/pro/argentina-lionel-messi.png",
  },
  {
    number: "07",
    name: "Yuvan Shankar",
    short: "Yuvan",
    unit: "RW",
    image: "/images/squad/pro/brazil-rodrygo.png",
  },
  {
    number: "11",
    name: "Deepak Varma",
    short: "Deepak",
    unit: "LW",
    image: "/images/squad/pro/brazil-vinicius-jr.png",
  },
  {
    number: "09",
    name: "Vikramaditya S.",
    short: "Vikram",
    unit: "ST",
    image: "/images/squad/pro/argentina-julian-alvarez.png",
  },
];

const PHASES = [
  {
    id: "press",
    code: "01",
    name: "High Press",
    shape: "4-3-3 Trap",
    headline: "Squeeze Touchline Traps From Kickoff",
    summary:
      "Front three arc pressing runs to cut back-passes while #10 Roshan Dev shadows the opponent holding midfielder.",
    trigger: "Touchline backward pass triggers 3-second swarm",
    positions: {
      "01": { x: 50, y: 88, duty: "High sweeping line at edge of penalty arc." },
      "03": { x: 18, y: 66, duty: "Steps up aggressively to pin opposing right winger." },
      "05": { x: 38, y: 70, duty: "Tracks long diagonal balls behind the left channel." },
      "04": { x: 62, y: 70, duty: "Organizes offside line across halfway circle." },
      "02": { x: 82, y: 66, duty: "Locks opposing left flank touchline." },
      "06": { x: 50, y: 54, duty: "Screens central vertical passes into striker." },
      "08": { x: 32, y: 42, duty: "Jumps onto ball-side #8 immediately on first touch." },
      "10": { x: 66, y: 40, duty: "Covers opposing pivot to force wide clearance." },
      "11": { x: 20, y: 24, duty: "Bends run outside-in to block fullback escape." },
      "09": { x: 50, y: 17, duty: "Presses goalkeeper to split pitch in half." },
      "07": { x: 80, y: 24, duty: "Stalks back-post switch and intercepts lofted passes." },
    },
    lanes: [
      { x1: 50, y1: 17, x2: 34, y2: 24 },
      { x1: 20, y1: 24, x2: 32, y2: 42 },
      { x1: 66, y1: 40, x2: 50, y2: 54 },
    ],
  },
  {
    id: "buildup",
    code: "02",
    name: "In Possession",
    shape: "3-2-5 Attack",
    headline: "Overload Half-Spaces & Stretch the Width",
    summary:
      "Left back tucks inside to form a back three, releasing wingers onto both sidelines while #10 & #08 attack inside pockets.",
    trigger: "Keeper + 2 CB split opens central double-pivot",
    positions: {
      "01": { x: 50, y: 90, duty: "Acts as extra distributor to bypass first press line." },
      "03": { x: 26, y: 72, duty: "Forms left stopper in a composed back three." },
      "05": { x: 50, y: 75, duty: "Central anchor controlling tempo under pressure." },
      "04": { x: 74, y: 72, duty: "Punches crisp line-breaking passes into right half-space." },
      "06": { x: 40, y: 56, duty: "Deep metronome offering constant 45-degree support angle." },
      "02": { x: 60, y: 56, duty: "Inverts beside #06 to guard central counter-attacks." },
      "11": { x: 12, y: 27, duty: "Holds left touchline chalk to isolate fullback 1v1." },
      "08": { x: 35, y: 29, duty: "Arrives late in left half-space channel for cutbacks." },
      "09": { x: 50, y: 15, duty: "Pins both center-backs deep to open pocket space." },
      "10": { x: 65, y: 28, duty: "Receives between lines on half-turn to thread killer passes." },
      "07": { x: 88, y: 27, duty: "Hugs right touchline before whipping left-foot crosses." },
    },
    lanes: [
      { x1: 50, y1: 90, x2: 74, y2: 72 },
      { x1: 74, y1: 72, x2: 65, y2: 28 },
      { x1: 65, y1: 28, x2: 50, y2: 15 },
      { x1: 40, y1: 56, x2: 12, y2: 27 },
    ],
  },
  {
    id: "compact",
    code: "03",
    name: "Rest Defense",
    shape: "4-4-2 Shield",
    headline: "Protect the Box & Spring Direct Counters",
    summary:
      "When protecting a lead, midfield narrows into two disciplined banks of four while #09 & #10 stay ready on the shoulder.",
    trigger: "Ball crosses halfway -> compact 25-meter block",
    positions: {
      "01": { x: 50, y: 90, duty: "Commands six-yard box and sweeps crosses cleanly." },
      "03": { x: 20, y: 74, duty: "Tucks tight to guard near-post back-door runs." },
      "05": { x: 40, y: 76, duty: "Wins first aerial contact inside penalty area." },
      "04": { x: 60, y: 76, duty: "Leads defensive line voice and second-ball clearances." },
      "02": { x: 80, y: 74, duty: "Shows wide attacker toward touchline away from goal." },
      "11": { x: 22, y: 54, duty: "Drops to double up on flank before sprinting on turnover." },
      "06": { x: 41, y: 56, duty: "Blocks shooting lane at top of the D." },
      "08": { x: 59, y: 56, duty: "Tracks opposing midfield runners into the box." },
      "07": { x: 78, y: 54, duty: "Shuts down wide half-space combination angles." },
      "10": { x: 58, y: 36, duty: "Poised as first vertical outlet once ball is won." },
      "09": { x: 42, y: 32, duty: "Splits center-backs ready to race into space." },
    },
    lanes: [
      { x1: 41, y1: 56, x2: 58, y2: 36 },
      { x1: 58, y1: 36, x2: 42, y2: 32 },
    ],
  },
];

export function TacticalPlaybookSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activePhaseId, setActivePhaseId] = useState("press");
  const [selectedNumber, setSelectedNumber] = useState("10");
  const [showLanes, setShowLanes] = useState(true);

  const activePhase =
    PHASES.find((phase) => phase.id === activePhaseId) ?? PHASES[0];
  const selectedPlayer =
    PLAYERS.find((p) => p.number === selectedNumber) ?? PLAYERS[7];
  const activeRoleNote = activePhase.positions[selectedPlayer.number];

  return (
    <section
      aria-label="Interactive UTFC Tactical Playbook"
      className="relative z-20 w-full bg-background py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] space-y-8 px-[var(--section-padding-x)]">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              INTERACTIVE PLAYBOOK • HOW UTFC PLAYS
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl">
              Tap a Phase. Watch the XI Shift.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowLanes((prev) => !prev)}
              aria-pressed={showLanes}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                showLanes
                  ? "bg-secondary text-background"
                  : "bg-section text-heading hover:bg-surface",
              )}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showLanes ? "Passing Lanes On" : "Show Lanes"}</span>
            </button>

            <Link
              href={ROUTES.SQUAD}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Full Squad</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Interactive Board */}
        <div className="grid grid-cols-1 gap-6 rounded-[6px] bg-section p-4 sm:p-6 lg:grid-cols-12 lg:p-8">
          {/* Left: Live Animated 2D Pitch */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-[#245937] sm:aspect-[16/13]">
              {/* Crisp Pitch Markings SVG */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="3"
                  width="94"
                  height="94"
                  fill="none"
                  stroke="rgba(251,247,246,0.32)"
                  strokeWidth="0.5"
                />
                {/* Attacking Penalty Box */}
                <rect
                  x="26"
                  y="3"
                  width="48"
                  height="15"
                  fill="none"
                  stroke="rgba(251,247,246,0.28)"
                  strokeWidth="0.45"
                />
                <rect
                  x="38"
                  y="3"
                  width="24"
                  height="6"
                  fill="none"
                  stroke="rgba(251,247,246,0.24)"
                  strokeWidth="0.45"
                />
                {/* Halfway Line & Center Circle */}
                <line
                  x1="3"
                  y1="50"
                  x2="97"
                  y2="50"
                  stroke="rgba(251,247,246,0.32)"
                  strokeWidth="0.45"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="10"
                  fill="none"
                  stroke="rgba(251,247,246,0.26)"
                  strokeWidth="0.45"
                />
                {/* Own Penalty Box */}
                <rect
                  x="26"
                  y="82"
                  width="48"
                  height="15"
                  fill="none"
                  stroke="rgba(251,247,246,0.28)"
                  strokeWidth="0.45"
                />
                <rect
                  x="38"
                  y="91"
                  width="24"
                  height="6"
                  fill="none"
                  stroke="rgba(251,247,246,0.24)"
                  strokeWidth="0.45"
                />

                {/* Passing & Pressing Lanes Overlay */}
                {showLanes &&
                  activePhase.lanes.map((lane, idx) => (
                    <line
                      key={`${activePhase.id}-lane-${idx}`}
                      x1={lane.x1}
                      y1={lane.y1}
                      x2={lane.x2}
                      y2={lane.y2}
                      stroke="rgba(204, 174, 155, 0.85)"
                      strokeWidth="0.7"
                      strokeDasharray="1.8 1.4"
                    />
                  ))}
              </svg>

              {/* Live Formation Pill */}
              <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2 rounded-[4px] bg-secondary/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-background backdrop-blur-xs">
                <Layers className="h-3 w-3 text-accent" aria-hidden="true" />
                <span>{activePhase.shape}</span>
              </div>

              <div className="pointer-events-none absolute right-3 top-3 z-10 rounded-[4px] bg-secondary/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-accent">
                Attacking Direction ↑
              </div>

              {/* Animated 11 Player Nodes */}
              {PLAYERS.map((player) => {
                const coords = activePhase.positions[player.number];
                const isSelected = selectedNumber === player.number;
                const isGk = player.unit === "GK";

                return (
                  <motion.button
                    key={player.number}
                    type="button"
                    onClick={() => setSelectedNumber(player.number)}
                    aria-label={`Inspect #${player.number} ${player.name} (${player.unit})`}
                    aria-pressed={isSelected}
                    animate={{
                      left: `${coords.x}%`,
                      top: `${coords.y}%`,
                      scale: isSelected ? 1.15 : 1,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 210, damping: 24 }
                    }
                    className={cn(
                      "absolute z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background",
                      isSelected && "z-30",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold tabular-nums shadow-md transition-colors sm:h-10 sm:w-10",
                        isSelected
                          ? "bg-accent text-heading ring-2 ring-background"
                          : isGk
                            ? "bg-secondary text-background"
                            : "bg-primary text-on-primary hover:bg-primary-hover",
                      )}
                    >
                      {player.number}
                    </span>
                    <span
                      className={cn(
                        "rounded-[3px] px-1.5 py-0.5 text-[10px] font-bold leading-none whitespace-nowrap",
                        isSelected
                          ? "bg-background text-primary shadow-sm"
                          : "bg-secondary/75 text-white",
                      )}
                    >
                      {player.short}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right: Phase Selector + Selected Player Role Inspector */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="space-y-4">
              {/* 3 Interactive Phase Cards */}
              <div
                role="tablist"
                aria-label="Select tactical phase"
                className="grid grid-cols-3 gap-1.5 rounded-[6px] bg-background p-1.5 sm:gap-2"
              >
                {PHASES.map((phase) => {
                  const active = activePhaseId === phase.id;
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActivePhaseId(phase.id)}
                      className={cn(
                        "cursor-pointer rounded-[4px] px-1.5 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-2 sm:py-2.5",
                        active
                          ? "bg-primary text-on-primary"
                          : "text-heading/75 hover:bg-section hover:text-heading",
                      )}
                    >
                      <span className="block text-[8px] font-bold uppercase tracking-[0.12em] opacity-80 sm:text-[9px] sm:tracking-[0.14em]">
                        {phase.shape}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-extrabold leading-tight sm:text-xs">
                        {phase.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Phase Explanation Box */}
              <div className="rounded-[6px] bg-background p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  Phase {activePhase.code} • {activePhase.shape}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-heading">
                  {activePhase.headline}
                </h3>
                <p className="mt-2 font-body text-xs leading-relaxed text-heading/75 sm:text-sm">
                  {activePhase.summary}
                </p>

                <div className="mt-4 flex items-center gap-2 rounded-[4px] bg-section px-3 py-2 text-xs font-semibold text-primary">
                  <Crosshair className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{activePhase.trigger}</span>
                </div>
              </div>

              {/* Selected Player Duty Card */}
              <div className="rounded-[6px] bg-primary p-5 text-on-primary">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                    Player Assignment • Tap Any Shirt
                  </span>
                  <span className="rounded-[4px] bg-background/15 px-2 py-0.5 text-[10px] font-bold uppercase">
                    #{selectedPlayer.number} • {selectedPlayer.unit}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-3.5">
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-background/15">
                    <Image
                      src={selectedPlayer.image}
                      alt={selectedPlayer.name}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </span>

                  <div className="min-w-0">
                    <p className="font-heading text-lg font-bold text-on-primary">
                      {selectedPlayer.name}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-on-primary/85">
                      {activeRoleNote?.duty}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Links */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[6px] bg-background px-4 py-3 text-xs">
              <span className="font-semibold text-heading/75">
                Tap shirts 01–11 on the pitch to inspect roles
              </span>
              <Link
                href={ROUTES.MATCHES}
                className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary-hover"
              >
                <span>See Match Lineups</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
