/**
 * Single shared Matches data source powering both `/matches` per-match Match Center
 * (Timeline, Lineups, Stats) and `/divup` Season Records.
 */
export const SHARED_SEASON_META = {
  division: "DIVUP5",
  seasonNumber: "01",
  matchesPerSeason: 10,
  promotionTarget: 18,
};

const UTFC_STARTING_XI_433 = [
  [
    {
      number: "01",
      name: "Dinesh Pandiyan",
      short: "Dinesh",
      rating: "7.4",
      image: "/images/squad/pro/argentina-emiliano-martinez.png",
    },
  ],
  [
    {
      number: "03",
      name: "Saravanan Elango",
      short: "Saravanan",
      rating: "7.3",
      image: "/images/squad/pro/brazil-eder-militao.png",
    },
    {
      number: "05",
      name: "Nithish Babu K.",
      short: "Nithish",
      rating: "7.5",
      image: "/images/squad/pro/brazil-marquinhos.png",
    },
    {
      number: "04",
      name: "Mithun Chakravarthy",
      short: "Mithun (C)",
      rating: "7.6",
      yellow: 1,
      image: "/images/squad/pro/argentina-cristian-romero.png",
    },
    {
      number: "02",
      name: "Gowtham Sekar",
      short: "Gowtham",
      rating: "7.2",
      image: "/images/squad/pro/argentina-nahuel-molina.png",
    },
  ],
  [
    {
      number: "08",
      name: "Kavin Arasu",
      short: "Kavin",
      rating: "7.8",
      assist: 1,
      yellow: 1,
      image: "/images/squad/pro/argentina-alexis-mac-allister.png",
    },
    {
      number: "06",
      name: "Surya Prakash",
      short: "Surya",
      rating: "7.7",
      image: "/images/squad/pro/brazil-casemiro.png",
    },
    {
      number: "10",
      name: "Roshan Dev",
      short: "Roshan",
      rating: "8.6",
      goals: 1,
      image: "/images/squad/pro/argentina-lionel-messi.png",
    },
  ],
  [
    {
      number: "11",
      name: "Deepak Varma",
      short: "Deepak",
      rating: "7.5",
      subOut: "82'",
      image: "/images/squad/pro/brazil-vinicius-jr.png",
    },
    {
      number: "09",
      name: "Vikramaditya S.",
      short: "Vikram",
      rating: "8.3",
      goals: 1,
      image: "/images/squad/pro/argentina-julian-alvarez.png",
    },
    {
      number: "07",
      name: "Yuvan Shankar",
      short: "Yuvan",
      rating: "8.1",
      assist: 1,
      image: "/images/squad/pro/brazil-rodrygo.png",
    },
  ],
];

const UTFC_BENCH = [
  { number: "12", name: "Siddharth Raj", role: "GK" },
  { number: "14", name: "Prakash Mani", role: "DM" },
  { number: "16", name: "Ajith Kumar R.", role: "CM" },
  { number: "19", name: "Praveen Antony", role: "ST", subIn: "82'" },
  { number: "21", name: "Sathish Kumar V.", role: "FW" },
];

