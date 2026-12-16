"use client";

import { ArrowRight, Compass, Flag } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ROUTES } from "@/constants";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const MILESTONES = [
  {
    id: "m-day-01",
    dayLabel: "DAY 01",
    phase: "The Spark",
    artifact: "boots",
    artifactName: "Studded Boots",
    title: "Lacing Up Against Doubt",
    quote:
      "“Who said there is no football culture here? Watch us build a real club from zero.”",
    summary:
      "United Thamizhagam FC began in Chennai by putting real boots on grass — answering online skepticism with daily pitch work.",
    transitionDetail: "Boots on grass → Writing a permanent supporter charter.",
  },
  {
    id: "m-day-07",
    dayLabel: "DAY 07",
    phase: "Charter",
    artifact: "contract",
    artifactName: "Signed Charter",
    title: "100% Fan-Owned Agreement Locked",
    quote:
      "“Built in the open, accountable to supporters, and driven by pure football merit.”",
    summary:
      "Formalized our 1-member-1-vote charter, crest lock, zero private dividends, and open accounting before collecting a single rupee.",
    transitionDetail: "Charter signed → Expressing the mission through a club shirt.",
  },
  {
    id: "m-day-14",
    dayLabel: "DAY 14",
    phase: "Kit & Crest",
    artifact: "jersey",
    artifactName: "Match Jersey",
    title: "Maroon Shirt & Tamil Heritage Crest",
    quote:
      "“Nilgiri Tahr, Sengandhal, Sikku Kolam, Paddy & Shield — our land in one badge.”",
    summary:
      "Revealed the deep maroon and champagne jersey crowned with our seven-emblem badge rooted in Tamil culture and 1956 football spirit.",
    transitionDetail: "Colors unveiled → Opening the training cones to the city.",
  },
  {
    id: "m-day-28",
    dayLabel: "DAY 28",
    phase: "Open Training",
    artifact: "cones",
    artifactName: "Training Cones",
    title: "Merit Drills & Open Trials Launch",
    quote:
      "“No politics, no shortcuts — just boots, cones, and honest 11v11 football.”",
    summary:
      "Laid out slalom grids and conditioning blocks across Chennai for street and college players alike — zero trial fees, pure merit.",
    transitionDetail: "Cones & trials → Finalizing all 150 player evaluations.",
  },
  {
    id: "m-day-42",
    dayLabel: "DAY 42",
    phase: "150 / 150",
    artifact: "whistle",
    artifactName: "Trials Whistle",
    title: "150 / 150 Trial Intake Completed",
    quote:
      "“150/150 trial slots filled and completed — the hunger was always here.”",
    summary:
      "Closed our landmark inaugural trial slate across structured 11-a-side blocks, shaping our first-team, U19, and U16 pathways.",
    transitionDetail: "Selection blown full-time → Stepping out for Matchday 01.",
  },
  {
    id: "m-now",
    dayLabel: "NOW",
    phase: "DIVUP5",
    artifact: "pennant",
    artifactName: "Matchday Pennant",
    title: "2–1 Matchday 01 Win Logged",
    quote:
      "“Trials closed and Matchday 01 logged — our ten-match DIVUP climb is underway.”",
    summary:
      "Took our opening 3 points (2–1 vs Madras Sporting Club) with goals, lineups, and verified stats published openly.",
    transitionDetail: "Opening 3 pts → Climbing cycle by cycle toward 2047.",
  },
  {
    id: "m-2047",
    dayLabel: "2047",
    phase: "Horizon",
    artifact: "goal",
    artifactName: "Goal Frame",
    title: "Project 2047 • United Forever",
    quote:
      "“Grassroots ambition growing step by step into a lasting supporter-owned institution.”",
    summary:
      "Our multi-decade runway from Chennai touchlines to a permanent, supporter-governed football club without losing our roots.",
    transitionDetail: "End of the pitch → Owned forever by supporters.",
  },
];

// Single mathematical source of truth for both the SVG S-curve and the rolling football coordinates
const CURVE_ANCHORS = [
  { x: 50, y: 6 },
  { x: 43, y: 20.6 },
  { x: 57, y: 35.3 },
  { x: 43, y: 50 },
  { x: 57, y: 64.7 },
  { x: 43, y: 79.4 },
  { x: 50, y: 94 },
];

