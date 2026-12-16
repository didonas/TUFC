"use client";

import {
  BarChart3,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Footprints,
  Ruler,
  Scale,
  Shirt,
  Star,
} from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { ROUTES } from "@/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const TABLE_GRADIENT_BG = {
  background:
    "linear-gradient(180deg, rgba(251, 247, 246, 0) 0%, rgba(251, 247, 246, 0.45) 72px, rgba(251, 247, 246, 0.88) 155px, #fbf7f6 235px, #fbf7f6 100%)",
};

const PORTRAIT_EDGE_MASK_STYLE = {
  maskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  WebkitMaskComposite: "source-in",
};

const RADAR_EDGE_MASK_STYLE = {
  maskImage: "radial-gradient(ellipse 92% 92% at 50% 50%, black 70%, transparent 100%)",
  WebkitMaskImage: "radial-gradient(ellipse 92% 92% at 50% 50%, black 70%, transparent 100%)",
};

const ATTRIBUTE_ITEMS = [
  { key: "pac", code: "PAC", name: "Pace" },
  { key: "sho", code: "SHO", name: "Shooting" },
  { key: "pas", code: "PAS", name: "Passing" },
  { key: "def", code: "DEF", name: "Defending" },
  { key: "phy", code: "PHY", name: "Physical" },
];

const RADAR_GRID_LEVELS = [0.25, 0.5, 0.75, 1];

function formatStat(value) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }
  return String(value);
}

function formatPlainNumber(number) {
  return String(number ?? "")
    .trim()
    .replace(/^#/, "");
}

function getOpponentChipCode(shortCode) {
  const cleaned = String(shortCode ?? "")
    .trim()
    .toUpperCase();
  return cleaned ? cleaned.slice(0, 2) : "OP";
}

function normalizeAttributeScore(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return 65;
  }
  return Math.max(0, Math.min(100, Math.round(numeric)));
}

/**
 * Dynamically scales the background display name so it spans symmetrically
 * between the left and right editorial margins on every viewport.
 */
