"use client";

import { ChevronDown } from "lucide-react";
import { motion, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ENOMOTIA_URL } from "@/constants";
import { CLUB_ECOSYSTEM_DATA } from "@/data/home";

function EnomotiaPartnerMark() {
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="56 96 368 272"
      className="h-9 w-12 shrink-0 xl:h-11 xl:w-14 2xl:h-13 2xl:w-16"
      fill="none"
    >
      <path
        d="M151 208H181V134H334L364 104H178.947C171.488 103.888 164.303 106.807 159.035 112.09C153.767 117.372 150.868 124.565 151 132.024V208Z"
        className="fill-heading"
      />
      <path
        d="M151 256H181V330H334L364 360H178.947C171.488 360.112 164.303 357.193 159.035 351.91C153.767 346.628 150.868 339.435 151 331.976V256Z"
        className="fill-heading"
      />
      <circle cx="87" cy="231.8" r="24.5" className="fill-heading" />
      <circle cx="392.1" cy="231.8" r="24.5" className="fill-primary" />
      <path d="M129 231.8H351" className="stroke-primary" strokeWidth="12" strokeLinecap="round" />
    </svg>
  );
}

function PartnerCenterNode({ data }) {
  return (
    <div className="flex flex-col items-center text-center">
      <p className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
        {data.eyebrow}
      </p>
      <a
        href={ENOMOTIA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit ENOMOTIA website (opens in a new tab)"
        className="group mt-1 inline-flex items-center gap-3 rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <EnomotiaPartnerMark />
        <span className="font-heading text-2xl font-extrabold tracking-tight text-heading transition-colors group-hover:text-primary xl:text-3xl 2xl:text-4xl">
          {data.name}
        </span>
      </a>
    </div>
  );
}

function CrestStoryBlock({
  item,
  artSide = "left",
  compact = false,
  tiltClass = "",
  collapsed = false,
  onToggle,
}) {
  const isArtRight = artSide === "right";
  const thumbWidth = compact ? "w-20 xl:w-24 2xl:w-28" : "w-24 sm:w-28";
  const gridTemplate = compact
    ? isArtRight
      ? "grid-cols-[1fr_5rem] xl:grid-cols-[1fr_6rem] 2xl:grid-cols-[1fr_7rem]"
      : "grid-cols-[5rem_1fr] xl:grid-cols-[6rem_1fr] 2xl:grid-cols-[7rem_1fr]"
    : isArtRight
      ? "grid-cols-[1fr_6rem] sm:grid-cols-[1fr_7rem]"
      : "grid-cols-[6rem_1fr] sm:grid-cols-[7rem_1fr]";

  return (
    <div className={`group grid w-full min-w-0 items-center gap-3 xl:gap-3.5 ${gridTemplate}`}>
      {!isArtRight ? (
        <div
          className={`relative aspect-square ${thumbWidth} select-none transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105 ${tiltClass}`}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 1280px) 112px, 140px"
            className="object-contain drop-shadow-[0_12px_22px_rgba(34,30,30,0.16)]"
          />
        </div>
      ) : null}

      <div className={`min-w-0 ${isArtRight ? "text-right" : "text-left"}`}>
        <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-primary xl:text-[11px]">
          {item.eyebrow}
        </p>
        <h3 className="mt-0.5 font-heading text-base font-extrabold leading-[1.08] text-heading xl:text-lg 2xl:text-xl">
          {item.title}
        </h3>
        {!collapsed ? (
          <p className="mt-1 font-body text-[11px] leading-snug text-text xl:text-xs 2xl:text-[13px]">
            {item.description}
          </p>
        ) : null}
        {onToggle ? (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={!collapsed}
            className="mt-1.5 inline-flex cursor-pointer items-center gap-1 rounded-sm font-body text-[10px] font-bold uppercase tracking-[0.16em] text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>{collapsed ? "Read story" : "Collapse"}</span>
            <ChevronDown
              size={12}
              aria-hidden="true"
              className={`transition-transform duration-200 ${collapsed ? "" : "rotate-180"}`}
            />
          </button>
        ) : null}
      </div>

      {isArtRight ? (
        <div
          className={`relative aspect-square ${thumbWidth} select-none transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105 ${tiltClass}`}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 1280px) 112px, 140px"
            className="object-contain drop-shadow-[0_12px_22px_rgba(34,30,30,0.16)]"
          />
        </div>
      ) : null}
    </div>
  );
}