export const SHARED_MATCHES = [
  {
    id: "md-01",
    matchday: 1,
    status: "completed",
    homeTeam: "United Thamizhagam FC",
    homeShort: "UTFC",
    homeLogo: "/images/united-crest.png",
    opponent: "Madras Sporting Club",
    opponentShort: "MSC",
    opponentLogo: "/images/clubs/madras-sporting-crest.png",
    goalsFor: 2,
    goalsAgainst: 1,
    competition: "DIVUP5 • Matchday 01",
    date: "Dec 06, 2026",
    timing: "FT",
    venue: "Chennai Grassroots Complex",
    scorers: [
      { player: "Vikramaditya S.", count: 1, minute: "34'" },
      { player: "Roshan Dev", count: 1, minute: "78'" },
    ],
    awayScorers: [
      { player: "Aravind Krishnan", count: 1, minute: "58'" },
    ],
    cards: [
      { player: "Mithun Chakravarthy", yellow: 1, red: 0, minute: "49'" },
      { player: "Kavin Arasu", yellow: 1, red: 0, minute: "67'" },
    ],
    scorersSummary: "Vikramaditya S. (34'), Roshan Dev (78')",
    cardsSummary: "2 Yellow • 0 Red",
    timeline: [
      {
        minute: "90+3'",
        type: "Full-Time",
        team: "UTFC",
        player: "End of Match",
        scoreAtEvent: "2 - 1",
        detail: "Full-time whistle at Chennai Grassroots Complex.",
      },
      {
        minute: "82'",
        type: "Substitution",
        team: "UTFC",
        playerIn: "Praveen Antony (#19)",
        playerOut: "Deepak Varma (#11)",
        detail: "Fresh legs up front to press Madras Sporting Club buildup.",
      },
      {
        minute: "78'",
        type: "Goal",
        team: "UTFC",
        player: "Roshan Dev",
        playerNumber: "#10",
        playerImage: "/images/squad/pro/argentina-lionel-messi.png",
        scoreAtEvent: "2 - 1",
        detail: "Assist by Yuvan Shankar. Curling strike from the top of the arc.",
      },
      {
        minute: "67'",
        type: "Yellow Card",
        team: "UTFC",
        player: "Kavin Arasu",
        playerNumber: "#08",
        playerImage: "/images/squad/pro/argentina-alexis-mac-allister.png",
        detail: "Booked for a tactical challenge in midfield transition.",
      },
      {
        minute: "58'",
        type: "Goal",
        team: "MSC",
        player: "Aravind Krishnan",
        playerNumber: "#09",
        scoreAtEvent: "1 - 1",
        detail: "Madras Sporting Club equalize from a low near-post cut-back.",
      },
      {
        minute: "49'",
        type: "Yellow Card",
        team: "UTFC",
        player: "Mithun Chakravarthy",
        playerNumber: "#04",
        playerImage: "/images/squad/pro/argentina-cristian-romero.png",
        detail: "Cautioned stopping a central counter-attack near halfway.",
      },
      {
        minute: "34'",
        type: "Goal",
        team: "UTFC",
        player: "Vikramaditya S.",
        playerNumber: "#09",
        playerImage: "/images/squad/pro/argentina-julian-alvarez.png",
        scoreAtEvent: "1 - 0",
        detail: "Assist by Kavin Arasu. Diagonal through ball finished first time.",
      },
      {
        minute: "18'",
        type: "Key Moment",
        team: "UTFC",
        player: "High Press Pin",
        detail: "Back-to-back corners won after trapping MSC inside their third.",
      },
    ],
    lineups: {
      homeFormation: "4-3-3",
      homeRows: UTFC_STARTING_XI_433,
      homeBench: UTFC_BENCH,
      awayFormation: "4-4-2",
      awayRows: [
        [{ number: "01", name: "Karthik Raja", short: "Karthik", rating: "6.8" }],
        [
          { number: "02", name: "Suresh K.", short: "Suresh", rating: "6.5" },
          { number: "04", name: "Vimal Raj", short: "Vimal", rating: "6.7", yellow: 1 },
          { number: "05", name: "Nandha G.", short: "Nandha", rating: "6.6" },
          { number: "03", name: "Harish S.", short: "Harish", rating: "6.4" },
        ],
        [
          { number: "07", name: "Raghav M.", short: "Raghav", rating: "7.0" },
          { number: "06", name: "Deepak B.", short: "Deepak B.", rating: "6.8", yellow: 1 },
          { number: "08", name: "Premnath", short: "Premnath", rating: "6.9" },
          { number: "11", name: "Sanjay T.", short: "Sanjay", rating: "6.7" },
        ],
        [
          { number: "09", name: "Aravind K.", short: "Aravind", rating: "7.4", goals: 1 },
          { number: "10", name: "Manikandan", short: "Mani", rating: "6.6" },
        ],
      ],
      awayBench: [
        { number: "12", name: "Vignesh P.", role: "GK" },
        { number: "15", name: "Ashok R.", role: "DF" },
        { number: "18", name: "Kishore V.", role: "MF" },
        { number: "20", name: "Bharath N.", role: "FW" },
      ],
    },
    teamStats: [
      { label: "Shots", home: 14, away: 8 },
      { label: "Shots on target", home: 6, away: 3 },
      { label: "Possession", home: "58%", away: "42%", homeNum: 58, awayNum: 42 },
      { label: "Passes", home: 412, away: 298 },
      { label: "Pass accuracy", home: "84%", away: "77%", homeNum: 84, awayNum: 77 },
      { label: "Fouls", home: 11, away: 14 },
      { label: "Yellow cards", home: 2, away: 3 },
      { label: "Red cards", home: 0, away: 0 },
      { label: "Offsides", home: 2, away: 1 },
      { label: "Corners", home: 7, away: 4 },
    ],
  },
  {
    id: "md-02",
    matchday: 2,
    status: "scheduled",
    isNext: true,
    homeTeam: "United Thamizhagam FC",
    homeShort: "UTFC",
    homeLogo: "/images/united-crest.png",
    opponent: "Mylapore Rangers FC",
    opponentShort: "MRF",
    competition: "DIVUP5 • Matchday 02",
    kickoff: "16:30 IST",
    date: "Dec 20, 2026",
    venue: "Chennai Grassroots Complex",
    gatesOpen: "15:30 IST",
    warmup: "15:50 IST",
    entryGate: "South Gate",
    lineups: {
      homeFormation: "4-3-3 (Projected)",
      homeRows: UTFC_STARTING_XI_433.map((row) =>
        row.map((p) => ({
          number: p.number,
          name: p.name,
          short: p.short,
          image: p.image,
        })),
      ),
      homeBench: UTFC_BENCH,
      awayFormation: "4-2-3-1 (Projected)",
      awayRows: [],
      awayBench: [],
    },
    matchInfo: [
      { label: "Competition", value: "DIVUP5 • Matchday 02" },
      { label: "Date", value: "Dec 20, 2026" },
      { label: "Kickoff", value: "16:30 IST" },
      { label: "Gates Open", value: "15:30 IST" },
      { label: "Warm-Up", value: "15:50 IST" },
      { label: "Supporter Gate", value: "South Gate" },
      { label: "Venue", value: "Chennai Grassroots Complex" },
      { label: "Status", value: "Confirmed Home Fixture" },
    ],
  },
  {
    id: "md-03",
    matchday: 3,
    status: "scheduled",
    isNext: false,
    homeTeam: "United Thamizhagam FC",
    homeShort: "UTFC",
    homeLogo: "/images/united-crest.png",
    opponent: "Triplicane Athletic",
    opponentShort: "TPA",
    competition: "DIVUP5 • Matchday 03",
    kickoff: "16:30 IST",
    date: "Jan 03, 2027",
    venue: "Marina Touchline Ground",
    gatesOpen: "15:45 IST",
    warmup: "16:00 IST",
    entryGate: "East Stand Gate",
    lineups: {
      homeFormation: "4-3-3 (Projected)",
      homeRows: UTFC_STARTING_XI_433.map((row) =>
        row.map((p) => ({
          number: p.number,
          name: p.name,
          short: p.short,
          image: p.image,
        })),
      ),
      homeBench: UTFC_BENCH,
      awayFormation: "4-4-2 (Projected)",
      awayRows: [],
      awayBench: [],
    },
    matchInfo: [
      { label: "Competition", value: "DIVUP5 • Matchday 03" },
      { label: "Date", value: "Jan 03, 2027" },
      { label: "Kickoff", value: "16:30 IST" },
      { label: "Gates Open", value: "15:45 IST" },
      { label: "Warm-Up", value: "16:00 IST" },
      { label: "Supporter Gate", value: "East Stand Gate" },
      { label: "Venue", value: "Marina Touchline Ground" },
      { label: "Status", value: "Confirmed Away Fixture" },
    ],
  },
  {
    id: "md-04",
    matchday: 4,
    status: "scheduled",
    isNext: false,
    homeTeam: "United Thamizhagam FC",
    homeShort: "UTFC",
    homeLogo: "/images/united-crest.png",
    opponent: "Royapettah United",
    opponentShort: "RPU",
    competition: "DIVUP5 • Matchday 04",
    kickoff: "16:00 IST",
    date: "Jan 17, 2027",
    venue: "Chennai Grassroots Complex",
    gatesOpen: "15:00 IST",
    warmup: "15:20 IST",
    entryGate: "South Gate",
    lineups: {
      homeFormation: "4-3-3 (Projected)",
      homeRows: UTFC_STARTING_XI_433.map((row) =>
        row.map((p) => ({
          number: p.number,
          name: p.name,
          short: p.short,
          image: p.image,
        })),
      ),
      homeBench: UTFC_BENCH,
      awayFormation: "4-3-3 (Projected)",
      awayRows: [],
      awayBench: [],
    },
    matchInfo: [
      { label: "Competition", value: "DIVUP5 • Matchday 04" },
      { label: "Date", value: "Jan 17, 2027" },
      { label: "Kickoff", value: "16:00 IST" },
      { label: "Gates Open", value: "15:00 IST" },
      { label: "Warm-Up", value: "15:20 IST" },
      { label: "Supporter Gate", value: "South Gate" },
      { label: "Venue", value: "Chennai Grassroots Complex" },
      { label: "Status", value: "Confirmed Home Fixture" },
    ],
  },
  {
    id: "md-05",
    matchday: 5,
    status: "scheduled",
    isNext: false,
    homeTeam: "United Thamizhagam FC",
    homeShort: "UTFC",
    homeLogo: "/images/united-crest.png",
    opponent: "Adyar Mariners FC",
    opponentShort: "AMF",
    competition: "DIVUP5 • Matchday 05",
    kickoff: "16:30 IST",
    date: "Jan 31, 2027",
    venue: "Adyar Coastal Turf",
    gatesOpen: "15:40 IST",
    warmup: "15:55 IST",
    entryGate: "Main Coastal Gate",
    lineups: {
      homeFormation: "4-3-3 (Projected)",
      homeRows: UTFC_STARTING_XI_433.map((row) =>
        row.map((p) => ({
          number: p.number,
          name: p.name,
          short: p.short,
          image: p.image,
        })),
      ),
      homeBench: UTFC_BENCH,
      awayFormation: "3-5-2 (Projected)",
      awayRows: [],
      awayBench: [],
    },
    matchInfo: [
      { label: "Competition", value: "DIVUP5 • Matchday 05" },
      { label: "Date", value: "Jan 31, 2027" },
      { label: "Kickoff", value: "16:30 IST" },
      { label: "Gates Open", value: "15:40 IST" },
      { label: "Warm-Up", value: "15:55 IST" },
      { label: "Supporter Gate", value: "Main Coastal Gate" },
      { label: "Venue", value: "Adyar Coastal Turf" },
      { label: "Status", value: "Provisional Mid-Season" },
    ],
  },
];

