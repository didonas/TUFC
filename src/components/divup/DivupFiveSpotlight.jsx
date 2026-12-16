import { DIVUP_SEASON_RECORDS, DIVUP_STRUCTURE } from "@/data/divup";

function findScorecardStat(label) {
  return DIVUP_SEASON_RECORDS.scorecardStats.find((stat) => stat.label === label)?.value;
}

/**
 * Unboxed hero typographic readout displaying current DIVUP standing and points
 * directly over the Warm Ivory hero canvas.
 */
export function DivupFiveSpotlight() {
  const currentDivisionName = findScorecardStat("Current Division") ?? "DIVUP5";
  const seasonNumber = findScorecardStat("Season") ?? "01";
  const matchesPlayed =
    findScorecardStat("Matches Played") ?? findScorecardStat("Matches Logged") ?? "0 / 10";
  const pointsTarget = findScorecardStat("Points / Target") ?? "0 / 18";

  const currentDivision =
    DIVUP_STRUCTURE.divisions.find((division) => division.name === currentDivisionName) ??
    DIVUP_STRUCTURE.divisions.find((division) => division.isStart) ??
    DIVUP_STRUCTURE.divisions[DIVUP_STRUCTURE.divisions.length - 1];

  const divisionNumber = currentDivisionName.replace(/^DIVUP/i, "").trim();
  const [earnedPointsRaw, targetPointsRaw] = pointsTarget.split("/").map((part) => part.trim());
  const earnedPoints = earnedPointsRaw || "0";
  const promotionPoints =
    targetPointsRaw || currentDivision?.threshold?.replace(/\D+/g, "") || "18";
  const maxPointsMatch = currentDivision?.meta?.match(/MAX\s+(\d+)\s+PTS/i);
  const maxPoints = maxPointsMatch?.[1] ?? "30";

  const displayPosition = divisionNumber ? `DIVUP ${divisionNumber}` : currentDivisionName;
  const ariaSummary = `Current position ${displayPosition}, Season ${seasonNumber}, ${earnedPoints} of ${maxPoints} points, ${promotionPoints} points for promotion, ${matchesPlayed} played`;

  return (
    <div className="flex max-w-full flex-col items-center text-center" aria-label={ariaSummary}>
      <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-text sm:text-[11px]">
        Current Position • Season {seasonNumber}
      </p>

      <p
        className="mt-1.5 font-heading font-extrabold uppercase leading-none tracking-[0.06em] text-primary tabular-nums"
        style={{ fontSize: "clamp(2.25rem, 4.2vw, 3.75rem)" }}
      >
        <span>DIVUP</span>
        {divisionNumber ? (
          <>
            {" "}
            <span className="text-heading">{divisionNumber}</span>
          </>
        ) : null}
      </p>

      <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-text tabular-nums sm:text-[11px]">
        <span className="text-heading">
          {earnedPoints} / {maxPoints} PTS
        </span>
        <span aria-hidden="true" className="text-primary">
          •
        </span>
        <span>{promotionPoints} PTS FOR PROMOTION</span>
        <span aria-hidden="true" className="text-primary">
          •
        </span>
        <span>{matchesPlayed} PLAYED</span>
      </p>
    </div>
  );
}