function ScatteredCrestNode({
  nodeRef,
  className,
  collapseValue,
  delta,
  item,
  artSide,
  tiltClass,
}) {
  const x = useTransform(collapseValue, [0, 1], [0, delta?.dx ?? 0]);
  const y = useTransform(collapseValue, [0, 1], [0, delta?.dy ?? 0]);
  const scale = useTransform(collapseValue, [0, 1], [1, 0.35]);
  const opacity = useTransform(collapseValue, [0, 0.72, 1], [1, 0.55, 0]);

  if (!collapseValue) {
    return (
      <div ref={nodeRef} className={className}>
        <CrestStoryBlock item={item} artSide={artSide} tiltClass={tiltClass} compact />
      </div>
    );
  }

  return (
    <motion.div ref={nodeRef} style={{ x, y, scale, opacity }} className={className}>
      <CrestStoryBlock item={item} artSide={artSide} tiltClass={tiltClass} compact />
    </motion.div>
  );
}

/**
 * Generates varied asymmetric connector paths (wide sweeping arcs, double S-bends,
 * tight hops, and off-center curly loop-de-loops) inspired by organic editorial diagrams.
 */
function buildVariedConnectorPath(x1, y1, x2, y2, options = {}) {
  const {
    variant = "offset-loop",
    direction = 1,
    lift = 42,
    bend1 = 38,
    bend2 = -32,
    loopAt = 0.5,
    loopSize = 17,
  } = options;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy * direction;
  const ny = ux * direction;

  if (variant === "wide-arc" || variant === "tight-hop") {
    const arcLift = variant === "tight-hop" ? Math.min(lift, dist * 0.26) : lift;
    const cx1 = x1 + dx * 0.3 + nx * arcLift;
    const cy1 = y1 + dy * 0.3 + ny * arcLift;
    const cx2 = x1 + dx * 0.72 + nx * arcLift * 0.78;
    const cy2 = y1 + dy * 0.72 + ny * arcLift * 0.78;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  if (variant === "s-bend") {
    const cx1 = x1 + dx * 0.32 + nx * bend1;
    const cy1 = y1 + dy * 0.32 + ny * bend1;
    const cx2 = x1 + dx * 0.68 + nx * bend2;
    const cy2 = y1 + dy * 0.68 + ny * bend2;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  const clampedT = Math.min(0.72, Math.max(0.28, loopAt));
  const mx = x1 + dx * clampedT + nx * (loopSize * 0.45);
  const my = y1 + dy * clampedT + ny * (loopSize * 0.45);
  const r = Math.min(loopSize, Math.max(11, dist * 0.16));

  const c1x = x1 + dx * (clampedT * 0.48) - nx * r * 0.35;
  const c1y = y1 + dy * (clampedT * 0.48) - ny * r * 0.35;
  const inMx = mx - ux * r * 0.95 - nx * r * 0.8;
  const inMy = my - uy * r * 0.95 - ny * r * 0.8;

  const loopCtrl1x = mx + ux * r * 1.2 + nx * r * 1.4;
  const loopCtrl1y = my + uy * r * 1.2 + ny * r * 1.4;
  const loopCtrl2x = mx - ux * r * 1.15 + nx * r * 1.35;
  const loopCtrl2y = my - uy * r * 1.15 + ny * r * 1.35;

  const outMx = mx + ux * r * 0.92 - nx * r * 0.65;
  const outMy = my + uy * r * 0.92 - ny * r * 0.65;
  const rem = 1 - clampedT;
  const c2x = x2 - dx * (rem * 0.44) - nx * r * 0.25;
  const c2y = y2 - dy * (rem * 0.44) - ny * r * 0.25;

  return [
    `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    `C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${inMx.toFixed(1)} ${inMy.toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)}`,
    `C ${loopCtrl1x.toFixed(1)} ${loopCtrl1y.toFixed(1)}, ${loopCtrl2x.toFixed(1)} ${loopCtrl2y.toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)}`,
    `C ${outMx.toFixed(1)} ${outMy.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
  ].join(" ");
}

function getBoxRelative(el, parentRect) {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return {
    left: r.left - parentRect.left,
    right: r.right - parentRect.left,
    top: r.top - parentRect.top,
    bottom: r.bottom - parentRect.top,
    cx: r.left - parentRect.left + r.width / 2,
    cy: r.top - parentRect.top + r.height / 2,
    width: r.width,
    height: r.height,
  };
}

export function ClubEcosystemCanvas({ collapseProgress }) {
  const canvasRef = useRef(null);
  const crestRef = useRef(null);
  const partnerRef = useRef(null);
  const tahrRef = useRef(null);
  const tamilNaduRef = useRef(null);
  const kolamRef = useRef(null);
  const footballRef = useRef(null);
  const sengandhalRef = useRef(null);
  const paddyRef = useRef(null);
  const shieldRef = useRef(null);

  const [svgMetrics, setSvgMetrics] = useState({ width: 0, height: 0, paths: [], deltas: {} });

  const fallbackZero = useTransform(
    () => (collapseProgress ? collapseProgress.get() : 0),
  );
  const effectiveCollapse = collapseProgress ?? fallbackZero;
  const connectorsOpacity = useTransform(effectiveCollapse, [0, 0.35], [1, 0]);
  const crestScale = useTransform(effectiveCollapse, [0, 1], [1, 1.18]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const computeConnectors = () => {
      const parentRect = canvas.getBoundingClientRect();
      if (!parentRect.width || !parentRect.height) return;

      const crest = getBoxRelative(crestRef.current, parentRect);
      if (!crest) return;

      const nodes = {
        partner: getBoxRelative(partnerRef.current, parentRect),
        tahr: getBoxRelative(tahrRef.current, parentRect),
        tamilNadu: getBoxRelative(tamilNaduRef.current, parentRect),
        kolam: getBoxRelative(kolamRef.current, parentRect),
        football: getBoxRelative(footballRef.current, parentRect),
        sengandhal: getBoxRelative(sengandhalRef.current, parentRect),
        paddy: getBoxRelative(paddyRef.current, parentRect),
        shield: getBoxRelative(shieldRef.current, parentRect),
      };

      const deltas = {};
      for (const [key, box] of Object.entries(nodes)) {
        if (box) {
          deltas[key] = {
            dx: crest.cx - box.cx,
            dy: crest.cy - box.cy,
          };
        }
      }

      const paths = [];
      if (nodes.partner) {
        paths.push({
          id: "partner-crest",
          d: buildVariedConnectorPath(nodes.partner.cx, nodes.partner.bottom + 8, crest.cx, crest.top - 10, {
            variant: "tight-hop",
            direction: 1,
            lift: 18,
          }),
        });
      }
      if (nodes.tahr) {
        paths.push({
          id: "tahr-crest",
          d: buildVariedConnectorPath(
            nodes.tahr.right - 8,
            nodes.tahr.cy + 14,
            crest.left + 10,
            crest.top + crest.height * 0.25,
            { variant: "offset-loop", direction: -1, loopAt: 0.45, loopSize: 16 },
          ),
        });
      }
      if (nodes.tamilNadu) {
        paths.push({
          id: "tn-crest",
          d: buildVariedConnectorPath(
            nodes.tamilNadu.right + 4,
            nodes.tamilNadu.cy,
            crest.left + 4,
            crest.cy,
            { variant: "tight-hop", direction: 1, lift: 22 },
          ),
        });
      }
      if (nodes.kolam) {
        paths.push({
          id: "kolam-crest",
          d: buildVariedConnectorPath(
            nodes.kolam.right - 4,
            nodes.kolam.cy - 16,
            crest.left + 14,
            crest.bottom - crest.height * 0.22,
            { variant: "s-bend", direction: 1, bend1: 32, bend2: -26 },
          ),
        });
      }
      if (nodes.football) {
        paths.push({
          id: "football-crest",
          d: buildVariedConnectorPath(
            nodes.football.cx + 12,
            nodes.football.top - 4,
            crest.cx - 8,
            crest.bottom + 14,
            { variant: "wide-arc", direction: -1, lift: 28 },
          ),
        });
      }
      if (nodes.sengandhal) {
        paths.push({
          id: "sengandhal-crest",
          d: buildVariedConnectorPath(
            nodes.sengandhal.left + 6,
            nodes.sengandhal.cy + 14,
            crest.right - 8,
            crest.top + crest.height * 0.24,
            { variant: "s-bend", direction: -1, bend1: 36, bend2: -28 },
          ),
        });
      }
      if (nodes.paddy) {
        paths.push({
          id: "paddy-crest",
          d: buildVariedConnectorPath(
            nodes.paddy.left - 4,
            nodes.paddy.cy,
            crest.right - 4,
            crest.cy + 6,
            { variant: "tight-hop", direction: -1, lift: 22 },
          ),
        });
      }
      if (nodes.shield) {
        paths.push({
          id: "shield-crest",
          d: buildVariedConnectorPath(
            nodes.shield.left + 6,
            nodes.shield.cy - 18,
            crest.right - 10,
            crest.bottom - crest.height * 0.22,
            { variant: "offset-loop", direction: 1, loopAt: 0.52, loopSize: 15 },
          ),
        });
      }

      setSvgMetrics({
        width: parentRect.width,
        height: parentRect.height,
        paths,
        deltas,
      });
    };

    const raf = window.requestAnimationFrame(computeConnectors);
    const observer = new ResizeObserver(computeConnectors);
    observer.observe(canvas);
    window.addEventListener("resize", computeConnectors);

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", computeConnectors);
    };
  }, []);

  const {
    crestSrc,
    crestAlt,
    signature,
    partnerNode,
    nilgiriTahr,
    tamilNaduHome,
    sikkuKolam,
    vintageFootball,
    sengandhalFlower,
    paddyStalks,
    warriorShield,
  } = CLUB_ECOSYSTEM_DATA;

  return (
    <div
      ref={canvasRef}
      className="relative z-10 mx-auto h-full w-full max-w-[1440px] px-4 py-4 2xl:max-w-[1620px]"
    >
      {/* Dynamic Varied-Bend SVG Connectors */}
      {svgMetrics.width > 0 ? (
        <motion.svg
          aria-hidden="true"
          viewBox={`0 0 ${svgMetrics.width} ${svgMetrics.height}`}
          style={{ opacity: connectorsOpacity }}
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <marker
              id="ecosystem-arrow"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 2 2 L 8 5 L 2 8"
                fill="none"
                stroke="#66142A"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {svgMetrics.paths.map((item) => (
            <path
              key={item.id}
              d={item.d}
              fill="none"
              stroke="#66142A"
              strokeWidth="1.65"
              strokeDasharray="3 4.5"
              strokeLinecap="round"
              strokeOpacity="0.72"
              markerEnd="url(#ecosystem-arrow)"
            />
          ))}
        </motion.svg>
      ) : null}

      {/* Asymmetrical Scattered Constellation Explaining the Club Crest */}
      <div className="relative z-10 h-full w-full">
        {/* Top-Center: ENOMOTIA Official Partner */}
        <div ref={partnerRef} className="absolute left-1/2 top-[2.5%] -translate-x-1/2">
          <PartnerCenterNode data={partnerNode} />
        </div>

        {/* 01 — Far Top-Left */}
        <ScatteredCrestNode
          nodeRef={tahrRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.tahr}
          item={nilgiriTahr}
          artSide="left"
          tiltClass="-rotate-3"
          className="absolute left-[1.5%] top-[5%] w-[18.5rem] xl:w-[21.5rem] 2xl:w-[24rem]"
        />

        {/* 02 — Mid-Left Near Crest */}
        <ScatteredCrestNode
          nodeRef={tamilNaduRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.tamilNadu}
          item={tamilNaduHome}
          artSide="left"
          tiltClass="rotate-3"
          className="absolute left-[4%] top-[37%] w-[17.5rem] xl:left-[8%] xl:w-[19.5rem] 2xl:w-[22rem]"
        />

        {/* 03 — Bottom-Left */}
        <ScatteredCrestNode
          nodeRef={kolamRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.kolam}
          item={sikkuKolam}
          artSide="left"
          tiltClass="-rotate-2"
          className="absolute bottom-[6%] left-[1.5%] w-[18.5rem] xl:w-[21rem] 2xl:w-[23.5rem]"
        />

        {/* 04 — Bottom Center */}
        <ScatteredCrestNode
          nodeRef={footballRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.football}
          item={vintageFootball}
          artSide="left"
          tiltClass="rotate-3"
          className="absolute bottom-[2%] left-[34%] w-[18rem] xl:w-[20rem] 2xl:w-[22.5rem]"
        />

        {/* 05 — Upper-Right */}
        <ScatteredCrestNode
          nodeRef={sengandhalRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.sengandhal}
          item={sengandhalFlower}
          artSide="right"
          tiltClass="rotate-3"
          className="absolute right-[1.5%] top-[6%] w-[18.5rem] xl:w-[21.5rem] 2xl:w-[24rem]"
        />

        {/* 06 — Mid-Right Near Crest */}
        <ScatteredCrestNode
          nodeRef={paddyRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.paddy}
          item={paddyStalks}
          artSide="right"
          tiltClass="-rotate-3"
          className="absolute right-[4%] top-[38%] w-[17.5rem] xl:right-[8%] xl:w-[19.5rem] 2xl:w-[22rem]"
        />

        {/* 07 — Bottom-Right */}
        <ScatteredCrestNode
          nodeRef={shieldRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.shield}
          item={warriorShield}
          artSide="right"
          tiltClass="rotate-2"
          className="absolute bottom-[5.5%] right-[1.5%] w-[18.5rem] xl:w-[21.5rem] 2xl:w-[24rem]"
        />

        {/* Dead Center: Dominant Club Crest & Signature */}
        <div className="absolute left-1/2 top-[46%] z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <motion.div
            ref={crestRef}
            style={{ scale: crestScale }}
            className="relative flex items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(102,20,42,0.14)_0%,transparent_70%)] p-2"
          >
            <Image
              src={crestSrc}
              alt={crestAlt}
              width={420}
              height={540}
              priority
              className="h-[180px] w-auto select-none object-contain drop-shadow-[0_24px_48px_rgba(34,30,30,0.24)] xl:h-[215px] 2xl:h-[260px]"
            />
          </motion.div>
          <p className="mt-0.5 font-accent text-3xl leading-none text-primary xl:text-4xl 2xl:text-[2.65rem]">
            {signature}
          </p>
        </div>
      </div>
    </div>
  );
}