function buildDivupScorecard() {
  const completed = SHARED_MATCHES.filter((match) => match.status === "completed");
  const playedCount = completed.length;

  let wins = 0;
  let draws = 0;
  let losses = 0;
  let goalsFor = 0;
  let goalsAgainst = 0;
  let points = 0;

  for (const match of completed) {
    goalsFor += match.goalsFor ?? 0;
    goalsAgainst += match.goalsAgainst ?? 0;

    if ((match.goalsFor ?? 0) > (match.goalsAgainst ?? 0)) {
      wins += 1;
      points += 3;
    } else if ((match.goalsFor ?? 0) === (match.goalsAgainst ?? 0)) {
      draws += 1;
      points += 1;
    } else {
      losses += 1;
    }
  }

  return [
    { label: "Current Division", value: SHARED_SEASON_META.division },
    { label: "Season", value: SHARED_SEASON_META.seasonNumber },
    {
      label: "Matches Played",
      value: `${playedCount} / ${SHARED_SEASON_META.matchesPerSeason}`,
    },
    { label: "Record (W-D-L)", value: `${wins} - ${draws} - ${losses}` },
    { label: "Goals (GF / GA)", value: `${goalsFor} / ${goalsAgainst}` },
    {
      label: "Points / Target",
      value: `${points} / ${SHARED_SEASON_META.promotionTarget}`,
    },
  ];
}

