import { DIVUP_DERIVED_RECORDS } from "@/data/matches";

export const DIVUP_HERO = {
  clubLabel: "UNITED THAMIZHAGAM FC",
  programLabel: "PROJECT 2047",
  title: "DIVUP",
  tagline: "PLAY. EARN. RISE.",
  subtitle: "PROVISIONAL COMPETITION FRAMEWORK (DRAFT SPEC)",
  pillars: ["FIVE DIVISIONS.", "TEN MATCHES PER SEASON.", "PROVISIONAL FRAMEWORK PENDING REVIEW."],
  footerMeta: "PROVISIONAL SPEC • SUBJECT TO FULLER DOCUMENTATION",
};

export const DIVUP_SECTION_NAV = [
  { id: "concept", number: "01", label: "Concept" },
  { id: "structure", number: "02", label: "Structure" },
  { id: "points", number: "03", label: "Points" },
  { id: "regulations", number: "04", label: "Season Rules" },
  { id: "standards", number: "05", label: "Match Standards" },
  { id: "selection", number: "06", label: "Opponents" },
  { id: "records", number: "07", label: "Season Log" },
  { id: "road-to-cfa", number: "08", label: "Road to CFA" },
];

export const DIVUP_CONCEPT = {
  id: "concept",
  eyebrow: "01 / THE CONCEPT",
  title: "What is DIVUP?",
  subtitle:
    "A structured, club-run progression challenge built around real 11-a-side friendly matches.",
  items: [
    {
      number: "01",
      title: "The purpose",
      description:
        "DIVUP gives United Thamizhagam FC a clear competitive journey before pursuing entry into the official Chennai football league structure. Every friendly contributes to a defined ten-match season, and every result moves the club closer to promotion, retention or relegation.",
    },
    {
      number: "02",
      title: "What DIVUP is",
      description:
        "An internal, five-division competition framework used exclusively to measure United Thamizhagam FC's performance in qualifying friendly matches. Opponents are independent clubs or teams; they are not members of a DIVUP league.",
    },
    {
      number: "03",
      title: "What DIVUP is not",
      description:
        "DIVUP is not an association-sanctioned league, a substitute for formal registration, or a claim of eligibility for CFA Fourth Division. Its points and divisions have meaning only within the club's own competition framework.",
    },
  ],
  callout: {
    label: "PROVISIONAL DRAFT SPECIFICATION",
    text: "This framework summarizes the club's working verbal model — treat exact thresholds and rules as provisional until fuller club documentation is reviewed.",
  },
};

export const DIVUP_STRUCTURE = {
  id: "structure",
  eyebrow: "02 / STRUCTURE",
  title: "Five divisions. One journey.",
  subtitle: "The club begins at DIVUP5 and progresses toward DIVUP1 through ten-match seasons.",
  divisions: [
    {
      name: "DIVUP1",
      threshold: "26 points",
      outcome: "completion",
      meta: "10 MATCHES • MAX 30 PTS",
      isStart: false,
    },
    {
      name: "DIVUP2",
      threshold: "24 points",
      outcome: "promotion",
      meta: "10 MATCHES • MAX 30 PTS",
      isStart: false,
    },
    {
      name: "DIVUP3",
      threshold: "22 points",
      outcome: "promotion",
      meta: "10 MATCHES • MAX 30 PTS",
      isStart: false,
    },
    {
      name: "DIVUP4",
      threshold: "20 points",
      outcome: "promotion",
      meta: "10 MATCHES • MAX 30 PTS",
      isStart: false,
    },
    {
      name: "DIVUP5",
      threshold: "18 points",
      outcome: "promotion",
      meta: "10 MATCHES • MAX 30 PTS",
      isStart: true,
    },
  ],
  progressionLabel: "PROGRESSION",
  progressionPath: ["DIVUP5", "DIVUP4", "DIVUP3", "DIVUP2", "DIVUP1", "CFA Fourth Division target"],
};