const MOBILE_SCATTER_CLASSES = [
  "self-start w-[92%] sm:w-[78%] -rotate-1",
  "self-end w-[92%] sm:w-[78%] rotate-1",
  "self-start w-[90%] sm:w-[76%] -rotate-1",
  "self-end w-[92%] sm:w-[80%] rotate-1",
  "self-start w-[90%] sm:w-[78%] rotate-1",
  "self-end w-[90%] sm:w-[76%] -rotate-1",
  "self-start w-[92%] sm:w-[80%] rotate-1",
];

export function ClubEcosystemMobileFlow() {
  const {
    crestSrc,
    crestAlt,
    signature,
    partnerNode,
    nilgiriTahr,
    tamilNaduHome,
    sikkuKolam,
    vintageFootball,
    sengandhalFlower,
    paddyStalks,
    warriorShield,
  } = CLUB_ECOSYSTEM_DATA;

  const mobileItems = [
    nilgiriTahr,
    tamilNaduHome,
    sikkuKolam,
    vintageFootball,
    sengandhalFlower,
    paddyStalks,
    warriorShield,
  ];

  const [collapsedMap, setCollapsedMap] = useState({});

  const toggleItem = (key) => {
    setCollapsedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-8 px-[var(--section-padding-x)] py-14">
      <PartnerCenterNode data={partnerNode} />

      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(102,20,42,0.14)_0%,transparent_70%)] p-3">
          <Image
            src={crestSrc}
            alt={crestAlt}
            width={340}
            height={440}
            priority
            className="h-[170px] w-auto select-none object-contain drop-shadow-[0_18px_36px_rgba(34,30,30,0.2)] sm:h-[200px]"
          />
        </div>
        <p className="mt-1 font-accent text-3xl leading-none text-primary">{signature}</p>
      </div>

      <div className="flex w-full flex-col gap-6">
        {mobileItems.map((item, idx) => (
          <div key={item.eyebrow} className={MOBILE_SCATTER_CLASSES[idx % MOBILE_SCATTER_CLASSES.length]}>
            <CrestStoryBlock
              item={item}
              artSide={idx % 2 === 1 ? "right" : "left"}
              collapsed={Boolean(collapsedMap[item.eyebrow])}
              onToggle={() => toggleItem(item.eyebrow)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export const ClubEcosystemSection = ClubEcosystemMobileFlow;
