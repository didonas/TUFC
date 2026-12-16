"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Coins,
  FileSpreadsheet,
  ShieldCheck,
  Users,
  Vote,
} from "lucide-react";

const METRIC_TONE_STYLES = {
  maroon: {
    pill: "bg-primary/10 text-primary",
    value: "text-primary",
  },
  emerald: {
    pill: "bg-[#EEF6EE] text-[#1E5631]",
    value: "text-[#1E5631]",
  },
  amber: {
    pill: "bg-[#FEF5E7] text-[#9A5B13]",
    value: "text-[#9A5B13]",
  },
  slate: {
    pill: "bg-[#EAF1F8] text-[#1E4D7B]",
    value: "text-[#1E4D7B]",
  },
};

const PILLAR_ICONS = {
  "01": ShieldCheck,
  "02": Vote,
  "03": Coins,
  "04": Users,
};

const LEDGER_CATEGORY_STYLES = {
  PERIOD: "bg-surface text-heading",
  INFLOW: "bg-[#EEF6EE] text-[#1E5631]",
  SPORTING: "bg-primary/10 text-primary",
  GOVERNANCE: "bg-[#EAF1F8] text-[#1E4D7B]",
  RESERVE: "bg-[#FEF5E7] text-[#9A5B13]",
  VERIFICATION: "bg-surface text-heading/80",
};

