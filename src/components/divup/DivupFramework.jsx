import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Flame,
  MinusCircle,
  Shield,
  Target,
  TrendingDown,
  TrendingUp,
  Trophy,
  XCircle,
} from "lucide-react";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import {
  DIVUP_POINTS,
  DIVUP_SEASON_RECORDS,
  DIVUP_STRUCTURE,
} from "@/data/divup";
import { DivupFiveSpotlight } from "./DivupFiveSpotlight";
import { DivupGovernanceTabs } from "./DivupGovernanceTabs";

const CONTAINER_CLASSES =
  "mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]";

const SIMPLE_EXPLAIN_STEPS = [
  {
    step: "01",
    icon: CalendarCheck,
    title: "Play 10 Matches",
    detail: "Every season is 10 real 11v11 friendlies against independent Chennai clubs.",
    pill: "10 Fixtures",
    pillTone: "bg-[#EBF7F0] text-[#166534]",
  },
  {
    step: "02",
    icon: Target,
    title: "Win +3 • Draw +1 • Loss 0",
    detail: "Simple match math out of 30 max points. No hidden bonuses or multipliers.",
    pill: "Max 30 Pts",
    pillTone: "bg-[#FEF5E7] text-[#9A5B13]",
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Climb DIVUP5 → CFA",
    detail: "Hit your division target after Match 10 to unlock the next level upward.",
    pill: "5 Tiers + CFA",
    pillTone: "bg-[#FDF6E3] text-[#8C6212]",
  },
];