function buildDivupFixturesLog() {
  return Array.from({ length: SHARED_SEASON_META.matchesPerSeason }, (_, index) => {
    const md = String(index + 1).padStart(2, "0");
    const entry = SHARED_MATCHES.find((match) => Number(match.matchday) === index + 1);

    if (!entry) {
      return { md, opponent: "To be confirmed", result: "—", points: "—", date: "TBD", isNext: false };
    }

    return {
      md,
      opponent: entry.opponent,
      date: entry.date,
      isNext: Boolean(entry.isNext),
      result:
        entry.status === "completed" ? `${entry.goalsFor} - ${entry.goalsAgainst}` : "Scheduled",
      points:
        entry.status === "completed"
          ? String(
              entry.goalsFor > entry.goalsAgainst
                ? 3
                : entry.goalsFor === entry.goalsAgainst
                  ? 1
                  : 0,
            )
          : "—",
    };
  });
}

function buildMatchesSummary() {
  const completed = SHARED_MATCHES.filter((match) => match.status === "completed").map((match) => ({
    ...match,
    score: `${match.goalsFor} - ${match.goalsAgainst}`,
  }));
  const upcoming = SHARED_MATCHES.filter((match) => match.status === "scheduled");
  const pastGame = completed.length > 0 ? completed[completed.length - 1] : null;
  const nextGame = upcoming.find((match) => match.isNext) ?? upcoming[0] ?? null;

  return {
    completedMatches: completed,
    upcomingMatches: upcoming,
    pastGame,
    nextGame,
  };
}

const MATCH_SUMMARY = buildMatchesSummary();

export const DIVUP_DERIVED_RECORDS = {
  scorecardStats: buildDivupScorecard(),
  fixtures: buildDivupFixturesLog(),
};

export const MATCHES_PAGE_DATA = {
  hero: {
    word: "matches",
    description: "",
    bullets: [],
  },
  completedMatches: MATCH_SUMMARY.completedMatches,
  upcomingMatches: MATCH_SUMMARY.upcomingMatches,
  pastGame: MATCH_SUMMARY.pastGame,
  nextGame: MATCH_SUMMARY.nextGame,
};