export const DIVUP_POINTS = {
  id: "points",
  eyebrow: "03 / POINTS",
  title: "Promotion, retention & relegation",
  subtitle:
    "All thresholds apply to the final total after ten qualifying matches. Maximum possible score: 30 points.",
  tableHeaders: ["DIVISION", "PROMOTION", "RETENTION", "RELEGATION"],
  rows: [
    { division: "DIVUP5", promotion: "18–30", retention: "0–17", relegation: "Not applicable" },
    { division: "DIVUP4", promotion: "20–30", retention: "9–19", relegation: "0–8" },
    { division: "DIVUP3", promotion: "22–30", retention: "11–21", relegation: "0–10" },
    { division: "DIVUP2", promotion: "24–30", retention: "13–23", relegation: "0–12" },
    { division: "DIVUP1", promotion: "26–30", retention: "15–25", relegation: "0–14" },
  ],
  matchPoints: {
    label: "MATCH POINTS",
    summary: "Win = 3 points   Draw = 1 point   Loss = 0 points.",
    note: "No bonus points, opponent-strength multipliers or discretionary adjustments are included.",
  },
  completionCallout: {
    label: "DIVUP1 COMPLETION",
    text: "A final total of 26–30 points completes DIVUP and activates the club's target to pursue CFA Fourth Division entry.",
  },
};

export const DIVUP_SEASON_REGULATIONS = {
  id: "regulations",
  eyebrow: "04 / SEASON REGULATIONS",
  title: "Ten matches. No shortcuts.",
  subtitle: "A season is defined by completed qualifying fixtures, never by the calendar year.",
  items: [
    {
      number: "01",
      title: "Season definition",
      description:
        "One DIVUP season consists of exactly 10 qualifying matches. A new season starts only after the preceding season's ten-match record has been completed and its outcome determined.",
    },
    {
      number: "02",
      title: "Mandatory completion",
      description:
        "All ten qualifying matches must be completed, even when promotion, retention or relegation becomes mathematically certain before Match 10. No early graduation, shortened season or automatic advancement is permitted.",
    },
    {
      number: "03",
      title: "Division movement",
      description:
        "After Match 10, the club is promoted, retained or relegated according to its final points total. DIVUP5 has no lower division: a non-promotion result means another DIVUP5 season.",
    },
    {
      number: "04",
      title: "Scheduling cadence",
      description:
        "The intended cadence is one qualifying friendly approximately every two to three weeks. Actual intervals may vary with opponent availability and practical match arrangements; season length is not fixed to a year.",
    },
  ],
  callout: {
    label: "EXAMPLE",
    text: "DIVUP5 reaches 18 points after Match 7. Matches 8, 9 and 10 still count and must be played before entering DIVUP4.",
  },
};

export const DIVUP_MATCH_STANDARDS = {
  id: "standards",
  eyebrow: "05 / MATCH STANDARDS",
  title: "What counts as a fixture?",
  subtitle: "The following are the club's match-integrity principles for recording DIVUP results.",
  items: [
    {
      number: "01",
      title: "Independent opposition",
      description:
        "Qualifying fixtures are 11-a-side friendlies against independent opponents. The opposing team does not enter DIVUP or receive DIVUP points.",
    },
    {
      number: "02",
      title: "Pre-match designation",
      description:
        "A fixture must be identified as a DIVUP qualifying match before kickoff. The club must not retroactively include wins or exclude losses to alter a season's outcome.",
    },
    {
      number: "03",
      title: "Agreed match conditions",
      description:
        "Teams should agree match duration, substitution arrangements and officiating before kickoff. The fixture record should identify the opponent, date, score and applicable conditions.",
    },
    {
      number: "04",
      title: "Cancelled or abandoned fixtures",
      description:
        "A cancelled fixture does not count as a completed match. An abandoned fixture must be reviewed before it is entered in the ten-match record. Any detailed treatment of unusual circumstances must be documented consistently.",
    },
  ],
  callout: {
    label: "INTEGRITY STANDARD",
    text: "Results are recorded as played. No selective counting, invented fixtures or unofficial claims of league standing.",
  },
};