function SimpleExplainAndLadderSection() {
  const orderedDivisions = [...DIVUP_STRUCTURE.divisions].reverse();

  return (
    <section id="concept" className="scroll-mt-24 bg-section py-20 md:py-24">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 Columns: Crystal-Clear Fan Explanation */}
          <div className="lg:col-span-6">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              01 / SIMPLE EXPLANATION
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
              What is DIVUP? Five Steps to Earn Our League Spot.
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              Before entering official Chennai league football, United Thamizhagam FC proves itself
              on the pitch through five self-run tiers. Finish strong over 10 matches to level up.
            </p>

            <div className="mt-8 space-y-3.5">
              {SIMPLE_EXPLAIN_STEPS.map((item) => {
                const StepIcon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 rounded-[6px] bg-background p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-primary text-on-primary">
                      <StepIcon size={18} aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-subheading text-base font-extrabold text-heading sm:text-lg">
                          {item.title}
                        </h3>
                        <span
                          className={`rounded-[6px] px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] ${item.pillTone}`}
                        >
                          {item.pill}
                        </span>
                      </div>
                      <p className="mt-1.5 font-body text-sm leading-relaxed text-text">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 6 Columns: Visual 5-Division Climb Ladder */}
          <div className="rounded-[6px] bg-background p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  THE 5-TIER LADDER
                </p>
                <h3 className="mt-1 font-heading text-2xl font-extrabold text-heading">
                  Start at DIVUP5. Aim for CFA.
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#FDF6E3] px-3 py-1.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C6212]">
                <Trophy size={13} aria-hidden="true" />
                <span>CFA Target</span>
              </span>
            </div>

            <div className="mt-6 space-y-2.5">
              {orderedDivisions.map((tier) => (
                <div
                  key={tier.name}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-[6px] px-4 py-3.5 transition-colors ${
                    tier.isStart
                      ? "bg-primary text-on-primary shadow-[0_12px_28px_rgba(102,20,42,0.18)]"
                      : "bg-section text-heading"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-[6px] font-sports text-lg leading-none ${
                        tier.isStart
                          ? "bg-background text-primary"
                          : "bg-background text-heading"
                      }`}
                    >
                      {tier.name.replace("DIVUP", "")}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-subheading text-base font-extrabold tracking-tight">
                          {tier.name}
                        </span>
                        {tier.isStart ? (
                          <span className="inline-flex items-center gap-1 rounded-[6px] bg-[#FDF6E3] px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-[#8C6212]">
                            <Flame size={11} aria-hidden="true" />
                            <span>We Are Here</span>
                          </span>
                        ) : null}
                      </div>
                      <p
                        className={`font-body text-xs ${
                          tier.isStart ? "text-on-primary/85" : "text-text"
                        }`}
                      >
                        10 Matches &bull; Max 30 Pts
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 font-subheading text-xs font-bold tabular-nums ${
                        tier.isStart
                          ? "bg-background/15 text-accent"
                          : "bg-[#EBF7F0] text-[#166534]"
                      }`}
                    >
                      <ArrowUpRight size={13} aria-hidden="true" />
                      <span>{tier.threshold}+</span>
                    </span>
                  </div>
                </div>
              ))}

              {/* Final Destination Step */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[6px] bg-[#FDF6E3] px-4 py-3.5 text-heading">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#8C6212] text-on-primary">
                    <Trophy size={15} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-subheading text-sm font-extrabold uppercase tracking-[0.06em] text-[#6B4A0B]">
                      CFA Fourth Division
                    </p>
                    <p className="font-body text-xs text-heading">
                      Unlocked after completing DIVUP1 (26–30 pts)
                    </p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-[#8C6212]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function PointsThresholdsTableSection() {
  return (
    <section id="points" className="scroll-mt-24 bg-background py-20 md:py-24">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 Columns: Simple Points Legend */}
          <div className="lg:col-span-4">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              02 / POINTS &amp; THRESHOLDS
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-4xl">
              How Points Decide Promotion.
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
              Every division sets clear 10-match targets. Hit green to move up, stay in amber to
              hold your spot, or drop if you finish in red.
            </p>

            {/* Color-Coded Match Points Key */}
            <div className="mt-6 space-y-2.5 rounded-[6px] bg-section p-5">
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                POINTS PER MATCH
              </p>

              <div className="flex items-center justify-between rounded-[6px] bg-background px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-subheading text-sm font-bold text-heading">
                  <CheckCircle2 size={16} className="text-[#166534]" aria-hidden="true" />
                  <span>Win</span>
                </span>
                <span className="rounded-[6px] bg-[#EBF7F0] px-2.5 py-0.5 font-sports text-lg tracking-wide text-[#166534]">
                  +3 PTS
                </span>
              </div>

              <div className="flex items-center justify-between rounded-[6px] bg-background px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-subheading text-sm font-bold text-heading">
                  <MinusCircle size={16} className="text-[#9A5B13]" aria-hidden="true" />
                  <span>Draw</span>
                </span>
                <span className="rounded-[6px] bg-[#FEF5E7] px-2.5 py-0.5 font-sports text-lg tracking-wide text-[#9A5B13]">
                  +1 PT
                </span>
              </div>

              <div className="flex items-center justify-between rounded-[6px] bg-background px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-subheading text-sm font-bold text-heading">
                  <XCircle size={16} className="text-[#991B1B]" aria-hidden="true" />
                  <span>Loss</span>
                </span>
                <span className="rounded-[6px] bg-[#FDECEC] px-2.5 py-0.5 font-sports text-lg tracking-wide text-[#991B1B]">
                  0 PTS
                </span>
              </div>
            </div>
          </div>

          {/* Right 8 Columns: High-Clarity Division Threshold Table */}
          <div className="rounded-[6px] bg-section p-5 sm:p-8 lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-heading text-xl font-extrabold text-heading sm:text-2xl">
                10-Match Targets by Division
              </h3>
              <span className="font-subheading text-xs font-bold uppercase tracking-[0.14em] text-primary">
                Out of 30 Possible Pts
              </span>
            </div>

            {/* Mobile Stacked Cards (zero horizontal overflow) */}
            <div className="space-y-2.5 sm:hidden">
              {DIVUP_POINTS.rows.map((row) => {
                const isCurrent = row.division === "DIVUP5";
                const isNoDrop = row.relegation === "Not applicable";

                return (
                  <div
                    key={row.division}
                    className={`rounded-[6px] p-4 ${isCurrent ? "bg-surface/90" : "bg-background"}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-subheading text-base font-extrabold ${
                          isCurrent ? "text-primary" : "text-heading"
                        }`}
                      >
                        {row.division}
                      </span>
                      {isCurrent ? (
                        <span className="rounded-[6px] bg-primary px-2 py-0.5 font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-on-primary">
                          Active
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      <div className="rounded-[6px] bg-[#EBF7F0] p-2">
                        <span className="block font-subheading text-[9px] font-bold uppercase tracking-[0.1em] text-[#166534]">
                          Promote
                        </span>
                        <span className="mt-0.5 block font-body text-xs font-bold tabular-nums text-[#166534]">
                          {row.promotion}
                        </span>
                      </div>
                      <div className="rounded-[6px] bg-[#FEF5E7] p-2">
                        <span className="block font-subheading text-[9px] font-bold uppercase tracking-[0.1em] text-[#9A5B13]">
                          Stay
                        </span>
                        <span className="mt-0.5 block font-body text-xs font-semibold tabular-nums text-[#9A5B13]">
                          {row.retention}
                        </span>
                      </div>
                      <div
                        className={`rounded-[6px] p-2 ${
                          isNoDrop ? "bg-section" : "bg-[#FDECEC]"
                        }`}
                      >
                        <span
                          className={`block font-subheading text-[9px] font-bold uppercase tracking-[0.1em] ${
                            isNoDrop ? "text-text" : "text-[#991B1B]"
                          }`}
                        >
                          Drop
                        </span>
                        <span
                          className={`mt-0.5 block font-body text-xs font-semibold tabular-nums ${
                            isNoDrop ? "text-text" : "text-[#991B1B]"
                          }`}
                        >
                          {isNoDrop ? "Floor" : row.relegation}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="hidden overflow-x-auto rounded-[6px] bg-background p-4 sm:block sm:p-5">
              <table className="w-full min-w-[500px] text-left" aria-label={DIVUP_POINTS.title}>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="pb-4 pl-2 pr-4 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-primary"
                    >
                      Division
                    </th>
                    <th
                      scope="col"
                      className="pb-4 pr-4 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-[#166534]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <TrendingUp size={14} aria-hidden="true" />
                        <span>Promote Up</span>
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="pb-4 pr-4 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-[#9A5B13]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Shield size={14} aria-hidden="true" />
                        <span>Stay Same</span>
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="pb-4 pr-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-[#991B1B]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <TrendingDown size={14} aria-hidden="true" />
                        <span>Drop Down</span>
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {DIVUP_POINTS.rows.map((row) => {
                    const isCurrent = row.division === "DIVUP5";
                    const isNoDrop = row.relegation === "Not applicable";

                    return (
                      <tr
                        key={row.division}
                        className={isCurrent ? "bg-surface/80" : "odd:bg-section/45"}
                      >
                        <td className="rounded-l-[6px] py-3.5 pl-3 pr-4">
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-subheading text-base font-extrabold ${
                                isCurrent ? "text-primary" : "text-heading"
                              }`}
                            >
                              {row.division}
                            </span>
                            {isCurrent ? (
                              <span className="rounded-[6px] bg-primary px-2 py-0.5 font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-on-primary">
                                Active
                              </span>
                            ) : null}
                          </div>
                        </td>
                        <td className="py-3.5 pr-4">
                          <span className="inline-flex rounded-[6px] bg-[#EBF7F0] px-2.5 py-1 font-body text-xs font-bold tabular-nums text-[#166534] sm:text-sm">
                            {row.promotion} pts
                          </span>
                        </td>
                        <td className="py-3.5 pr-4">
                          <span className="inline-flex rounded-[6px] bg-[#FEF5E7] px-2.5 py-1 font-body text-xs font-semibold tabular-nums text-[#9A5B13] sm:text-sm">
                            {row.retention} pts
                          </span>
                        </td>
                        <td className="rounded-r-[6px] py-3.5 pr-2">
                          <span
                            className={`inline-flex rounded-[6px] px-2.5 py-1 font-body text-xs font-semibold tabular-nums sm:text-sm ${
                              isNoDrop
                                ? "bg-section text-text"
                                : "bg-[#FDECEC] text-[#991B1B]"
                            }`}
                          >
                            {isNoDrop ? "No drop (Floor)" : `${row.relegation} pts`}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="mt-4 font-body text-xs leading-relaxed text-heading sm:text-sm">
              <strong className="font-bold text-primary">DIVUP1 Completion:</strong> Scoring{" "}
              <strong className="text-[#166534]">26–30 points</strong> in DIVUP1 completes the
              ladder and activates our CFA Fourth Division application target.
            </p>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function SeasonRecordsSection() {
  const pointsValue =
    DIVUP_SEASON_RECORDS.scorecardStats.find((s) => s.label === "Points / Target")?.value ??
    "3 / 18";
  const [earnedRaw, targetRaw] = pointsValue.split("/").map((v) => Number(v.trim()) || 0);
  const progressPct = targetRaw > 0 ? Math.min(100, Math.round((earnedRaw / targetRaw) * 100)) : 0;

  return (
    <section
      id={DIVUP_SEASON_RECORDS.id}
      className="scroll-mt-24 bg-primary py-20 text-on-primary md:py-24"
    >
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-accent">
              03 / LIVE SEASON LOG
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-on-primary sm:text-5xl">
              Season 01 Match Tracker.
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-on-primary/85 sm:text-base">
              Synced directly with our shared Matches ledger so every goal, score, and point updates
              in one place.
            </p>

            {/* Promotion Target Progress Meter */}
            <div className="mt-6 rounded-[6px] bg-background p-5 text-heading">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  DIVUP5 Promotion Progress
                </span>
                <span className="font-sports text-2xl leading-none tracking-wide text-heading tabular-nums">
                  {earnedRaw} / {targetRaw} PTS
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Points toward DIVUP5 promotion"
                aria-valuenow={earnedRaw}
                aria-valuemin={0}
                aria-valuemax={targetRaw || 18}
                className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-section"
              >
                <div
                  className="h-full rounded-full bg-[#166534] transition-[width] duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3.5">
              {DIVUP_SEASON_RECORDS.scorecardStats.slice(0, 4).map((stat) => (
                <div key={stat.label} className="rounded-[6px] bg-background p-4 text-heading">
                  <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 font-sports text-3xl leading-none tracking-wide text-heading tabular-nums">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* Mobile Compact Match Tracker Cards */}
            <div className="space-y-2.5 sm:hidden">
              {DIVUP_SEASON_RECORDS.fixtures.map((fixture) => {
                const isWin = fixture.points === "3";
                const isScheduled = fixture.result === "Scheduled";

                return (
                  <div
                    key={fixture.md}
                    className="flex items-center justify-between gap-3 rounded-[6px] bg-background p-4 text-heading"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-sports text-lg tracking-wider text-primary">
                          {fixture.md}
                        </span>
                        <span className="truncate font-body text-sm font-semibold text-heading">
                          {fixture.opponent}
                        </span>
                      </div>
                      <div className="mt-1.5">
                        {isWin ? (
                          <span className="inline-flex rounded-[6px] bg-[#EBF7F0] px-2.5 py-0.5 font-subheading text-[11px] font-bold tabular-nums text-[#166534]">
                            WIN {fixture.result}
                          </span>
                        ) : fixture.isNext ? (
                          <span className="inline-flex rounded-[6px] bg-[#FDF6E3] px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-[#8C6212]">
                            Next &bull; {fixture.date}
                          </span>
                        ) : isScheduled ? (
                          <span className="inline-flex rounded-[6px] bg-section px-2.5 py-0.5 font-subheading text-[10px] font-semibold uppercase tracking-[0.1em] text-heading">
                            {fixture.date}
                          </span>
                        ) : (
                          <span className="font-body text-xs tabular-nums text-text">
                            {fixture.result}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="shrink-0 font-sports text-xl tracking-wide tabular-nums text-heading">
                      {fixture.points === "—" ? "—" : `+${fixture.points}`}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="hidden rounded-[6px] bg-background p-5 text-heading sm:block sm:p-7">
              <div className="overflow-x-auto">
                <table
                  className="w-full min-w-[420px] text-left"
                  aria-label={DIVUP_SEASON_RECORDS.title}
                >
                  <thead>
                    <tr>
                      {DIVUP_SEASON_RECORDS.tableHeaders.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="pb-4 pr-4 font-subheading text-xs font-bold uppercase tracking-[0.18em] text-primary last:pr-0 last:text-right"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {DIVUP_SEASON_RECORDS.fixtures.map((fixture) => {
                      const isWin = fixture.points === "3";
                      const isScheduled = fixture.result === "Scheduled";

                      return (
                        <tr key={fixture.md} className="odd:bg-section/50">
                          <td className="rounded-l-[6px] py-3 pl-2.5 pr-4 font-sports text-xl tracking-wider text-primary">
                            {fixture.md}
                          </td>
                          <td className="py-3 pr-4 font-body text-sm font-semibold text-heading">
                            {fixture.opponent}
                          </td>
                          <td className="py-3 pr-4">
                            {isWin ? (
                              <span className="inline-flex rounded-[6px] bg-[#EBF7F0] px-2.5 py-0.5 font-subheading text-xs font-bold tabular-nums text-[#166534]">
                                WIN {fixture.result}
                              </span>
                            ) : fixture.isNext ? (
                              <span className="inline-flex rounded-[6px] bg-[#FDF6E3] px-2.5 py-0.5 font-subheading text-[11px] font-bold uppercase tracking-[0.12em] text-[#8C6212]">
                                Next Match &bull; {fixture.date}
                              </span>
                            ) : isScheduled ? (
                              <span className="inline-flex rounded-[6px] bg-section px-2.5 py-0.5 font-subheading text-[11px] font-semibold uppercase tracking-[0.1em] text-heading">
                                {fixture.date}
                              </span>
                            ) : (
                              <span className="font-body text-sm tabular-nums text-text">
                                {fixture.result}
                              </span>
                            )}
                          </td>
                          <td className="rounded-r-[6px] py-3 pr-2.5 text-right font-sports text-xl tracking-wide tabular-nums text-heading">
                            {fixture.points === "—" ? "—" : `+${fixture.points}`}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

export function DivupFramework() {
  const currentDivisionStatus =
    DIVUP_SEASON_RECORDS.scorecardStats.find((stat) => stat.label === "Current Division")?.value ??
    "DIVUP5";

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="divup"
            description="Five divisions, ten matches per season, and clear point targets — built so every supporter can follow our climb at a glance."
            bullets={[
              "Simple 5-tier ladder from DIVUP5 to CFA",
              "Clear 3 / 1 / 0 point thresholds",
              "Synced live with the shared Matches ledger",
            ]}
            bottomCenterSlot={<DivupFiveSpotlight />}
            bottomCenterLabel={currentDivisionStatus}
            bottomCenterAriaLabel={`Current DIVUP status: ${currentDivisionStatus}`}
          />
        }
        secondSection={<SimpleExplainAndLadderSection />}
      />
      <PointsThresholdsTableSection />
      <SeasonRecordsSection />
      <section id="governance" className="scroll-mt-24 bg-surface py-20 md:py-24">
        <div className={CONTAINER_CLASSES}>
          <RevealBlock>
            <DivupGovernanceTabs />
          </RevealBlock>
        </div>
      </section>
    </main>
  );
}
