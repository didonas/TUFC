"use client";

import { ArrowRight, ArrowUpRight, Check, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ROUTES } from "@/constants";
import { CONTACT_DATA } from "@/data/contact";
import { cn } from "@/lib/utils";

export function ContactDeskList({ desks = CONTACT_DATA.desks }) {
  const [activeTrack, setActiveTrack] = useState(
    desks.items[0]?.routeValue ?? "Sponsorship",
  );

  useEffect(() => {
    const handleTrackChanged = (event) => {
      const nextTrack = event.detail?.track;
      if (nextTrack) {
        setActiveTrack(nextTrack);
      }
    };

    window.addEventListener("unitedfc:track-changed", handleTrackChanged);
    return () =>
      window.removeEventListener("unitedfc:track-changed", handleTrackChanged);
  }, []);

  const selectDesk = (routeValue) => {
    setActiveTrack(routeValue);
    window.dispatchEvent(
      new CustomEvent("unitedfc:select-track", {
        detail: { track: routeValue },
      }),
    );
  };

  const activeDesk =
    desks.items.find((item) => item.routeValue === activeTrack) ?? desks.items[0];

  return (
    <div className="space-y-5">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          01 / Role-Based Desks
        </span>
        <h2 className="mt-2 font-heading text-2xl font-bold leading-tight text-heading sm:text-3xl">
          Pick a Desk to Sync Form
        </h2>
        <p className="mt-2 font-body text-sm leading-relaxed text-heading/75">
          Select any operational desk below to pre-route your inquiry on the right.
        </p>
      </div>

      {/* 4 Compact Selectable Desk Tiles */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {desks.items.map((item) => {
          const isActive = activeTrack === item.routeValue;

          return (
            <button
              key={item.code}
              type="button"
              onClick={() => selectDesk(item.routeValue)}
              aria-pressed={isActive}
              className={cn(
                "group flex cursor-pointer flex-col justify-between gap-3 rounded-[6px] p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                isActive
                  ? "bg-primary text-on-primary shadow-[0_12px_28px_rgba(102,20,42,0.22)]"
                  : "bg-background text-heading hover:bg-surface",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "font-sports text-xl leading-none tracking-wider",
                    isActive ? "text-accent" : "text-primary",
                  )}
                >
                  {item.code}
                </span>

                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-[4px] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]",
                    isActive
                      ? "bg-background/15 text-on-primary"
                      : "bg-section text-primary",
                  )}
                >
                  {isActive ? (
                    <>
                      <Check size={10} strokeWidth={2.5} aria-hidden="true" />
                      <span>Active</span>
                    </>
                  ) : (
                    <span>Select</span>
                  )}
                </span>
              </div>

              <div>
                <h3
                  className={cn(
                    "font-heading text-lg font-bold",
                    isActive ? "text-on-primary" : "text-heading",
                  )}
                >
                  {item.title}
                </h3>
                <p
                  className={cn(
                    "mt-0.5 break-all text-xs font-medium",
                    isActive ? "text-on-primary/85" : "text-primary",
                  )}
                >
                  {item.email}
                </p>
              </div>

              <span
                className={cn(
                  "text-[11px] font-semibold",
                  isActive ? "text-on-primary/80" : "text-heading/65",
                )}
              >
                SLA: {item.sla}
              </span>
            </button>
          );
        })}
      </div>

      {/* Single Active Desk Brief */}
      {activeDesk ? (
        <div className="space-y-3 rounded-[6px] bg-background p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
              {activeDesk.deskName}
            </span>
            <Link
              href={ROUTES.JOIN}
              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:text-primary-hover"
            >
              <span>Membership Tiers</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <p className="font-body text-xs leading-relaxed text-heading/80 sm:text-sm">
            {activeDesk.explanation}
          </p>

          <div className="rounded-[4px] bg-section px-3.5 py-2.5 text-xs font-semibold text-heading">
            Scope: <span className="font-medium text-heading/80">{activeDesk.scope}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function VolunteerApplyButton() {
  const handleApply = () => {
    window.dispatchEvent(
      new CustomEvent("unitedfc:select-track", {
        detail: { track: "Volunteers" },
      }),
    );
    window.dispatchEvent(
      new CustomEvent("unitedfc:track-changed", {
        detail: { track: "Volunteers" },
      }),
    );
    document
      .getElementById("contact-channels")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <button
      type="button"
      onClick={handleApply}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span>Apply as Volunteer</span>
      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}

export function ContactInfoExplorer({ groundOps, volunteers }) {
  const [activeTab, setActiveTab] = useState("ground");
  const trimmedGroundOps = groundOps.items.filter((item) => item.code !== "OPS-04");

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#volunteers") {
        setActiveTab("volunteers");
      } else if (window.location.hash === "#matchday-desk-info") {
        setActiveTab("ground");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const tabs = [
    { id: "ground", label: "Ground & Trial Info" },
    { id: "volunteers", label: "Volunteer Crew (4)" },
  ];

  return (
    <section
      id="volunteers"
      className="scroll-mt-24 pt-6 pb-16 sm:pt-8 sm:pb-20"
      aria-label="Ground Protocols and Volunteer Crew"
    >
      <div
        id={groundOps.id}
        className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)] scroll-mt-24"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              02 / Operations & Crew
            </span>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
              Ground Rules & Volunteer Roles
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Contact operations sections"
            className="grid w-full grid-cols-2 gap-1.5 rounded-[6px] bg-section p-1 md:w-auto md:min-w-[340px]"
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
                  className={`rounded-[4px] px-3 py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-xs ${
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

        {/* TAB 1: CHENNAI GROUND & TRIAL PROTOCOLS */}
        {activeTab === "ground" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {trimmedGroundOps.map((item) => (
                <article
                  key={item.code}
                  className="flex h-full flex-col justify-between gap-4 rounded-[6px] bg-section p-5 sm:p-6"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sports text-2xl leading-none tracking-wider text-primary">
                        {item.code}
                      </span>
                      <span className="rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-heading/75">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold leading-snug text-heading">
                      {item.title}
                    </h3>
                    <p className="font-body text-xs leading-relaxed text-heading/75 sm:text-sm">
                      {item.summary}
                    </p>
                  </div>

                  <div className="rounded-[4px] bg-surface p-3.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold uppercase tracking-[0.1em] text-primary">
                        {item.detailLabel}
                      </span>
                      <span className="font-semibold text-heading/75">
                        {item.cadence}
                      </span>
                    </div>
                    <p className="mt-1 leading-relaxed text-heading/80">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex items-start gap-3 rounded-[6px] bg-[#FEF5E7] p-4 text-[#9A5B13] sm:p-5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em]">
                  {groundOps.footerNote.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                  {groundOps.footerNote.text}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: VOLUNTEERS CREW */}
        {activeTab === "volunteers" && (
          <div className="space-y-4">
            <div className="flex flex-col justify-between gap-4 rounded-[6px] bg-section p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  Matchday Reporting
                </span>
                <p className="font-heading text-base font-bold text-heading sm:text-lg">
                  {volunteers.title}
                </p>
                <p className="font-body text-xs text-heading/75 sm:text-sm">
                  {volunteers.onboardingSummary}
                </p>
              </div>

              <VolunteerApplyButton />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {volunteers.roles.map((role) => (
                <article
                  key={role.number}
                  className="flex h-full flex-col justify-between gap-4 rounded-[6px] bg-section p-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-surface font-sports text-lg leading-none text-primary">
                        {role.number}
                      </span>
                      <span className="rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-heading/75">
                        {role.tag}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-bold leading-snug text-heading sm:text-lg">
                      {role.title}
                    </h3>
                    <p className="font-body text-xs leading-relaxed text-heading/75">
                      {role.description}
                    </p>
                  </div>

                  <div className="rounded-[4px] bg-surface px-3 py-2 text-xs">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                      {role.windowLabel}
                    </p>
                    <p className="mt-0.5 font-semibold text-heading">
                      {role.window}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