export function FanOwnedHub({ data }) {
  const { heroMetrics, corePillars, safeguards, governanceCycle, transparencyReport } =
    data;

  const [activeTab, setActiveTab] = useState("safeguards");
  const [expandedRule, setExpandedRule] = useState(null);
  const [showLedgerNotes, setShowLedgerNotes] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#transparency-report") {
        setActiveTab("accounts");
      } else if (window.location.hash === "#governance-cycle") {
        setActiveTab("cycle");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const tabs = [
    { id: "safeguards", label: "Club Rules (4)" },
    { id: "cycle", label: "Annual Cycle" },
    { id: "accounts", label: "Year 01 Accounts" },
  ];

  return (
    <div className="rounded-t-[16px] bg-background shadow-[0_-12px_40px_rgba(34,30,30,0.08)]">
      {/* 4 KEY SNAPSHOT METRICS */}
      <section className="pt-10 pb-8 sm:pt-14 sm:pb-10" aria-label="Ownership Snapshot">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {heroMetrics.map((metric) => {
              const tone = METRIC_TONE_STYLES[metric.tone] || METRIC_TONE_STYLES.maroon;
              return (
                <div
                  key={metric.label}
                  className="flex flex-col justify-between rounded-[6px] bg-section p-4 sm:p-5"
                >
                  <span
                    className={`w-fit rounded-[4px] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase ${tone.pill}`}
                  >
                    {metric.label}
                  </span>
                  <p
                    className={`mt-3 font-heading text-2xl font-extrabold leading-none tracking-tight sm:text-3xl ${tone.value}`}
                  >
                    {metric.value}
                  </p>
                  <p className="mt-2 font-body text-xs font-medium text-heading/70">
                    {metric.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 01: SIMPLE PLAIN-LANGUAGE PILLARS */}
      <section className="py-8 sm:py-10" aria-label="How Fan Ownership Works">
        <div className="mx-auto w-full max-w-[var(--container-max)] space-y-5 px-[var(--section-padding-x)]">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                01 / Basics
              </span>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
                How It Works
              </h2>
            </div>
            <span className="rounded-[4px] bg-section px-3 py-1 text-xs font-bold tracking-[0.1em] uppercase text-heading/70">
              4 Core Principles
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {corePillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.number] || ShieldCheck;
              return (
                <article
                  key={pillar.number}
                  className="flex flex-col justify-between gap-4 rounded-[6px] bg-section p-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] bg-surface text-primary">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="rounded-[4px] bg-background px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-heading/70">
                        {pillar.tag}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold leading-snug text-heading">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-xs leading-relaxed text-heading/75 sm:text-sm">
                      {pillar.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 02: TABBED CHARTER RULES, ANNUAL CYCLE & YEAR 01 ACCOUNTS */}
      <section
        id="transparency-report"
        className="scroll-mt-24 py-8 sm:py-12"
        aria-label="Governance and Transparency Explorer"
      >
        <div className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                02 / Charter & Ledger
              </span>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
                Rules, Cycle & Accounts
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Fan ownership governance sections"
              className="grid w-full grid-cols-3 gap-1.5 rounded-[6px] bg-section p-1 md:w-auto md:min-w-[420px]"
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
                    className={`rounded-[4px] px-3 py-2.5 text-center text-[11px] font-bold tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-xs ${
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

          {/* TAB 1: COMPACT EXPANDABLE CLUB RULES */}
          {activeTab === "safeguards" && (
            <div className="space-y-3">
              {safeguards.rules.map((rule) => {
                const isOpen = expandedRule === rule.code;

                return (
                  <div
                    key={rule.code}
                    className="overflow-hidden rounded-[6px] bg-section transition-colors hover:bg-surface/75"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setExpandedRule(isOpen ? null : rule.code)
                      }
                      className="flex w-full flex-col justify-between gap-3 p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-row sm:items-center sm:px-6"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-[4px] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase transition-colors ${
                            isOpen
                              ? "bg-primary text-on-primary"
                              : "bg-surface text-primary"
                          }`}
                        >
                          {rule.code}
                        </span>
                        <h3 className="font-heading text-base font-bold text-heading sm:text-lg">
                          {rule.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <span className="rounded-[4px] bg-background px-3 py-1 text-[11px] font-bold tracking-[0.1em] uppercase text-primary">
                          {rule.threshold}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-[4px] bg-background px-2.5 py-1 text-[11px] font-bold uppercase text-heading/75">
                          <span>{isOpen ? "Hide" : "Read"}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="bg-surface px-5 py-4 sm:px-6 sm:py-5">
                        <p className="font-body text-sm leading-relaxed text-heading/85">
                          {rule.detail}
                        </p>
                        <p className="mt-3 inline-block rounded-[4px] bg-background px-3 py-1.5 text-xs font-semibold text-primary">
                          {rule.enforcement}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: ANNUAL GOVERNANCE CYCLE */}
          {activeTab === "cycle" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {governanceCycle.stages.map((stage) => (
                <article
                  key={stage.step}
                  className="flex flex-col justify-between gap-4 rounded-[6px] bg-section p-5 sm:p-6"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-sports text-3xl leading-none tracking-wider text-primary">
                        {stage.step}
                      </span>
                      <span className="rounded-[4px] bg-surface px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-primary">
                        {stage.cadence}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                      {stage.title}
                    </h3>
                    <p className="font-body text-xs leading-relaxed text-heading/75 sm:text-sm">
                      {stage.detail}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 rounded-[6px] bg-surface p-3.5">
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-heading/60">
                        Who Votes
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-heading">
                        {stage.access}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-heading/60">
                        Output
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-heading">
                        {stage.deliverable}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* TAB 3: COMPACT YEAR 01 TRANSPARENCY LEDGER */}
          {activeTab === "accounts" && (
            <div className="space-y-4">
              <div className="rounded-[6px] bg-section p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-3 pb-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2.5">
                    <FileSpreadsheet
                      className="h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-heading text-base font-bold text-heading sm:text-lg">
                        {transparencyReport.statusPanel.period}
                      </p>
                      <p className="text-xs text-heading/70">
                        {transparencyReport.statusPanel.basis}
                      </p>
                    </div>
                  </div>

                  <span className="w-fit rounded-[4px] bg-[#FEF5E7] px-3 py-1 text-[11px] font-bold tracking-[0.12em] uppercase text-[#9A5B13]">
                    Pre-Revenue • Figures Start After Gateway Launch
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {transparencyReport.ledgerRows.map((row) => {
                    const catClass =
                      LEDGER_CATEGORY_STYLES[row.category] ||
                      "bg-surface text-heading";
                    return (
                      <div
                        key={row.code}
                        className="flex items-center justify-between gap-3 rounded-[4px] bg-surface px-4 py-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-heading/55">
                              {row.code}
                            </span>
                            <span
                              className={`rounded-[3px] px-1.5 py-0.5 text-[9px] font-bold tracking-[0.12em] uppercase ${catClass}`}
                            >
                              {row.category}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-xs font-bold text-heading sm:text-sm">
                            {row.label}
                          </p>
                        </div>

                        <span className="shrink-0 font-sports text-2xl leading-none text-heading sm:text-3xl">
                          {row.value}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowLedgerNotes((prev) => !prev)}
                    aria-expanded={showLedgerNotes}
                    className="inline-flex items-center gap-1.5 rounded-[4px] bg-background px-3 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-heading transition-colors hover:bg-secondary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>
                      {showLedgerNotes ? "Hide Ledger Notes" : "How to Read This Ledger"}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        showLedgerNotes ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <span className="text-xs font-medium text-heading/65">
                    {transparencyReport.statusPanel.auditState}
                  </span>
                </div>

                {showLedgerNotes && (
                  <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                    {transparencyReport.methodology.items.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-[4px] bg-background p-4"
                      >
                        <p className="text-xs font-bold text-primary">
                          {item.title}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-heading/75">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 03: CLEAN ACTION STRIP */}
      <section className="pt-4 pb-16 sm:pt-6 sm:pb-20">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[6px] bg-primary p-6 text-on-primary sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-1">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-accent">
                Supporter Membership
              </p>
              <h3 className="font-heading text-xl font-bold text-on-primary sm:text-2xl">
                Be part of United Thamizhagam FC from Year 01.
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={transparencyReport.ctas.primary.href}
                className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-xs font-bold tracking-[0.14em] uppercase text-primary transition-colors hover:bg-section focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                <span>{transparencyReport.ctas.primary.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={transparencyReport.ctas.secondary.href}
                className="inline-flex items-center gap-2 rounded-full bg-primary-hover px-6 py-3 text-xs font-bold tracking-[0.14em] uppercase text-on-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                <span>{transparencyReport.ctas.secondary.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