function buildSmoothCurveSamples(anchors, stepsPerSegment = 10) {
  const samples = [];
  const totalSegments = anchors.length - 1;

  for (let i = 0; i < totalSegments; i += 1) {
    const start = anchors[i];
    const end = anchors[i + 1];
    for (let step = 0; step < stepsPerSegment; step += 1) {
      const localT = step / stepsPerSegment;
      const cosineEase = 0.5 * (1 - Math.cos(Math.PI * localT));
      const t = (i + localT) / totalSegments;
      samples.push({
        t,
        x: start.x + (end.x - start.x) * cosineEase,
        y: start.y + (end.y - start.y) * localT,
      });
    }
  }

  const last = anchors[anchors.length - 1];
  samples.push({ t: 1, x: last.x, y: last.y });
  return samples;
}

const CURVE_SAMPLES = buildSmoothCurveSamples(CURVE_ANCHORS, 10);
const CURVE_T = CURVE_SAMPLES.map((pt) => pt.t);
const CURVE_X_PCT = CURVE_SAMPLES.map((pt) => `${pt.x.toFixed(2)}%`);
const CURVE_Y_PCT = CURVE_SAMPLES.map((pt) => `${pt.y.toFixed(2)}%`);
const CURVE_SVG_PATH = CURVE_SAMPLES.map(
  (pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`,
).join(" ");

function EditorialBallMark({ className = "h-10 w-10" }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
      <circle cx="22" cy="22" r="19.5" fill="#FBF7F6" stroke="#66142A" strokeWidth="2.4" />
      <polygon
        points="22,12 31,18.5 27.5,29 16.5,29 13,18.5"
        fill="#66142A"
      />
      <line x1="22" y1="12" x2="22" y2="3" stroke="#66142A" strokeWidth="1.6" />
      <line x1="31" y1="18.5" x2="40" y2="14.5" stroke="#66142A" strokeWidth="1.6" />
      <line x1="27.5" y1="29" x2="34" y2="37.5" stroke="#66142A" strokeWidth="1.6" />
      <line x1="16.5" y1="29" x2="10" y2="37.5" stroke="#66142A" strokeWidth="1.6" />
      <line x1="13" y1="18.5" x2="4" y2="14.5" stroke="#66142A" strokeWidth="1.6" />
    </svg>
  );
}

function MilestoneArtifactIcon({ type, isActive }) {
  const strokeMain = isActive ? "#66142A" : "#221E1E";
  const accentFill = isActive ? "#66142A" : "#CCAE9B";

  switch (type) {
    case "boots":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path
            d="M10 30c0-4.5 4-11 6.5-11H21l4.5 7 9.5 1.8c2 .4 3 2 2 3.7H10V30z"
            fill={accentFill}
            fillOpacity="0.22"
            stroke={strokeMain}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M19 21.5l3 2.5M17.5 24.5l3 2" stroke={strokeMain} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="13" cy="34.5" r="1.5" fill={strokeMain} />
          <circle cx="21" cy="34.5" r="1.5" fill={strokeMain} />
          <circle cx="29" cy="34.5" r="1.5" fill={strokeMain} />
          <circle cx="35.5" cy="34.5" r="1.5" fill={strokeMain} />
        </svg>
      );
    case "contract":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path
            d="M13 8h15l7 7v25H13V8z"
            fill={accentFill}
            fillOpacity="0.16"
            stroke={strokeMain}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M28 8v7h7" fill="none" stroke={strokeMain} strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="18" y1="19" x2="29" y2="19" stroke={strokeMain} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="18" y1="24" x2="29" y2="24" stroke={strokeMain} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="27" cy="32" r="4" fill="#66142A" />
        </svg>
      );
    case "jersey":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path
            d="M17 10l-9 5 4 7 4-2v18h16V20l4 2 4-7-9-5c-1.8 2.6-4.2 3.8-7 3.8S18.8 12.6 17 10z"
            fill={accentFill}
            fillOpacity="0.24"
            stroke={strokeMain}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="27" cy="21" r="2.2" fill="#66142A" />
        </svg>
      );
    case "cones":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <polygon
            points="17,13 22.5,33 11.5,33"
            fill={accentFill}
            fillOpacity="0.28"
            stroke={strokeMain}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <line x1="9" y1="33.5" x2="25" y2="33.5" stroke={strokeMain} strokeWidth="2.2" strokeLinecap="round" />
          <polygon
            points="31,17 36,34 26,34"
            fill={accentFill}
            fillOpacity="0.18"
            stroke={strokeMain}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <line x1="24" y1="34.5" x2="38.5" y2="34.5" stroke={strokeMain} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "whistle":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path
            d="M12 22h16l7-4.5v6.5l-4.5 2.5a7.5 7.5 0 1 1-11.8-4.5z"
            fill={accentFill}
            fillOpacity="0.24"
            stroke={strokeMain}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="19" cy="29.5" r="2.4" fill="#66142A" />
          <path d="M29 14l2.5-3M34 16l3.5-1" stroke={strokeMain} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "pennant":
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <line x1="14" y1="10" x2="14" y2="38" stroke={strokeMain} strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M15 12h20l-4.5 6.5L35 25H15V12z"
            fill={accentFill}
            fillOpacity="0.28"
            stroke={strokeMain}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "goal":
    default:
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path
            d="M9 35V15h30v20"
            fill="none"
            stroke={strokeMain}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M13 20h22M13 26h22M13 32h22M18 15v20M24 15v20M30 15v20"
            stroke="#CCAE9B"
            strokeWidth="1.4"
          />
        </svg>
      );
  }
}

export function StoryRoadmapSection() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef(null);
  const horizonRef = useRef(null);
  const milestoneRefs = useRef([]);

  const { scrollYProgress: rawProgress } = useScroll({
    target: trackRef,
    offset: ["start 58%", "end 72%"],
  });

  const smoothProgress = useSpring(rawProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const ballLeft = useTransform(smoothProgress, CURVE_T, CURVE_X_PCT);
  const ballTop = useTransform(smoothProgress, CURVE_T, CURVE_Y_PCT);
  const ballRotate = useTransform(smoothProgress, [0, 1], [0, 1440]);

  const mobileBallTop = useTransform(smoothProgress, [0, 1], ["4%", "95%"]);

  const { scrollYProgress: horizonProgress } = useScroll({
    target: horizonRef,
    offset: ["start end", "end start"],
  });
  const stadiumScale = useTransform(horizonProgress, [0, 1], [1.12, 1]);

  useEffect(() => {
    const nodes = milestoneRefs.current.filter(Boolean);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-milestone-idx"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: "-36% 0px -46% 0px", threshold: 0.14 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="rounded-t-[16px] bg-background shadow-[0_-12px_40px_rgba(34,30,30,0.08)]">
      {/* SECTION 01: CLEAN EDITORIAL INTRO (ZERO SHORTCUT CHIPS) */}
      <section className="pt-12 pb-6 sm:pt-16 sm:pb-10" aria-label="Club Chronicle Intro">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                CLUB CHRONICLE • DAY 01 TO 2047
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl">
                Every Step Carved on Grass.
              </h2>
            </div>

            <p className="max-w-lg font-body text-sm leading-relaxed text-heading/75 sm:text-base">
              Scroll to follow the ball weaving down the club path — passing boots, our signed
              charter, the maroon shirt, training cones, and Matchday 01 toward 2047.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: CURVY S-PATH SCROLL JOURNEY WITH ARTIFACTS */}
      <section className="py-4 sm:py-8" aria-label="Scroll Journey">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <div ref={trackRef} className="relative py-6 sm:py-10">
            {/* Desktop Curvy SVG Path (Synchronized with Rolling Ball Coordinates) */}
            {isDesktop ? (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* Quiet Warm Linen S-Curve Track */}
                <path
                  d={CURVE_SVG_PATH}
                  fill="none"
                  stroke="#E8DAD2"
                  strokeWidth="0.45"
                  strokeDasharray="1.2 1.2"
                />
                {/* Scroll-Drawn Deep Maroon Curve */}
                <motion.path
                  d={CURVE_SVG_PATH}
                  fill="none"
                  stroke="#66142A"
                  strokeWidth="0.55"
                  strokeLinecap="round"
                  style={{
                    pathLength: prefersReducedMotion ? 1 : smoothProgress,
                  }}
                />
              </svg>
            ) : (
              /* Clean Left Spine for Narrow Mobile Viewports */
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-6 top-6 w-[2px] rounded-full bg-surface"
              >
                <motion.div
                  style={{
                    scaleY: prefersReducedMotion ? 1 : smoothProgress,
                    transformOrigin: "top center",
                  }}
                  className="h-full w-full rounded-full bg-primary"
                />
              </div>
            )}

            {/* SCROLLING & SPINNING MATCH BALL */}
            {isDesktop ? (
              <motion.div
                style={{
                  left: prefersReducedMotion
                    ? `${CURVE_ANCHORS[activeIndex].x}%`
                    : ballLeft,
                  top: prefersReducedMotion
                    ? `${CURVE_ANCHORS[activeIndex].y}%`
                    : ballTop,
                  rotate: prefersReducedMotion ? 0 : ballRotate,
                }}
                className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_18px_rgba(102,20,42,0.22)] will-change-transform"
              >
                <EditorialBallMark className="h-11 w-11" />
              </motion.div>
            ) : (
              <motion.div
                style={{
                  top: prefersReducedMotion ? `${activeIndex * 14 + 4}%` : mobileBallTop,
                  rotate: prefersReducedMotion ? 0 : ballRotate,
                }}
                className="pointer-events-none absolute left-6 z-30 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_6px_14px_rgba(102,20,42,0.22)] will-change-transform"
              >
                <EditorialBallMark className="h-9 w-9" />
              </motion.div>
            )}

            {/* 7 ARTIFACT MILESTONES */}
            <div className="relative z-20 space-y-12 sm:space-y-16">
              {MILESTONES.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isRightCard = idx % 2 === 1;
                const isHorizon = item.id === "m-2047";
                const anchor = CURVE_ANCHORS[idx];
                const centerShiftClass =
                  anchor.x < 50
                    ? "-translate-x-6 lg:-translate-x-10"
                    : anchor.x > 50
                      ? "translate-x-6 lg:translate-x-10"
                      : "";

                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      milestoneRefs.current[idx] = el;
                    }}
                    data-milestone-idx={idx}
                    className="grid grid-cols-[48px_1fr] items-center gap-4 md:grid-cols-[1fr_180px_1fr] md:gap-6 lg:grid-cols-[1fr_220px_1fr]"
                  >
                    {/* Mobile Artifact Badge Column */}
                    <div className="flex justify-center md:hidden">
                      <div
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-full shadow-sm transition-transform",
                          isActive
                            ? "scale-110 bg-surface"
                            : "bg-section",
                        )}
                      >
                        <MilestoneArtifactIcon type={item.artifact} isActive={isActive} />
                      </div>
                    </div>

                    {/* Desktop Left/Right Card Column */}
                    <div
                      className={cn(
                        "hidden md:block",
                        !isRightCard ? "md:order-1" : "md:order-3",
                      )}
                    >
                      <motion.article
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        className={cn(
                          "rounded-[6px] p-6 transition-all duration-300",
                          isHorizon
                            ? "bg-primary text-on-primary shadow-[0_18px_40px_rgba(102,20,42,0.2)]"
                            : isActive
                              ? "bg-surface shadow-[0_16px_36px_rgba(102,20,42,0.1)]"
                              : "bg-section opacity-85",
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={cn(
                                "rounded-[4px] px-2.5 py-1 font-sports text-xl leading-none tracking-wider",
                                isHorizon
                                  ? "bg-background text-primary"
                                  : isActive
                                    ? "bg-primary text-on-primary"
                                    : "bg-background text-primary",
                              )}
                            >
                              {item.dayLabel}
                            </span>
                            <span
                              className={cn(
                                "text-[11px] font-bold uppercase tracking-[0.14em]",
                                isHorizon ? "text-accent" : "text-primary",
                              )}
                            >
                              {item.artifactName}
                            </span>
                          </div>

                          <span
                            className={cn(
                              "rounded-[4px] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]",
                              isHorizon
                                ? "bg-background/15 text-on-primary"
                                : "bg-background text-heading/70",
                            )}
                          >
                            {item.phase}
                          </span>
                        </div>

                        <h3
                          className={cn(
                            "mt-3.5 font-heading text-xl font-bold leading-snug",
                            isHorizon ? "text-on-primary" : "text-heading",
                          )}
                        >
                          {item.title}
                        </h3>

                        <p
                          className={cn(
                            "mt-2 font-body text-xs italic leading-relaxed",
                            isHorizon ? "text-accent" : "text-primary",
                          )}
                        >
                          {item.quote}
                        </p>

                        <p
                          className={cn(
                            "mt-2 font-body text-sm leading-relaxed",
                            isHorizon ? "text-on-primary/85" : "text-heading/80",
                          )}
                        >
                          {item.summary}
                        </p>

                        <p
                          className={cn(
                            "mt-4 rounded-[4px] px-3 py-2 text-[11px] font-bold",
                            isHorizon
                              ? "bg-background/15 text-on-primary"
                              : "bg-background text-primary",
                          )}
                        >
                          {item.transitionDetail}
                        </p>
                      </motion.article>
                    </div>

                    {/* Desktop Center Artifact Station (Aligned along the S-Curve Apexes) */}
                    <div className="hidden flex-col items-center justify-center md:order-2 md:flex">
                      <motion.div
                        animate={{
                          scale: isActive ? 1.12 : 1,
                        }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 240, damping: 20 }
                        }
                        className={cn(
                          "flex h-16 w-16 flex-col items-center justify-center rounded-full shadow-[0_12px_28px_rgba(34,30,30,0.08)] transition-colors",
                          centerShiftClass,
                          isHorizon
                            ? "bg-surface"
                            : isActive
                              ? "bg-background shadow-[0_14px_30px_rgba(102,20,42,0.16)]"
                              : "bg-section",
                        )}
                      >
                        <MilestoneArtifactIcon type={item.artifact} isActive={isActive} />
                      </motion.div>
                    </div>

                    {/* Desktop Alternating Balance Spacer */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "hidden md:block",
                        !isRightCard ? "md:order-3" : "md:order-1",
                      )}
                    />

                    {/* Mobile Card */}
                    <article
                      className={cn(
                        "rounded-[6px] p-5 md:hidden",
                        isHorizon
                          ? "bg-primary text-on-primary"
                          : isActive
                            ? "bg-surface shadow-sm"
                            : "bg-section",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={cn(
                            "rounded-[4px] px-2 py-0.5 font-sports text-lg leading-none",
                            isHorizon
                              ? "bg-background text-primary"
                              : "bg-primary text-on-primary",
                          )}
                        >
                          {item.dayLabel}
                        </span>
                        <span
                          className={cn(
                            "text-[10px] font-bold uppercase tracking-[0.12em]",
                            isHorizon ? "text-accent" : "text-primary",
                          )}
                        >
                          {item.artifactName}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          "mt-2.5 font-heading text-base font-bold",
                          isHorizon ? "text-on-primary" : "text-heading",
                        )}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-1.5 text-xs leading-relaxed",
                          isHorizon ? "text-on-primary/85" : "text-heading/80",
                        )}
                      >
                        {item.summary}
                      </p>
                      <p
                        className={cn(
                          "mt-3 rounded-[4px] px-2.5 py-1.5 text-[11px] font-bold",
                          isHorizon
                            ? "bg-background/15 text-on-primary"
                            : "bg-background text-primary",
                        )}
                      >
                        {item.transitionDetail}
                      </p>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: PARALLAX STADIUM HORIZON FINALE */}
      <section
        ref={horizonRef}
        className="pt-10 pb-16 sm:pt-14 sm:pb-20"
        aria-label="Project 2047 Vision"
      >
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <div className="relative aspect-[16/8] w-full overflow-hidden rounded-[6px] bg-secondary sm:aspect-[21/9]">
            <motion.div
              style={prefersReducedMotion ? undefined : { scale: stadiumScale }}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src="/images/journey-stadium.jpg"
                alt="United Thamizhagam FC floodlit stadium horizon"
                fill
                sizes="(max-width: 1024px) 95vw, 1360px"
                className="object-cover opacity-75"
              />
            </motion.div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-5 text-background sm:flex-row sm:items-end sm:p-8 lg:p-10">
              <div className="max-w-xl space-y-1.5">
                <span className="inline-block rounded-[4px] bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-on-primary">
                  Project 2047 Runway
                </span>
                <h3 className="font-heading text-2xl font-extrabold leading-tight text-background sm:text-4xl">
                  United Forever. Built Without Shortcuts.
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={ROUTES.FAN_OWNED}
                  className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-section focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>100% Fan-Owned</span>
                </Link>
                <Link
                  href={ROUTES.JOIN}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  <span>Join Club</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