function AutoFitBgName({ lines, maxFontPx = 280, minFontPx = 42, className = "" }) {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const linesKey = lines.join("|");

  useLayoutEffect(() => {
    const container = containerRef.current;
    const heading = headingRef.current;
    if (!container || !heading) {
      return undefined;
    }

    let isActive = true;

    const fitText = () => {
      if (!isActive) {
        return;
      }

      const availableWidth = container.clientWidth;
      if (availableWidth <= 0) {
        return;
      }

      heading.style.fontSize = "100px";
      const measuredWidth = heading.scrollWidth;
      if (measuredWidth <= 0) {
        return;
      }

      const fitted = Math.max(
        minFontPx,
        Math.min(maxFontPx, Math.floor((availableWidth / measuredWidth) * 100 * 0.992)),
      );
      heading.style.fontSize = `${fitted}px`;
    };

    fitText();

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (isActive) {
          fitText();
        }
      });
    }

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", fitText);
      return () => {
        isActive = false;
        window.removeEventListener("resize", fitText);
      };
    }

    const observer = new ResizeObserver(fitText);
    observer.observe(container);
    return () => {
      isActive = false;
      observer.disconnect();
    };
  }, [linesKey, maxFontPx, minFontPx]);

  return (
    <div
      ref={containerRef}
      className={`flex w-full items-center justify-center overflow-hidden ${className}`}
    >
      <p
        ref={headingRef}
        className="mx-auto block w-fit whitespace-nowrap text-center font-heading font-extrabold uppercase leading-[0.84] tracking-tighter text-primary/25"
        style={{ fontSize: `${Math.min(maxFontPx, 120)}px` }}
      >
        {lines.map((line, index) => (
          <span key={`${line}-${index}`} className="block">
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}

/**
 * Clean 5-axis pentagon radar with soft maroon glow and balanced vertex labels.
 */
function PentagonAttributeRadar({ attributes, className = "" }) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `radar-grad-${safeId}`;
  const glowId = `radar-glow-${safeId}`;

  const cx = 280;
  const cy = 240;
  const maxRadius = 148;
  const labelRadius = 192;

  const getPoint = (index, radius) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / 5;
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  };

  const toPointsString = (points) =>
    points.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");

  const outerVertices = ATTRIBUTE_ITEMS.map((_, index) => getPoint(index, maxRadius));

  const dataVertices = ATTRIBUTE_ITEMS.map((item, index) => {
    const score = normalizeAttributeScore(attributes?.[item.key]);
    const ratio = Math.max(0.16, score / 100);
    return {
      ...item,
      score,
      ...getPoint(index, maxRadius * ratio),
      labelPos: getPoint(index, labelRadius),
    };
  });

  const dataPolygonPoints = toPointsString(dataVertices);

  return (
    <svg
      viewBox="0 0 560 470"
      aria-hidden="true"
      className={`font-subheading select-none ${className}`}
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="rgba(102, 20, 42, 0.36)" />
          <stop offset="100%" stopColor="rgba(102, 20, 42, 0.08)" />
        </radialGradient>
        <filter id={glowId} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      {RADAR_GRID_LEVELS.map((level) => {
        const ringPoints = toPointsString(
          ATTRIBUTE_ITEMS.map((_, index) => getPoint(index, maxRadius * level)),
        );
        return (
          <polygon
            key={level}
            points={ringPoints}
            fill="none"
            stroke="rgba(34, 30, 30, 0.09)"
            strokeWidth={1.25}
          />
        );
      })}

      {outerVertices.map((vertex, index) => (
        <line
          key={ATTRIBUTE_ITEMS[index].key}
          x1={cx}
          y1={cy}
          x2={vertex.x.toFixed(1)}
          y2={vertex.y.toFixed(1)}
          stroke="rgba(34, 30, 30, 0.08)"
          strokeWidth={1.25}
        />
      ))}

      <polygon points={dataPolygonPoints} fill={`url(#${gradId})`} filter={`url(#${glowId})`} />

      <polygon
        points={dataPolygonPoints}
        fill="rgba(102, 20, 42, 0.16)"
        stroke="rgba(102, 20, 42, 0.62)"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {dataVertices.map((vertex) => (
        <g key={vertex.key}>
          <circle
            cx={vertex.x.toFixed(1)}
            cy={vertex.y.toFixed(1)}
            r={4.75}
            fill="rgba(102, 20, 42, 0.88)"
          />
          <text
            x={vertex.labelPos.x.toFixed(1)}
            y={(vertex.labelPos.y - 7).toFixed(1)}
            textAnchor="middle"
            dominantBaseline="middle"
          >
            <tspan
              x={vertex.labelPos.x.toFixed(1)}
              fill="rgba(34, 30, 30, 0.68)"
              fontSize="13"
              fontWeight="700"
              letterSpacing="1.8"
            >
              {vertex.code}
            </tspan>
            <tspan
              x={vertex.labelPos.x.toFixed(1)}
              dy="20"
              fill="rgba(102, 20, 42, 0.92)"
              fontSize="19"
              fontWeight="800"
            >
              {vertex.score}
            </tspan>
          </text>
        </g>
      ))}
    </svg>
  );
}

function PerformanceTableRow({ row }) {
  return (
    <tr className="transition-colors hover:bg-section/65">
      <td className="rounded-l-[6px] py-3.5 pl-3 pr-4 font-sports text-base font-bold tracking-wide text-primary tabular-nums whitespace-nowrap">
        {formatStat(row.md)}
      </td>
      <td className="px-4 py-3.5 font-body text-sm font-semibold text-heading whitespace-nowrap">
        {formatStat(row.opponent)}
      </td>
      <td className="px-4 py-3.5 font-sports text-base font-bold tracking-wide text-heading tabular-nums whitespace-nowrap">
        {formatStat(row.score)}
      </td>
      <td className="px-4 py-3.5 font-body text-xs font-bold uppercase tracking-[0.14em] text-text whitespace-nowrap">
        {formatStat(row.venue)}
      </td>
      <td className="px-4 py-3.5 text-right font-body text-sm font-semibold text-heading tabular-nums whitespace-nowrap">
        {formatStat(row.minutes)}
      </td>
      <td className="px-4 py-3.5 text-right font-sports text-xl font-extrabold leading-none tracking-wide text-primary tabular-nums whitespace-nowrap">
        {formatStat(row.goals)}
      </td>
      <td className="px-4 py-3.5 text-right font-sports text-xl font-extrabold leading-none tracking-wide text-heading tabular-nums whitespace-nowrap">
        {formatStat(row.assists)}
      </td>
      <td className="py-3.5 pl-8 pr-4 font-body text-sm font-medium text-text whitespace-nowrap">
        {formatStat(row.keyStat)}
      </td>
      <td className="rounded-r-[6px] py-3.5 pl-4 pr-3 text-right font-sports text-xl font-extrabold leading-none tracking-wide text-primary tabular-nums whitespace-nowrap">
        {formatStat(row.rating)}
      </td>
    </tr>
  );
}

export function PlayerProfileView({ player, prevPlayer = null, nextPlayer = null }) {
  const prefersReducedMotion = useReducedMotion();
  const [showGoals, setShowGoals] = useState(false);
  const [showMatch, setShowMatch] = useState(false);
  const [showAllMatches, setShowAllMatches] = useState(false);

  const tableSectionRef = useRef(null);
  const tableContentRef = useRef(null);

  const { scrollYProgress: sectionOverlapProgress } = useScroll({
    target: tableSectionRef,
    offset: ["start end", "start 22%"],
  });

  const { scrollYProgress: tableRevealProgress } = useScroll({
    target: tableContentRef,
    offset: ["start 92%", "start 55%"],
  });

  const heroBlur = useTransform(sectionOverlapProgress, [0, 0.85], ["blur(0px)", "blur(14px)"]);
  const heroOpacity = useTransform(sectionOverlapProgress, [0, 0.92], [1, 0.2]);
  const heroScale = useTransform(sectionOverlapProgress, [0, 1], [1, 0.96]);

  const tableOpacity = useTransform(tableRevealProgress, [0, 1], [0, 1]);
  const tableY = useTransform(tableRevealProgress, [0, 1], [48, 0]);
  const tableBlur = useTransform(tableRevealProgress, [0, 1], ["blur(6px)", "blur(0px)"]);

  if (!player) {
    return null;
  }

  const fullName = player.fullName || [player.firstName, player.lastName].filter(Boolean).join(" ");
  const plainNumber = formatPlainNumber(player.number);
  const desktopNameLines = fullName ? [fullName] : [];
  const stackedParts = [player.firstName, player.lastName].filter(Boolean);
  const mobileNameLines = stackedParts.length > 0 ? stackedParts : desktopNameLines;

  const goalBreakdown = player.goalBreakdown ?? {};
  const goalBreakdownItems = [
    { label: "Matches", value: goalBreakdown.matches },
    { label: "Open Play", value: goalBreakdown.openPlay },
    { label: "Set Pieces", value: goalBreakdown.setPieces },
    { label: "Assists", value: goalBreakdown.assists },
  ];

  const bioSpecs = [
    { label: "Age", value: player.age, icon: Calendar },
    { label: "Height", value: player.height, icon: Ruler },
    { label: "Weight", value: player.weight, icon: Scale },
    { label: "Jersey No", value: `#${plainNumber}`, icon: Shirt },
    { label: "Power Foot", value: player.foot, icon: Footprints },
  ];

  const seasonStats = [
    { label: "Goals", value: player.totalGoals },
    { label: "Assists", value: goalBreakdown.assists },
    { label: "Total Matches", value: goalBreakdown.matches },
  ];

  const attributes = player.attributes ?? {
    pac: 75,
    sho: 72,
    pas: 76,
    def: 66,
    phy: 74,
  };

  const performanceRows = Array.isArray(player.performanceTable) ? player.performanceTable : [];
  const recentMatches = performanceRows.slice(0, 5);
  const lastMatchRow =
    performanceRows.length > 0 ? performanceRows[performanceRows.length - 1] : null;
  const olderMatchRows = performanceRows.length > 1 ? performanceRows.slice(0, -1).reverse() : [];
  const visibleMatchRows = lastMatchRow
    ? showAllMatches
      ? [lastMatchRow, ...olderMatchRows]
      : [lastMatchRow]
    : [];

  return (
    <main className="relative bg-background">
      {/* Section 1: Sticky Editorial Spotlight Hero — Preserves Original Hero Typography */}
      <section
        aria-label={`${fullName} spotlight`}
        className="hero-original-typography sticky top-[var(--navbar-height)] z-10 flex min-h-[calc(100svh-var(--navbar-height))] flex-col overflow-x-clip bg-background pt-4 pb-8 md:pt-6 md:pb-10"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  filter: heroBlur,
                  opacity: heroOpacity,
                  scale: heroScale,
                  transformOrigin: "center center",
                }
          }
          className="mx-auto flex w-full max-w-[var(--editorial-container-max)] flex-1 flex-col justify-between gap-4 px-[var(--editorial-padding-x)] will-change-[transform,opacity,filter]"
        >
          <h1 className="sr-only">
            {fullName} — #{plainNumber} {player.role}
          </h1>

          {/* Top Row — Mobile: #Number + Role Left, Prev/Next Right | Desktop: Role + Quote + Name Left, Prev/Next + Oversized Jersey Number Right */}
          <div className="relative z-30 flex flex-wrap items-start justify-between gap-4 md:flex-nowrap md:gap-8">
            <div className="flex items-baseline gap-2 md:hidden">
              <span className="font-sports text-4xl leading-none tracking-wider text-primary">
                #{plainNumber}
              </span>
              <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-text">
                {player.role}
              </span>
            </div>

            <div className="hidden max-w-md md:block">
              <p className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                {player.role}
              </p>
              <blockquote className="mt-2 font-heading text-lg font-extrabold uppercase leading-[1.12] tracking-tight text-heading lg:text-xl">
                &ldquo;{player.quote}&rdquo;
              </blockquote>
              <p className="mt-1.5 font-body text-xs font-semibold uppercase tracking-[0.16em] text-text">
                {fullName}
              </p>
            </div>

            <div className="ml-auto flex flex-col items-end gap-3">
              <nav
                aria-label="Player navigation"
                className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2"
              >
                <Link
                  href={ROUTES.SQUAD}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-section px-3 py-1.5 font-body text-xs font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ChevronLeft size={14} aria-hidden="true" />
                  <span>Squad</span>
                </Link>

                {prevPlayer ? (
                  <Link
                    href={`${ROUTES.SQUAD}/${prevPlayer.id}`}
                    aria-label={`Previous player: ${prevPlayer.fullName}`}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-3"
                  >
                    <ChevronLeft size={14} aria-hidden="true" />
                    <span>Prev</span>
                  </Link>
                ) : null}

                {nextPlayer ? (
                  <Link
                    href={`${ROUTES.SQUAD}/${nextPlayer.id}`}
                    aria-label={`Next player: ${nextPlayer.fullName}`}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-3"
                  >
                    <span>Next</span>
                    <ChevronRight size={14} aria-hidden="true" />
                  </Link>
                ) : null}
              </nav>

              <span
                aria-hidden="true"
                className="pointer-events-none hidden select-none font-sports text-[5.5rem] leading-[0.78] tracking-tight text-heading/20 md:block lg:text-[7.25rem]"
              >
                {plainNumber}
              </span>
            </div>
          </div>

          {/* Center Stage: Player Portrait Centered Horizontally & Vertically, Flanks Anchored Cleanly Without Shifting Portrait */}
          <div className="relative flex flex-1 flex-col items-center justify-center gap-6">
            {/* Desktop 1-Line Edge-to-Edge Name Centered Behind Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 z-10 hidden -translate-y-1/2 select-none md:block"
            >
              <AutoFitBgName lines={desktopNameLines} maxFontPx={260} minFontPx={48} />
            </div>

            {/* Center PNG Cutout + Mobile Stacked Name */}
            <div className="relative flex min-h-[34svh] w-full items-center justify-center md:min-h-[44svh]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 select-none md:hidden"
              >
                <AutoFitBgName lines={mobileNameLines} maxFontPx={120} minFontPx={44} />
              </div>

              <div
                className="relative z-20 mx-auto h-[38svh] max-h-[46svh] w-full max-w-[min(86vw,34rem)] sm:h-[42svh] lg:h-[46svh]"
                style={PORTRAIT_EDGE_MASK_STYLE}
              >
                {player.image ? (
                  <Image
                    src={player.image}
                    alt={`${fullName} — #${plainNumber} ${player.role}`}
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 640px) 86vw, 544px"
                    className="object-contain object-bottom"
                  />
                ) : null}
              </div>
            </div>

            {/* Mobile Quote Below Cutout */}
            <div className="relative z-30 w-full md:hidden">
              <span
                aria-hidden="true"
                className="block font-heading text-2xl font-extrabold leading-none text-primary"
              >
                &ldquo;
              </span>
              <blockquote className="mt-0.5 font-heading text-base font-extrabold uppercase leading-[1.12] tracking-tight text-heading">
                {player.quote}
              </blockquote>
              <p className="mt-1 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-text">
                {fullName}
              </p>
            </div>

            {/* Left Flank: Total Goals <-> Compact 2×2 Goal Breakdown */}
            <div className="relative z-30 w-full md:absolute md:bottom-0 md:left-0 md:w-[15.5rem] lg:w-[17rem]">
              <AnimatePresence mode="wait" initial={false}>
                {!showGoals ? (
                  <motion.div
                    key="goals-summary"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.22,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-text">
                      TOTAL GOALS
                    </p>
                    <p className="mt-0.5 font-sports text-5xl leading-none tracking-wide text-primary tabular-nums">
                      {formatStat(player.totalGoals)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowGoals(true)}
                      aria-expanded={false}
                      aria-label="See goal breakdown"
                      className="mt-2 inline-flex cursor-pointer items-center whitespace-nowrap rounded-sm bg-transparent p-0 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-heading underline decoration-primary decoration-1 underline-offset-4 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Goal Breakdown
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="goals-breakdown"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.22,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                        GOAL BREAKDOWN
                      </p>
                      <span className="font-sports text-xl leading-none tracking-wide text-primary tabular-nums">
                        {formatStat(player.totalGoals)}
                      </span>
                    </div>

                    <dl className="mt-2 grid grid-cols-2 gap-x-5 gap-y-1.5">
                      {goalBreakdownItems.map((item) => (
                        <div key={item.label} className="flex items-baseline justify-between gap-2">
                          <dt className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-text">
                            {item.label}
                          </dt>
                          <dd className="font-sports text-lg leading-none tracking-wide text-heading tabular-nums">
                            {formatStat(item.value)}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <button
                      type="button"
                      onClick={() => setShowGoals(false)}
                      aria-expanded={true}
                      aria-label="Hide goal breakdown"
                      className="mt-2 inline-flex cursor-pointer items-center whitespace-nowrap rounded-sm bg-transparent p-0 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary underline decoration-primary decoration-1 underline-offset-4 transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Hide Breakdown
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Flank: Best Match <-> Sleek Vertical 5-Match Stack */}
            <div className="relative z-30 w-full text-left md:absolute md:bottom-0 md:right-0 md:w-[15.5rem] md:text-right lg:w-[17rem]">
              <AnimatePresence mode="wait" initial={false}>
                {!showMatch ? (
                  <motion.div
                    key="match-summary"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.22,
                      ease: EASE_EDITORIAL,
                    }}
                    className="flex flex-col items-start md:items-end"
                  >
                    <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-text">
                      BEST MATCH
                    </p>
                    <p className="mt-0.5 font-heading text-base font-extrabold leading-snug tracking-tight text-heading sm:text-lg">
                      {formatStat(player.bestMatch)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowMatch(true)}
                      aria-expanded={false}
                      aria-label="See recent match cards"
                      className="mt-2 inline-flex cursor-pointer items-center whitespace-nowrap rounded-sm bg-transparent p-0 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-heading underline decoration-primary decoration-1 underline-offset-4 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Recent Matches
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="match-stack"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.24,
                      ease: EASE_EDITORIAL,
                    }}
                    className="flex w-full flex-col items-start md:items-end"
                  >
                    <div className="mb-2 flex w-full items-center justify-between">
                      <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                        {recentMatches[0]?.competition || "DIVUP5"}
                      </p>
                      <BarChart3 size={15} className="text-primary" aria-hidden="true" />
                    </div>

                    {recentMatches.length > 0 ? (
                      <ul
                        aria-label="Recent match performances"
                        className="w-full space-y-2 text-left"
                      >
                        {recentMatches.map((row, index) => (
                          <li
                            key={`${row.md ?? "md"}-${row.opponentShort ?? "opp"}-${index}`}
                            className="rounded-[6px] bg-section/95 px-3 py-2 shadow-[0_6px_16px_rgba(34,30,30,0.06)]"
                          >
                            <div className="flex justify-center">
                              <span className="inline-flex items-center gap-1 rounded-full bg-background px-2 py-0.5 font-body text-[10px] font-bold leading-none text-heading tabular-nums">
                                <span>{formatStat(row.rating)}</span>
                                <Star
                                  size={10}
                                  className="fill-primary text-primary"
                                  aria-hidden="true"
                                />
                              </span>
                            </div>

                            <div className="mt-1 grid grid-cols-[2.4rem_1fr_2.4rem] items-center">
                              <div className="text-center">
                                <span className="mx-auto flex h-5 w-6 items-center justify-center rounded-[6px] bg-primary/12 font-body text-[10px] font-bold leading-none text-primary">
                                  UT
                                </span>
                                <span className="mt-0.5 block font-body text-[10px] font-bold uppercase tracking-[0.08em] text-text">
                                  UTF
                                </span>
                              </div>

                              <p className="text-center font-sports text-xl leading-none tracking-wide text-heading tabular-nums sm:text-2xl">
                                {formatStat(row.score)}
                              </p>

                              <div className="text-center">
                                <span className="mx-auto flex h-5 w-6 items-center justify-center rounded-[6px] bg-background font-body text-[10px] font-bold leading-none text-heading">
                                  {getOpponentChipCode(row.opponentShort)}
                                </span>
                                <span className="mt-0.5 block font-body text-[10px] font-bold uppercase tracking-[0.08em] text-text">
                                  {formatStat(row.opponentShort)}
                                </span>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="w-full rounded-[6px] bg-section/95 px-3 py-2 text-left font-body text-xs text-text">
                        No recent fixtures logged.
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowMatch(false)}
                      aria-expanded={true}
                      aria-label="Hide recent match cards"
                      className="mt-2.5 inline-flex cursor-pointer items-center whitespace-nowrap rounded-sm bg-transparent p-0 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary underline decoration-primary decoration-1 underline-offset-4 transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Hide Matches
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Section 2: Card-Organized Player Specs, Season Totals, Pentagon Radar Card & Matchday Table Card */}
      <section
        ref={tableSectionRef}
        aria-labelledby="season-performance-heading"
        style={TABLE_GRADIENT_BG}
        className="relative z-20 min-h-[100svh] overflow-x-clip pt-20 pb-24 md:pt-24 md:pb-28"
      >
        <motion.div
          ref={tableContentRef}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: tableOpacity,
                  y: tableY,
                  filter: tableBlur,
                }
          }
          className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] will-change-[transform,opacity,filter]"
        >
          {/* 1. Header Card Row + 5 Equal Icon Specs Cards (Zero Overlap on Any Screen) */}
          <div>
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              PLAYER PROFILE &amp; PERFORMANCE
            </p>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
              <h2
                id="season-performance-heading"
                className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl"
              >
                {fullName}
              </h2>
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-text sm:text-sm">
                {player.tier} &bull; {player.role}
              </p>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {bioSpecs.map((spec) => {
                const SpecIcon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="rounded-[6px] bg-section p-4 shadow-[0_8px_20px_rgba(34,30,30,0.04)]"
                  >
                    <dt className="flex items-center gap-1.5 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-text">
                      <SpecIcon size={15} className="shrink-0 text-primary" aria-hidden="true" />
                      <span>{spec.label}</span>
                    </dt>
                    <dd className="mt-2 font-sports text-2xl font-extrabold leading-none tracking-tight text-heading tabular-nums">
                      {formatStat(spec.value)}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* 2. Main 12-Column Organized Cards: Season Stats & Bars Left + Pentagon Radar Card Right */}
          <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left Card: Season Totals + Attribute Breakdown */}
            <div className="flex flex-col justify-between gap-6 rounded-[6px] bg-section p-6 shadow-[0_8px_24px_rgba(34,30,30,0.04)] lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-subheading text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                    Season Totals
                  </h3>
                  <span className="rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-heading tabular-nums">
                    {formatStat(goalBreakdown.perNinety)} G/90
                  </span>
                </div>

                <dl className="mt-4 grid grid-cols-3 gap-3">
                  {seasonStats.map((stat) => (
                    <div key={stat.label} className="rounded-[6px] bg-background p-4">
                      <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-text sm:text-[11px]">
                        {stat.label}
                      </dt>
                      <dd className="mt-2 font-sports text-3xl font-extrabold leading-none tracking-tight text-heading tabular-nums sm:text-4xl">
                        {formatStat(stat.value)}
                      </dd>
                    </div>
                  ))}
                </dl>

                <dl className="mt-3 grid grid-cols-2 gap-3">
                  <div className="flex items-baseline justify-between gap-2 rounded-[6px] bg-background px-4 py-3">
                    <dt className="font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-text">
                      Open Play
                    </dt>
                    <dd className="font-sports text-xl font-extrabold leading-none text-heading tabular-nums">
                      {formatStat(goalBreakdown.openPlay)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 rounded-[6px] bg-background px-4 py-3">
                    <dt className="font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-text">
                      Set Pieces
                    </dt>
                    <dd className="font-sports text-xl font-extrabold leading-none text-heading tabular-nums">
                      {formatStat(goalBreakdown.setPieces)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-[6px] bg-background p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-subheading text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                    Attribute Breakdown
                  </h3>
                  <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                    {formatStat(player.unit)}
                  </span>
                </div>

                <div className="mt-3.5 space-y-3">
                  {ATTRIBUTE_ITEMS.map((item) => {
                    const score = normalizeAttributeScore(attributes[item.key]);
                    return (
                      <div key={item.key}>
                        <div className="flex items-baseline justify-between gap-3">
                          <div className="flex items-baseline gap-2">
                            <span className="font-subheading text-xs font-extrabold uppercase tracking-[0.16em] text-heading">
                              {item.code}
                            </span>
                            <span className="font-body text-xs text-text">{item.name}</span>
                          </div>
                          <span className="font-sports text-base font-extrabold leading-none text-primary tabular-nums">
                            {score}
                          </span>
                        </div>
                        <div
                          role="progressbar"
                          aria-label={item.name}
                          aria-valuenow={score}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-section"
                        >
                          <div
                            className="h-full rounded-full bg-primary transition-[width] duration-500"
                            style={{ width: `${score}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Card: Large Dedicated Faded-Style Pentagon Radar Card */}
            <div className="flex flex-col justify-between rounded-[6px] bg-section p-6 shadow-[0_8px_24px_rgba(34,30,30,0.04)] lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-subheading text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                  Attribute Radar
                </h3>
                <span className="rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-heading">
                  5-Axis Profile
                </span>
              </div>

              <div className="mt-4 flex flex-1 items-center justify-center rounded-[6px] bg-background p-4 sm:p-6">
                <div style={RADAR_EDGE_MASK_STYLE} className="w-full max-w-[30rem]">
                  <PentagonAttributeRadar attributes={attributes} className="h-auto w-full" />
                </div>
              </div>
            </div>
          </div>

          {/* 3. Dedicated Matchday Performance Table Card */}
          <div className="mt-6 rounded-[6px] bg-section p-6 shadow-[0_8px_24px_rgba(34,30,30,0.04)] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-subheading text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                {showAllMatches ? "All Recent Matches" : "Last Match"}
              </h3>
              <span className="rounded-[6px] bg-background px-3 py-1 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-heading">
                {showAllMatches
                  ? `${visibleMatchRows.length} Fixtures Shown`
                  : "Latest Recorded Match"}
              </span>
            </div>

            <div className="mt-5 overflow-x-auto rounded-[6px] bg-background p-3 sm:p-5">
              {visibleMatchRows.length > 0 ? (
                <table className="w-full min-w-[48rem] text-left">
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        className="pb-4 pl-3 pr-4 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                      >
                        MD
                      </th>
                      <th
                        scope="col"
                        className="px-4 pb-4 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                      >
                        Opponent
                      </th>
                      <th
                        scope="col"
                        className="px-4 pb-4 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                      >
                        Score
                      </th>
                      <th
                        scope="col"
                        className="px-4 pb-4 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                      >
                        Venue
                      </th>
                      <th
                        scope="col"
                        className="px-4 pb-4 text-right font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                      >
                        Min
                      </th>
                      <th
                        scope="col"
                        className="px-4 pb-4 text-right font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                      >
                        Goals
                      </th>
                      <th
                        scope="col"
                        className="px-4 pb-4 text-right font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                      >
                        Assists
                      </th>
                      <th
                        scope="col"
                        className="pb-4 pl-8 pr-4 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                      >
                        Key Stat
                      </th>
                      <th
                        scope="col"
                        className="pb-4 pl-4 pr-3 text-right font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                      >
                        Rating
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleMatchRows.map((row, index) => (
                      <PerformanceTableRow
                        key={`${row.md ?? "md"}-${row.opponent ?? "opp"}-${index}`}
                        row={row}
                      />
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="font-body text-sm text-text">
                  No matchday performance records available yet.
                </p>
              )}
            </div>

            {olderMatchRows.length > 0 ? (
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setShowAllMatches((prev) => !prev)}
                  aria-expanded={showAllMatches}
                  className="inline-flex cursor-pointer items-center whitespace-nowrap rounded-sm bg-transparent p-0 font-subheading text-xs font-bold uppercase tracking-[0.18em] text-heading underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  {showAllMatches ? "Show Latest Match" : "Show All Matches"}
                </button>
              </div>
            ) : null}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
