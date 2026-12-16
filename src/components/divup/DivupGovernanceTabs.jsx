"use client";

import { CalendarCheck, CheckCircle2, Flag, ShieldCheck, Users } from "lucide-react";
import { useRef, useState } from "react";
import {
  DIVUP_MATCH_STANDARDS,
  DIVUP_OPPONENT_SELECTION,
  DIVUP_ROAD_TO_CFA,
  DIVUP_SEASON_REGULATIONS,
} from "@/data/divup";

const GOVERNANCE_TRACKS = [
  {
    key: "regulations",
    tabLabel: "Season Rules",
    icon: CalendarCheck,
    data: DIVUP_SEASON_REGULATIONS,
  },
  {
    key: "standards",
    tabLabel: "What Counts",
    icon: ShieldCheck,
    data: DIVUP_MATCH_STANDARDS,
  },
  {
    key: "selection",
    tabLabel: "Fan Polls",
    icon: Users,
    data: DIVUP_OPPONENT_SELECTION,
  },
  {
    key: "road-to-cfa",
    tabLabel: "Road to CFA",
    icon: Flag,
    data: DIVUP_ROAD_TO_CFA,
  },
];

export function DivupGovernanceTabs() {
  const [activeKey, setActiveKey] = useState(GOVERNANCE_TRACKS[0].key);
  const tabRefs = useRef([]);
  const current =
    GOVERNANCE_TRACKS.find((track) => track.key === activeKey) ?? GOVERNANCE_TRACKS[0];

  const handleTabKeyDown = (event, index) => {
    const count = GOVERNANCE_TRACKS.length;
    let nextIndex = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveKey(GOVERNANCE_TRACKS[nextIndex].key);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
          04 / FAN GUIDE &amp; RULES
        </p>
        <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-4xl">
          {current.data.title}
        </h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
          {current.data.subtitle}
        </p>

        <div
          role="tablist"
          aria-label="DIVUP key rules and CFA pathway"
          aria-orientation="vertical"
          className="mt-7 grid grid-cols-2 gap-2.5 lg:grid-cols-1"
        >
          {GOVERNANCE_TRACKS.map((track, index) => {
            const isSelected = track.key === current.key;
            const TrackIcon = track.icon;
            return (
              <button
                key={track.key}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`governance-tab-${track.key}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="governance-tabpanel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveKey(track.key)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-[6px] px-4 py-3.5 text-left font-subheading text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm ${
                  isSelected
                    ? "bg-primary text-on-primary"
                    : "bg-background text-heading hover:bg-section hover:text-primary"
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <TrackIcon
                    size={16}
                    aria-hidden="true"
                    className={isSelected ? "text-accent" : "text-primary"}
                  />
                  <span>{track.tabLabel}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="governance-tabpanel"
        role="tabpanel"
        aria-labelledby={`governance-tab-${current.key}`}
        tabIndex={0}
        className="rounded-[6px] bg-background p-6 sm:p-8 lg:col-span-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {current.data.items.map((item) => (
            <div key={item.number} className="rounded-[6px] bg-section p-5">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="shrink-0 text-primary" aria-hidden="true" />
                <h3 className="font-subheading text-base font-extrabold text-heading sm:text-lg">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2 font-body text-sm leading-relaxed text-text">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-[6px] bg-[#FDF6E3] p-5 text-heading">
          <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C6212]">
            {current.data.callout.label}
          </p>
          <p className="mt-1.5 font-body text-sm font-medium leading-relaxed text-heading">
            {current.data.callout.text}
          </p>
        </div>
      </div>
    </div>
  );
}