export const DIVUP_OPPONENT_SELECTION = {
  id: "selection",
  eyebrow: "06 / OPPONENT SELECTION",
  title: "Club-led. Supporter-inclusive.",
  subtitle: "Competitive suitability and fixture feasibility come first.",
  items: [
    {
      number: "01",
      title: "Opponent shortlist",
      description:
        "Club representatives identify and assess available opponents. Selection should favour credible, suitable 11-a-side matches that provide a meaningful competitive challenge.",
    },
    {
      number: "02",
      title: "Optional community poll",
      description:
        "Only when multiple suitable opponents are already available in the approved shortlist, the club may ask supporters to vote on which fixture they would most like to see.",
    },
    {
      number: "03",
      title: "No automatic voting requirement",
      description:
        "A poll is optional. It is not required before every fixture and does not replace the club's responsibility to confirm the opponent and match conditions.",
    },
    {
      number: "04",
      title: "Transparent fixture communication",
      description:
        "Each announced DIVUP match should identify its division, match number, opponent and qualifying status. The result and updated points tally should be published after the fixture.",
    },
  ],
  callout: {
    label: "COMMUNITY ROLE",
    text: "Supporters may help choose between suitable opponents; they do not vote on the competition's sporting regulations.",
  },
};

export const DIVUP_SEASON_RECORDS = {
  id: "records",
  eyebrow: "07 / SEASON RECORDS",
  title: "A record supporters can trust.",
  subtitle:
    "A simple, consistent match log makes the entire competition understandable and verifiable.",
  scorecardStats: DIVUP_DERIVED_RECORDS.scorecardStats,
  tableHeaders: ["MD", "OPPONENT", "RESULT", "POINTS"],
  fixtures: DIVUP_DERIVED_RECORDS.fixtures,
  callout: {
    label: "SHARED MATCHES DATA MODEL",
    text: "Standings, goals, and match rows read directly from the club's shared Matches ledger — currently reflecting Demo Matchday 01 (1 / 10 logged).",
  },
};

export const DIVUP_ROAD_TO_CFA = {
  id: "road-to-cfa",
  eyebrow: "08 / ROAD TO CFA",
  title: "The gate after DIVUP1.",
  subtitle: "DIVUP is the club's internal readiness challenge before pursuing formal competition.",
  ladder: [
    { name: "DIVUP5", active: false },
    { name: "DIVUP4", active: false },
    { name: "DIVUP3", active: false },
    { name: "DIVUP2", active: false },
    { name: "DIVUP1", active: true },
  ],
  gateTitle: "DIVUP1 COMPLETED",
  gateSubtitle: "26–30 POINTS AFTER 10 QUALIFYING MATCHES",
  items: [
    {
      number: "01",
      title: "Club milestone",
      description:
        "Completing DIVUP1 is the club-imposed prerequisite for targeting entry into CFA Fourth Division. It is a decision gate, not an official promotion.",
    },
    {
      number: "02",
      title: "CFA application and admission",
      description:
        "The applicable CFA eligibility, registration and admission requirements will be examined once DIVUP1 has been reached and completed. DIVUP performance itself does not confer admission rights.",
    },
  ],
  callout: {
    label: "THE DESTINATION",
    text: "From club-run friendly-match progression to the pursuit of recognised league competition.",
  },
};

export const DIVUP_ONE_PAGE_SUMMARY = {
  id: "status",
  eyebrow: "09 / PROVISIONAL STATUS",
  title: "Working framework in one page.",
  subtitle:
    "Provisional draft reference pending review of the club's fuller competition documentation.",
  rows: [
    { label: "COMPETITION NAME", value: "DIVUP (Provisional Working Spec)" },
    { label: "CLUB", value: "United Thamizhagam FC" },
    { label: "FORMAT", value: "Five internal divisions: DIVUP5 to DIVUP1" },
    { label: "SEASON", value: "Exactly 10 qualifying friendly matches" },
    { label: "POINTS", value: "3 win / 1 draw / 0 loss" },
    { label: "PROMOTION TARGETS", value: "18 / 20 / 22 / 24 / 26 points (subject to review)" },
    { label: "FIXTURE CADENCE", value: "Approximately every 2–3 weeks" },
    { label: "EARLY COMPLETION", value: "Not permitted; all ten matches are mandatory" },
    { label: "OPPONENT POLLS", value: "Optional, only from multiple suitable shortlisted options" },
    { label: "DATA SOURCE", value: "Powered by the shared club Matches data model" },
  ],
  callout: {
    label: "PROVISIONAL WORKING MODEL",
    text: "DIVUP is an internal club challenge and this page is a provisional summary until full competition rules are finalized.",
  },
};
