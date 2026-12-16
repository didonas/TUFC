import { ROUTES } from "@/constants";

export { FOUNDING_TEAM_DATA } from "./foundingTeam";
export { CONTACT_DATA } from "./contact";

const PRO_IMAGES = {
  macAllister: "/images/squad/pro/argentina-alexis-mac-allister.png",
  diMaria: "/images/squad/pro/argentina-angel-di-maria.png",
  romero: "/images/squad/pro/argentina-cristian-romero.png",
  martinezGk: "/images/squad/pro/argentina-emiliano-martinez.png",
  enzo: "/images/squad/pro/argentina-enzo-fernandez.png",
  alvarez: "/images/squad/pro/argentina-julian-alvarez.png",
  lautaro: "/images/squad/pro/argentina-lautaro-martinez.png",
  paredes: "/images/squad/pro/argentina-leandro-paredes.png",
  messi: "/images/squad/pro/argentina-lionel-messi.png",
  molina: "/images/squad/pro/argentina-nahuel-molina.png",
  dybala: "/images/squad/pro/argentina-paulo-dybala.png",
  dePaul: "/images/squad/pro/argentina-rodrigo-de-paul.png",
  alisson: "/images/squad/pro/brazil-alisson.png",
  casemiro: "/images/squad/pro/brazil-casemiro.png",
  militao: "/images/squad/pro/brazil-eder-militao.png",
  endrick: "/images/squad/pro/brazil-endrick.png",
  estevao: "/images/squad/pro/brazil-estevao.png",
  paqueta: "/images/squad/pro/brazil-lucas-paqueta.png",
  marquinhos: "/images/squad/pro/brazil-marquinhos.png",
  neymar: "/images/squad/pro/brazil-neymar.png",
  raphinha: "/images/squad/pro/brazil-raphinha.png",
  richarlison: "/images/squad/pro/brazil-richarlison.png",
  rodrygo: "/images/squad/pro/brazil-rodrygo.png",
  vinicius: "/images/squad/pro/brazil-vinicius-jr.png",
};

const OPPONENTS_BY_TIER = {
  "Main Team": [
    "Madras Sporting Club",
    "Mylapore Rangers",
    "Coastal Strikers",
    "Adyar Rovers",
    "Chennai United",
    "Guindy FC",
    "Royapettah Athletic",
    "Besant Nagar XI",
  ],
  Team: [
    "Madras Sporting Club",
    "Mylapore Rangers",
    "Coastal Strikers",
    "Adyar Rovers",
    "Chennai United",
    "Guindy FC",
    "Royapettah Athletic",
    "Besant Nagar XI",
  ],
  U19: [
    "Chennai Colts U19",
    "Madras Youth U19",
    "Guindy Colts U19",
    "Mylapore Academy U19",
    "Marina Youth U19",
    "Adyar Colts U19",
    "Velachery U19",
    "Tambaram XI U19",
  ],
  Under19: [
    "Chennai Colts U19",
    "Madras Youth U19",
    "Guindy Colts U19",
    "Mylapore Academy U19",
    "Marina Youth U19",
    "Adyar Colts U19",
    "Velachery U19",
    "Tambaram XI U19",
  ],
  U16: [
    "Marina U16",
    "Marina Academy U16",
    "Velachery U16",
    "Madras Colts U16",
    "Adyar Juniors U16",
    "Mylapore U16",
    "Guindy Academy U16",
    "Kilpauk U16",
  ],
  Under16: [
    "Marina U16",
    "Marina Academy U16",
    "Velachery U16",
    "Madras Colts U16",
    "Adyar Juniors U16",
    "Mylapore U16",
    "Guindy Academy U16",
    "Kilpauk U16",
  ],
};

const UNIT_KEY_STATS = {
  GOALKEEPERS: [
    "5 Saves • CS",
    "4 Saves • 92% Pass",
    "6 Saves • 1 Claim",
    "3 Sweeps • CS",
    "5 Saves • 89% Dist.",
    "4 Saves • Penalty Stop",
  ],
  DEFENDERS: [
    "9 Duels Won",
    "8 Clearances • CS",
    "94% Pass Acc",
    "7 Interceptions",
    "11 Recoveries • CS",
    "6 Tackles Won",
  ],
  MIDFIELDERS: [
    "5 Key Passes",
    "92% Pass Acc",
    "8 Ball Recoveries",
    "4 Chances Created",
    "11 Prog. Passes",
    "6 Tackles Won",
  ],
  FORWARDS: [
    "5 Shots OT",
    "4 Dribbles Won",
    "3 Chances Created",
    "7 Box Touches",
    "4 Shots • 2 Big Ch.",
    "5 Prog. Carries",
  ],
};

const OPPONENT_SHORT_CODES = [
  ["madras sporting", "MSC"],
  ["madras youth", "MYU"],
  ["madras colts", "MDC"],
  ["madras fc", "MFC"],
  ["royapettah", "ROY"],
  ["mylapore", "MYL"],
  ["velachery", "VEL"],
  ["triplicane", "TRI"],
  ["adyar", "ADY"],
  ["coastal strikers", "CST"],
  ["coastal fc", "CFC"],
  ["strikers", "STR"],
  ["chennai united", "CHU"],
  ["chennai colts", "CHC"],
  ["guindy", "GUI"],
  ["besant nagar", "BSN"],
  ["marina", "MAR"],
  ["tambaram", "TAM"],
  ["kilpauk", "KIL"],
  ["colts", "CLT"],
  ["rangers", "RNG"],
  ["rovers", "RVR"],
];

function getOpponentShortCode(name) {
  const cleaned = String(name ?? "").trim();
  if (!cleaned) {
    return "OPP";
  }

  const normalized = cleaned.toLowerCase();
  for (const [pattern, code] of OPPONENT_SHORT_CODES) {
    if (normalized.includes(pattern)) {
      return code;
    }
  }

  const words = cleaned
    .replace(/\b(u\d+|fc|sc|xi|club|united|athletic|sporting)\b/gi, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length >= 3) {
    return words
      .slice(0, 3)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }

  const alphaOnly = (words.join("") || cleaned).replace(/[^a-zA-Z]/g, "").toUpperCase();
  return alphaOnly.slice(0, 3).padEnd(3, "X");
}

const UNIT_BASE_ATTRIBUTES = {
  FORWARDS: { pac: 82, sho: 79, pas: 72, def: 55, phy: 72 },
  MIDFIELDERS: { pac: 75, sho: 71, pas: 81, def: 67, phy: 72 },
  DEFENDERS: { pac: 73, sho: 58, pas: 70, def: 82, phy: 81 },
  GOALKEEPERS: { pac: 58, sho: 55, pas: 72, def: 81, phy: 80 },
};

function clampAttribute(value) {
  return Math.min(95, Math.max(52, Math.round(value)));
}

function buildPlayerAttributes({
  seed = 1,
  unit = "MIDFIELDERS",
  tier = "Team",
  totalGoals = 0,
  assists = 0,
}) {
  const base = UNIT_BASE_ATTRIBUTES[unit] ?? UNIT_BASE_ATTRIBUTES.MIDFIELDERS;
  const tierOffset =
    tier === "Main Team"
      ? 3
      : tier === "Under19" || tier === "U19"
        ? -4
        : tier === "Under16" || tier === "U16"
          ? -7
          : 0;

  const goalsNum = Math.max(0, Number(totalGoals) || 0);
  const assistsNum = Math.max(0, Number(assists) || 0);

  const goalBoost = Math.min(10, Math.round(goalsNum * 0.7));
  const assistBoost = Math.min(10, Math.round(assistsNum * 0.85));

  const pacVar = ((seed * 7) % 9) - 4;
  const shoVar = ((seed * 11) % 7) - 3;
  const pasVar = ((seed * 13) % 7) - 3;
  const defVar = ((seed * 17) % 9) - 4;
  const phyVar = ((seed * 19) % 9) - 4;

  return {
    pac: clampAttribute(
      base.pac +
        tierOffset +
        Math.round(goalBoost * 0.35) +
        Math.round(assistBoost * 0.25) +
        pacVar,
    ),
    sho: clampAttribute(
      base.sho +
        tierOffset +
        (unit === "GOALKEEPERS" ? 0 : goalBoost) +
        Math.round(assistBoost * 0.2) +
        shoVar,
    ),
    pas: clampAttribute(
      base.pas + tierOffset + assistBoost + Math.round(goalBoost * 0.15) + pasVar,
    ),
    def: clampAttribute(
      base.def + tierOffset + (unit === "DEFENDERS" || unit === "GOALKEEPERS" ? 3 : 0) + defVar,
    ),
    phy: clampAttribute(
      base.phy + tierOffset + (unit === "DEFENDERS" || unit === "GOALKEEPERS" ? 2 : 0) + phyVar,
    ),
  };
}

function parseBestMatch(bestMatch, unit) {
  const [metricsPart = "", opponentPart = "Chennai United"] = String(bestMatch).split(" vs ");
  const opponent = opponentPart.trim() || "Chennai United";
  const goalsMatch = metricsPart.match(/(\d+)\s*G\b/i);
  const assistsMatch = metricsPart.match(/(\d+)\s*A\b|(\d+)\s+Assists?/i);

  const bestGoals = goalsMatch ? Number(goalsMatch[1]) : 0;
  const bestAssists = assistsMatch ? Number(assistsMatch[1] || assistsMatch[2]) : 0;
  const isOffBench = /off bench/i.test(metricsPart);
  const minutes = isOffBench ? 38 : 90;

  const extraParts = metricsPart
    .split(",")
    .map((part) => part.trim())
    .filter(
      (part) =>
        part && !/^\d+\s*G(?:\s+off bench)?$/i.test(part) && !/^\d+\s*(?:A|Assists?)$/i.test(part),
    );

  const defaultBestStat = {
    GOALKEEPERS: "6 Saves • CS",
    DEFENDERS: "100% Duels • CS",
    MIDFIELDERS: "5 Key Passes",
    FORWARDS: "5 Shots OT",
  }[unit];

  const primaryKeyStat = extraParts[0] || defaultBestStat || "90% Pass Acc";

  return {
    opponent,
    bestGoals,
    bestAssists,
    minutes,
    primaryKeyStat,
    metricsPart: metricsPart.trim(),
  };
}

function buildPerformanceProfile({
  seed = 1,
  unit = "MIDFIELDERS",
  tier = "Team",
  totalGoals = 0,
  assists,
  matches,
  bestMatch,
}) {
  const parsed = parseBestMatch(bestMatch, unit);
  const totalGoalsNum = Math.max(parsed.bestGoals, Number(totalGoals) || 0);
  const matchesNum =
    matches ?? (totalGoalsNum >= 10 ? 10 : totalGoalsNum >= 6 ? 8 : 6 + (seed % 2));

  let setPieces = 0;
  if (totalGoalsNum > 0) {
    if (unit === "DEFENDERS") {
      setPieces = Math.ceil(totalGoalsNum * 0.6);
    } else if (unit === "MIDFIELDERS") {
      setPieces = Math.floor(totalGoalsNum / 3);
    } else {
      setPieces = Math.floor(totalGoalsNum / 5);
    }
  }
  const openPlay = totalGoalsNum - setPieces;

  const defaultAssists =
    unit === "GOALKEEPERS"
      ? 0
      : unit === "DEFENDERS"
        ? 1 + (seed % 3)
        : unit === "MIDFIELDERS"
          ? 2 + (seed % 6)
          : 1 + (seed % 5);
  const assistsNum = Math.max(parsed.bestAssists, assists ?? defaultAssists);

  const avgMins = unit === "GOALKEEPERS" ? 90 : 75 + ((seed * 5) % 16);
  const seasonMinutes = Math.max(90, matchesNum * avgMins);
  const perNinety = ((totalGoalsNum / seasonMinutes) * 90).toFixed(2);

  const contributions = parsed.bestGoals + parsed.bestAssists;
  const bestRatingNum =
    contributions >= 4
      ? 9.4
      : contributions === 3
        ? 9.1
        : contributions === 2
          ? 8.8
          : unit === "GOALKEEPERS"
            ? 8.7
            : 8.4;
  const bestRating = bestRatingNum.toFixed(1);

  const hasCleanSheet = /clean sheet/i.test(parsed.metricsPart);
  const minBestTeamGoals = Math.max(1, contributions);
  const scorePool = hasCleanSheet
    ? [
        `${Math.max(2, minBestTeamGoals)}-0 W`,
        `${Math.max(1, minBestTeamGoals)}-0 W`,
        `${Math.max(3, minBestTeamGoals)}-0 W`,
      ]
    : minBestTeamGoals >= 4
      ? [`${minBestTeamGoals}-1 W`, `${minBestTeamGoals}-0 W`, `${minBestTeamGoals + 1}-1 W`]
      : minBestTeamGoals === 3
        ? ["3-1 W", "3-0 W", "4-1 W"]
        : minBestTeamGoals === 2
          ? ["2-1 W", "2-0 W", "3-1 W"]
          : ["2-0 W", "2-1 W", "1-0 W"];
  const bestScore = scorePool[seed % scorePool.length];
  const bestScoreMatch = bestScore.match(/(\d+)\s*-\s*(\d+)/);
  const bestRowScore = bestScoreMatch ? `${bestScoreMatch[1]} : ${bestScoreMatch[2]}` : "2 : 0";

  const hasPassStat = /pass/i.test(parsed.metricsPart);
  const highlightAddon = {
    GOALKEEPERS: hasCleanSheet ? "5 Saves • 91% Dist." : "Clean Sheet • 91% Dist.",
    DEFENDERS: hasCleanSheet ? "8 Clearances • High Line" : "8 Clearances • 92% Pass",
    MIDFIELDERS: hasPassStat ? "8 Ball Recoveries • 3 Chances" : "5 Key Passes • 93% Pass",
    FORWARDS: "5 Shots OT • 4 Box Touches",
  }[unit];
  const highlight = `${parsed.metricsPart} • ${highlightAddon}`;

  const matchBreakdown = {
    opponent: parsed.opponent,
    score: bestScore,
    minutes: parsed.minutes,
    rating: bestRating,
    highlight,
  };

  const pool = OPPONENTS_BY_TIER[tier] ?? OPPONENTS_BY_TIER.Team;
  const bestLower = parsed.opponent.toLowerCase();
  const otherOpponents = pool.filter(
    (name) => !name.toLowerCase().includes(bestLower) && !bestLower.includes(name.toLowerCase()),
  );
  const bestRowIndex = (seed % 4) + 1;

  // Allocate goals and assists across the 5 non-best matchdays within season totals.
  let remainingGoals = Math.max(0, totalGoalsNum - parsed.bestGoals);
  let remainingAssists = Math.max(0, assistsNum - parsed.bestAssists);
  const goalCapPerRow = Math.max(1, parsed.bestGoals || 1);
  const assistCapPerRow = Math.max(1, parsed.bestAssists || 1);

  const unitStats = UNIT_KEY_STATS[unit] ?? UNIT_KEY_STATS.MIDFIELDERS;
  let otherCounter = 0;

  const performanceTable = Array.from({ length: 6 }, (_, index) => {
    const md = `MD-${String(index + 1).padStart(2, "0")}`;
    const venue = (index + seed) % 2 === 0 ? "Home" : "Away";

    if (index === bestRowIndex) {
      return {
        md,
        opponent: parsed.opponent,
        opponentShort: getOpponentShortCode(parsed.opponent),
        competition: "DIVUP5",
        venue,
        score: bestRowScore,
        minutes: parsed.minutes,
        goals: parsed.bestGoals,
        assists: parsed.bestAssists,
        keyStat: parsed.primaryKeyStat,
        rating: bestRating,
      };
    }

    const opponent = otherOpponents[(otherCounter + seed) % otherOpponents.length];
    otherCounter += 1;

    const slotBias = (otherCounter + seed) % 2 === 0 ? 1 : 0;
    const rowGoals =
      remainingGoals > 0
        ? Math.min(remainingGoals, goalCapPerRow, slotBias + (remainingGoals > 4 ? 1 : 0))
        : 0;
    remainingGoals -= rowGoals;

    const rowAssists =
      remainingAssists > 0
        ? Math.min(remainingAssists, assistCapPerRow, (otherCounter + seed + 1) % 2)
        : 0;
    remainingAssists -= rowAssists;

    const keyStat = unitStats[(index + seed) % unitStats.length];
    const rowHasCleanSheet = /\bCS\b|clean sheet/i.test(keyStat);
    const minTeamGoals = Math.max(1, rowGoals + rowAssists);
    const extraGoals = rowGoals === 0 && rowAssists === 0 ? (index + seed) % 3 : (index + seed) % 2;
    const utfGoals = Math.min(4, minTeamGoals + extraGoals);
    const drawBias =
      !rowHasCleanSheet && utfGoals >= 1 && (index + seed) % 4 === 0 ? 0 : 1 + ((index + seed) % 2);
    const oppGoals = rowHasCleanSheet ? 0 : Math.max(0, Math.min(utfGoals, utfGoals - drawBias));
    const score = `${utfGoals} : ${oppGoals}`;

    const minutes = unit === "GOALKEEPERS" ? 90 : [90, 84, 90, 76, 88, 72][(index + seed) % 6];
    const baseRating = 7.0 + ((index * 3 + seed) % 7) * 0.1 + rowGoals * 0.35 + rowAssists * 0.25;
    const clampedRating = Math.min(bestRatingNum - 0.3, Math.max(6.8, baseRating));

    return {
      md,
      opponent,
      opponentShort: getOpponentShortCode(opponent),
      competition: "DIVUP5",
      venue,
      score,
      minutes,
      goals: rowGoals,
      assists: rowAssists,
      keyStat,
      rating: clampedRating.toFixed(1),
    };
  });

  return {
    totalGoals: String(totalGoalsNum).padStart(2, "0"),
    bestMatch,
    goalBreakdown: {
      matches: matchesNum,
      openPlay,
      setPieces,
      assists: assistsNum,
      perNinety,
    },
    matchBreakdown,
    performanceTable,
  };
}

function buildBioMetrics({ seed = 1, unit = "MIDFIELDERS", tier = "Team" }) {
  const isU16 = tier === "U16" || tier === "Under16";
  const isU19 = tier === "U19" || tier === "Under19";

  const age = isU16 ? 14 + (seed % 3) : isU19 ? 17 + (seed % 3) : 20 + (seed % 8);

  const baseHeightByUnit = {
    GOALKEEPERS: isU16 ? 175 : isU19 ? 182 : 186,
    DEFENDERS: isU16 ? 170 : isU19 ? 177 : 181,
    MIDFIELDERS: isU16 ? 164 : isU19 ? 171 : 174,
    FORWARDS: isU16 ? 166 : isU19 ? 173 : 177,
  };
  const heightCm = (baseHeightByUnit[unit] ?? 175) + ((seed * 3) % 8);

  const baseWeightByUnit = {
    GOALKEEPERS: isU16 ? 64 : isU19 ? 72 : 79,
    DEFENDERS: isU16 ? 60 : isU19 ? 69 : 75,
    MIDFIELDERS: isU16 ? 55 : isU19 ? 64 : 69,
    FORWARDS: isU16 ? 57 : isU19 ? 66 : 72,
  };
  const weightKg = (baseWeightByUnit[unit] ?? 70) + ((seed * 2) % 7);

  return {
    height: `${heightCm} cm`,
    weight: `${weightKg} kg`,
    age: `${age} yrs`,
  };
}

function buildSquadPlayer(spec, seed) {
  const fullName =
    spec.fullName ?? [spec.firstName, spec.lastName].filter(Boolean).join(" ").trim();
  const profile = buildPerformanceProfile({
    seed,
    unit: spec.unit,
    tier: spec.tier,
    totalGoals: spec.totalGoals,
    assists: spec.assists,
    matches: spec.matches,
    bestMatch: spec.bestMatch,
  });
  const bio = buildBioMetrics({
    seed,
    unit: spec.unit,
    tier: spec.tier,
  });
  const attributes = buildPlayerAttributes({
    seed,
    unit: spec.unit,
    tier: spec.tier,
    totalGoals: Number(profile.totalGoals) || 0,
    assists: profile.goalBreakdown?.assists ?? 0,
  });

  return {
    id: spec.id,
    firstName: spec.firstName ?? "",
    lastName: spec.lastName ?? fullName,
    fullName,
    name: fullName,
    number: String(spec.number).padStart(2, "0"),
    tier: spec.tier,
    nation: spec.nation ?? "India",
    unit: spec.unit,
    role: spec.role,
    foot: spec.foot ?? "Right",
    height: spec.height ?? bio.height,
    weight: spec.weight ?? bio.weight,
    age: spec.age ?? bio.age,
    quote: spec.quote,
    image: spec.image,
    attributes,
    ...profile,
  };
}

const SHOWCASE_PLAYERS = [
  {
    id: "lionel-messi",
    firstName: "Lionel",
    lastName: "Messi",
    fullName: "Lionel Messi",
    number: "10",
    nation: "Argentina",
    tier: "Main Team",
    unit: "MIDFIELDERS",
    role: "Playmaker",
    foot: "Left",
    quote: "Find the pocket between the lines once and the entire match opens up.",
    totalGoals: 14,
    assists: 11,
    bestMatch: "2G, 2A vs Coastal Strikers",
    image: PRO_IMAGES.messi,
  },
  {
    id: "vinicius-jr",
    firstName: "Vinícius",
    lastName: "Júnior",
    fullName: "Vinícius Júnior",
    number: "20",
    nation: "Brazil",
    tier: "Main Team",
    unit: "FORWARDS",
    role: "Left Forward",
    foot: "Right",
    quote: "Every touchline 1v1 is a sprint duel I expect to win by the second step.",
    totalGoals: 12,
    assists: 7,
    bestMatch: "2G vs Mylapore Rangers",
    image: PRO_IMAGES.vinicius,
  },
  {
    id: "julian-alvarez",
    firstName: "Julián",
    lastName: "Álvarez",
    fullName: "Julián Álvarez",
    number: "09",
    nation: "Argentina",
    tier: "U19",
    unit: "FORWARDS",
    role: "Pressing Forward",
    foot: "Right",
    quote: "Pressing starts from the nine — close the keeper's angle and win it high.",
    totalGoals: 11,
    assists: 5,
    bestMatch: "2G, 1A vs Madras Youth",
    image: PRO_IMAGES.alvarez,
  },
  {
    id: "neymar",
    firstName: "Neymar",
    lastName: "Jr.",
    fullName: "Neymar Jr.",
    number: "10",
    nation: "Brazil",
    tier: "Main Team",
    unit: "MIDFIELDERS",
    role: "Attacking Midfielder",
    foot: "Right",
    quote: "Play fast between three defenders and turn tight grass into a highlight.",
    totalGoals: 9,
    assists: 9,
    bestMatch: "1G, 3A vs Madras Sporting",
    image: PRO_IMAGES.neymar,
  },
  {
    id: "angel-di-maria",
    firstName: "Ángel",
    lastName: "Di María",
    fullName: "Ángel Di María",
    number: "11",
    nation: "Argentina",
    tier: "Main Team",
    unit: "FORWARDS",
    role: "Right Winger",
    foot: "Left",
    quote: "Whip the diagonal into the far post before the fullback sets his hips.",
    totalGoals: 7,
    assists: 8,
    bestMatch: "2G vs Chennai United",
    image: PRO_IMAGES.diMaria,
  },
  {
    id: "rodrygo",
    firstName: "",
    lastName: "Rodrygo",
    fullName: "Rodrygo",
    number: "10",
    nation: "Brazil",
    tier: "U16",
    unit: "FORWARDS",
    role: "Forward",
    foot: "Right",
    quote: "Drift between both half-spaces and stay ruthless when the cutback arrives.",
    totalGoals: 10,
    assists: 4,
    bestMatch: "2G vs Marina Academy U16",
    image: PRO_IMAGES.rodrygo,
  },
  {
    id: "lautaro-martinez",
    firstName: "Lautaro",
    lastName: "Martínez",
    fullName: "Lautaro Martínez",
    number: "22",
    nation: "Argentina",
    tier: "Main Team",
    unit: "FORWARDS",
    role: "Center Forward",
    foot: "Right",
    quote: "Attack the near post first and make every center back feel ninety minutes.",
    totalGoals: 15,
    assists: 4,
    bestMatch: "3G vs Adyar Rovers",
    image: PRO_IMAGES.lautaro,
  },
  {
    id: "raphinha",
    firstName: "",
    lastName: "Raphinha",
    fullName: "Raphinha",
    number: "11",
    nation: "Brazil",
    tier: "U19",
    unit: "FORWARDS",
    role: "Right Winger",
    foot: "Left",
    quote: "Sprint back to win the counter-press, then sprint forward to finish it.",
    totalGoals: 8,
    assists: 6,
    bestMatch: "2G, 1A vs Guindy Colts",
    image: PRO_IMAGES.raphinha,
  },
  {
    id: "enzo-fernandez",
    firstName: "Enzo",
    lastName: "Fernández",
    fullName: "Enzo Fernández",
    number: "24",
    nation: "Argentina",
    tier: "U19",
    unit: "MIDFIELDERS",
    role: "Midfielder",
    foot: "Right",
    quote: "Break the first pressing wave with one vertical pass and accelerate the game.",
    totalGoals: 4,
    assists: 7,
    bestMatch: "1G, 2A vs Chennai Colts U19",
    image: PRO_IMAGES.enzo,
  },
  {
    id: "endrick",
    firstName: "",
    lastName: "Endrick",
    fullName: "Endrick",
    number: "21",
    nation: "Brazil",
    tier: "U19",
    unit: "FORWARDS",
    role: "Center Forward",
    foot: "Left",
    quote: "Half a yard at the edge of the box is all the invitation needed to strike.",
    totalGoals: 13,
    assists: 3,
    bestMatch: "3G vs Chennai Colts U19",
    image: PRO_IMAGES.endrick,
  },
  {
    id: "emiliano-martinez",
    firstName: "Emiliano",
    lastName: "Martínez",
    fullName: "Emiliano Martínez",
    number: "23",
    nation: "Argentina",
    tier: "Main Team",
    unit: "GOALKEEPERS",
    role: "Goalkeeper",
    foot: "Right",
    quote: "Own the penalty box early so the back line can squeeze thirty meters higher.",
    totalGoals: 0,
    assists: 0,
    bestMatch: "6 Saves vs Coastal Strikers",
    image: PRO_IMAGES.martinezGk,
  },
  {
    id: "alisson",
    firstName: "Alisson",
    lastName: "Becker",
    fullName: "Alisson Becker",
    number: "01",
    nation: "Brazil",
    tier: "Main Team",
    unit: "GOALKEEPERS",
    role: "Goalkeeper",
    foot: "Right",
    quote: "Stay calm on the 1v1 angle and launch the counter with the first throw.",
    totalGoals: 0,
    assists: 1,
    bestMatch: "Clean Sheet vs Mylapore",
    image: PRO_IMAGES.alisson,
  },
  {
    id: "alexis-mac-allister",
    firstName: "Alexis",
    lastName: "Mac Allister",
    fullName: "Alexis Mac Allister",
    number: "20",
    nation: "Argentina",
    tier: "U16",
    unit: "MIDFIELDERS",
    role: "Midfielder",
    foot: "Right",
    quote: "Two clean touches under pressure keep the entire eleven moving as one unit.",
    totalGoals: 6,
    assists: 7,
    bestMatch: "1G, 2A vs Velachery U16",
    image: PRO_IMAGES.macAllister,
  },
  {
    id: "casemiro",
    firstName: "",
    lastName: "Casemiro",
    fullName: "Casemiro",
    number: "05",
    nation: "Brazil",
    tier: "Main Team",
    unit: "MIDFIELDERS",
    role: "Defensive Midfielder",
    foot: "Right",
    quote: "Read the counter two passes early and shut down the central corridor.",
    totalGoals: 3,
    assists: 3,
    bestMatch: "1G, 9 Tackles vs Strikers",
    image: PRO_IMAGES.casemiro,
  },
  {
    id: "cristian-romero",
    firstName: "Cristian",
    lastName: "Romero",
    fullName: "Cristian Romero",
    number: "13",
    nation: "Argentina",
    tier: "U19",
    unit: "DEFENDERS",
    role: "Center Back",
    foot: "Right",
    quote: "Step front-foot into every duel so forwards never turn toward our goal.",
    totalGoals: 2,
    assists: 1,
    bestMatch: "100% Duels vs Madras FC",
    image: PRO_IMAGES.romero,
  },
  {
    id: "estevao",
    firstName: "",
    lastName: "Estêvão",
    fullName: "Estêvão",
    number: "20",
    nation: "Brazil",
    tier: "U16",
    unit: "FORWARDS",
    role: "Right Winger",
    foot: "Left",
    quote: "Stay sharp on the touchline, cut inside on the left foot, and punish space.",
    totalGoals: 9,
    assists: 6,
    bestMatch: "2G, 1A vs Marina U16",
    image: PRO_IMAGES.estevao,
  },
].map((spec, index) => buildSquadPlayer(spec, index + 1));

const SHOWCASE_BY_ID = Object.fromEntries(SHOWCASE_PLAYERS.map((player) => [player.id, player]));

const TEAM_ROSTER = [
  {
    id: "team-dinesh-pandiyan",
    firstName: "Dinesh",
    lastName: "Pandiyan",
    number: "01",
    unit: "GOALKEEPERS",
    role: "Sweeper Keeper",
    foot: "Right",
    totalGoals: 0,
    bestMatch: "6 Saves vs Coastal Strikers",
    quote: "Sweep behind the high line early and turn every back pass into a forward launch.",
    image: PRO_IMAGES.martinezGk,
  },
  {
    id: "team-gowtham-sekar",
    firstName: "Gowtham",
    lastName: "Sekar",
    number: "02",
    unit: "DEFENDERS",
    role: "Right Back",
    foot: "Right",
    totalGoals: 2,
    bestMatch: "2 Assists vs Madras FC",
    quote: "Lock down the right channel first, then overlap hard when the winger tucks in.",
    image: PRO_IMAGES.molina,
  },
  {
    id: "team-saravanan-elango",
    firstName: "Saravanan",
    lastName: "Elango",
    number: "03",
    unit: "DEFENDERS",
    role: "Inverted Fullback",
    foot: "Left",
    totalGoals: 2,
    bestMatch: "1G vs Adyar Rovers",
    quote: "Step into midfield during buildup to give the pivot an extra passing lane.",
    image: PRO_IMAGES.paredes,
  },
  {
    id: "team-mithun-chakravarthy",
    firstName: "Mithun",
    lastName: "Chakravarthy",
    number: "04",
    unit: "DEFENDERS",
    role: "Center Back (C)",
    foot: "Right",
    totalGoals: 3,
    bestMatch: "1G, Clean Sheet vs Strikers",
    quote: "Hold the line at thirty meters and keep every voice organized for ninety minutes.",
    image: PRO_IMAGES.romero,
  },
  {
    id: "team-nithish-babu",
    firstName: "Nithish",
    lastName: "Babu K.",
    number: "05",
    unit: "DEFENDERS",
    role: "Ball-Playing CB",
    foot: "Left",
    totalGoals: 1,
    bestMatch: "94% Pass Acc vs Guindy",
    quote: "Break the first press with a crisp vertical pass into the half-space pocket.",
    image: PRO_IMAGES.marquinhos,
  },
  {
    id: "team-surya-prakash",
    firstName: "Surya",
    lastName: "Prakash",
    number: "06",
    unit: "MIDFIELDERS",
    role: "Deep Holding 6",
    foot: "Right",
    totalGoals: 3,
    bestMatch: "9 Tackles vs Coastal FC",
    quote: "Screen the center backs, win second balls, and recycle possession at tempo.",
    image: PRO_IMAGES.casemiro,
  },
  {
    id: "team-yuvan-shankar",
    firstName: "Yuvan",
    lastName: "Shankar",
    number: "07",
    unit: "FORWARDS",
    role: "Right Winger",
    foot: "Left",
    totalGoals: 8,
    bestMatch: "2G vs Chennai United",
    quote: "Attack the fullback's outside shoulder and bend strikes toward the far corner.",
    image: PRO_IMAGES.diMaria,
  },
  {
    id: "team-kavin-arasu",
    firstName: "Kavin",
    lastName: "Arasu",
    number: "08",
    unit: "MIDFIELDERS",
    role: "Box-to-Box 8",
    foot: "Right",
    totalGoals: 5,
    bestMatch: "1G, 1A vs Madras Sporting",
    quote: "Press the ball carrier on cue and arrive late inside the six-yard corridor.",
    image: PRO_IMAGES.macAllister,
  },
  {
    id: "team-vikramaditya-s",
    firstName: "Vikramaditya",
    lastName: "S.",
    number: "09",
    unit: "FORWARDS",
    role: "Center Forward",
    foot: "Right",
    totalGoals: 14,
    bestMatch: "3G vs Adyar Rovers",
    quote: "Pin both center backs, sprint the channels, and finish first-time in the box.",
    image: PRO_IMAGES.alvarez,
  },
  {
    id: "team-roshan-dev",
    firstName: "Roshan",
    lastName: "Dev",
    number: "10",
    unit: "MIDFIELDERS",
    role: "Attacking Midfielder",
    foot: "Left",
    totalGoals: 11,
    bestMatch: "2G, 2A vs Coastal Strikers",
    quote: "Receive on the half-turn between lines and slide strikers cleanly through on goal.",
    image: PRO_IMAGES.messi,
  },
  {
    id: "team-deepak-varma",
    firstName: "Deepak",
    lastName: "Varma",
    number: "11",
    unit: "FORWARDS",
    role: "Left Inside Forward",
    foot: "Right",
    totalGoals: 12,
    bestMatch: "2G vs Mylapore Rangers",
    quote: "Isolate defenders wide left, drop a shoulder, and accelerate across the box.",
    image: PRO_IMAGES.vinicius,
  },
  {
    id: "team-siddharth-raj",
    firstName: "Siddharth",
    lastName: "Raj",
    number: "12",
    unit: "GOALKEEPERS",
    role: "Reserve Sweeper GK",
    foot: "Right",
    totalGoals: 0,
    bestMatch: "5 Saves vs Guindy FC",
    quote: "Stay sharp from minute one and command every set piece inside the six.",
    image: PRO_IMAGES.richarlison,
  },
  {
    id: "team-harish-murali",
    firstName: "Harish",
    lastName: "Murali",
    number: "13",
    unit: "GOALKEEPERS",
    role: "Shot Stopper",
    foot: "Left",
    totalGoals: 0,
    bestMatch: "Clean Sheet vs Mylapore",
    quote: "Set the feet early, shrink the near-post angle, and claim every high cross.",
    image: PRO_IMAGES.alisson,
  },
  {
    id: "team-prakash-mani",
    firstName: "Prakash",
    lastName: "Mani",
    number: "14",
    unit: "MIDFIELDERS",
    role: "Defensive Midfielder",
    foot: "Right",
    totalGoals: 4,
    bestMatch: "1G, 2A vs Colts U19",
    quote: "Dictate rhythm from deep and snap transitions shut before counters breathe.",
    image: PRO_IMAGES.enzo,
  },
  {
    id: "team-bala-murugan",
    firstName: "Bala",
    lastName: "Murugan",
    number: "15",
    unit: "DEFENDERS",
    role: "Center Back",
    foot: "Right",
    totalGoals: 1,
    bestMatch: "100% Duels vs Rangers",
    quote: "Win the first aerial contact cleanly and clear the danger zone decisively.",
    image: PRO_IMAGES.militao,
  },
  {
    id: "team-ajith-kumar",
    firstName: "Ajith",
    lastName: "Kumar R.",
    number: "16",
    unit: "MIDFIELDERS",
    role: "Mezzala",
    foot: "Right",
    totalGoals: 6,
    bestMatch: "3 Assists vs Mylapore",
    quote: "Combine in tight triangles out wide and unlock packed low blocks with pace.",
    image: PRO_IMAGES.neymar,
  },
  {
    id: "team-vigneshwaran-t",
    firstName: "Vigneshwaran",
    lastName: "T.",
    number: "17",
    unit: "DEFENDERS",
    role: "Right Wing Back",
    foot: "Right",
    totalGoals: 2,
    bestMatch: "2 Assists vs Rovers",
    quote: "Hold width from touchline to touchline and whip early crosses across goal.",
    image: PRO_IMAGES.raphinha,
  },
  {
    id: "team-manoj-prabhu",
    firstName: "Manoj",
    lastName: "Prabhu",
    number: "18",
    unit: "DEFENDERS",
    role: "Left Center Back",
    foot: "Left",
    totalGoals: 2,
    bestMatch: "1G vs Marina Academy",
    quote: "Cover the left channel relentlessly and feed switches straight to the weak side.",
    image: PRO_IMAGES.dePaul,
  },
  {
    id: "team-praveen-antony",
    firstName: "Praveen",
    lastName: "Antony",
    number: "19",
    unit: "FORWARDS",
    role: "Impact Striker",
    foot: "Right",
    totalGoals: 9,
    bestMatch: "2G off bench vs Colts",
    quote: "Bring fresh legs after sixty minutes and stretch tired defenses down the middle.",
    image: PRO_IMAGES.lautaro,
  },
  {
    id: "team-lokesh-kannan",
    firstName: "Lokesh",
    lastName: "Kannan",
    number: "20",
    unit: "MIDFIELDERS",
    role: "Central Midfielder",
    foot: "Left",
    totalGoals: 5,
    bestMatch: "1G, 1A vs Velachery",
    quote: "Keep the ball moving at one or two touches so the press never settles.",
    image: PRO_IMAGES.paqueta,
  },
  {
    id: "team-sathish-kumar",
    firstName: "Sathish",
    lastName: "Kumar V.",
    number: "21",
    unit: "FORWARDS",
    role: "Wide Forward",
    foot: "Left",
    totalGoals: 10,
    bestMatch: "2G, 1A vs Marina U16",
    quote: "Sprint diagonally off the shoulder and punish any space inside the box.",
    image: PRO_IMAGES.endrick,
  },
  {
    id: "team-naveen-bharathi",
    firstName: "Naveen",
    lastName: "Bharathi",
    number: "22",
    unit: "DEFENDERS",
    role: "Utility Fullback",
    foot: "Both",
    totalGoals: 1,
    bestMatch: "Clean Sheet vs Colts",
    quote: "Slot into either flank without drop-off and track runners all the way home.",
    image: PRO_IMAGES.rodrygo,
  },
  {
    id: "team-dharshan-arul",
    firstName: "Dharshan",
    lastName: "Arul",
    number: "23",
    unit: "FORWARDS",
    role: "Half-Space Forward",
    foot: "Left",
    totalGoals: 8,
    bestMatch: "2G vs Coastal Strikers",
    quote: "Drift between center-back and fullback, receive on the half-turn, and finish low.",
    image: PRO_IMAGES.dybala,
  },
].map((spec, index) => buildSquadPlayer({ ...spec, tier: "Team", nation: "India" }, index + 17));

const UNDER19_ROSTER = [
  {
    id: "u19-01-aarav-krishnan",
    firstName: "Aarav",
    lastName: "Krishnan",
    number: "01",
    unit: "GOALKEEPERS",
    role: "Sweeper Keeper",
    foot: "Right",
    totalGoals: 0,
    bestMatch: "6 Saves vs Chennai Colts U19",
    quote: "Communicate early on transitions and start U19 attacks with clean distribution.",
    image: PRO_IMAGES.martinezGk,
  },
  {
    id: "u19-02-karthik-venkatesh",
    firstName: "Karthik",
    lastName: "Venkatesh",
    number: "02",
    unit: "DEFENDERS",
    role: "Right Back",
    foot: "Right",
    totalGoals: 2,
    bestMatch: "2 Assists vs Madras Youth U19",
    quote: "Time the overlapping sprint to arrive level with the penalty spot.",
    image: PRO_IMAGES.molina,
  },
  {
    id: "u19-03-rohit-subramani",
    firstName: "Rohit",
    lastName: "Subramani",
    number: "03",
    unit: "DEFENDERS",
    role: "Left Back",
    foot: "Left",
    totalGoals: 1,
    bestMatch: "1G vs Guindy Colts U19",
    quote: "Keep wingers pinned to the touchline and deliver driven cutbacks on the run.",
    image: PRO_IMAGES.paredes,
  },
  {
    id: "u19-04-mateo-silva",
    firstName: "Mateo",
    lastName: "Silva",
    number: "04",
    nation: "Brazil",
    unit: "DEFENDERS",
    role: "Center Back (C)",
    foot: "Right",
    totalGoals: 3,
    bestMatch: "1G, Clean Sheet vs Marina Youth U19",
    quote: "Lead the U19 line with calm positioning and decisive first contacts.",
    image: PRO_IMAGES.marquinhos,
  },
  {
    id: "u19-05-dev-narayanan",
    firstName: "Dev",
    lastName: "Narayanan",
    number: "05",
    unit: "DEFENDERS",
    role: "Ball-Playing CB",
    foot: "Left",
    totalGoals: 2,
    bestMatch: "95% Pass Acc vs Adyar Colts U19",
    quote: "Step into space with the ball at foot to pull markers out of shape.",
    image: PRO_IMAGES.romero,
  },
  {
    id: "u19-06-akash-selvam",
    firstName: "Akash",
    lastName: "Selvam",
    number: "06",
    unit: "MIDFIELDERS",
    role: "Deep Holding 6",
    foot: "Right",
    totalGoals: 2,
    bestMatch: "8 Tackles vs Madras Youth U19",
    quote: "Protect zone fourteen and recycle switches faster than the opponent shifts.",
    image: PRO_IMAGES.casemiro,
  },
  {
    id: "u19-07-gabriel-santos",
    firstName: "Gabriel",
    lastName: "Santos",
    number: "07",
    nation: "Brazil",
    unit: "FORWARDS",
    role: "Right Winger",
    foot: "Left",
    totalGoals: 8,
    bestMatch: "2G, 1A vs Guindy Colts U19",
    quote: "Press the fullback within five seconds and attack inside onto the left foot.",
    image: PRO_IMAGES.raphinha,
  },
  {
    id: "u19-08-pranesh-mohan",
    firstName: "Pranesh",
    lastName: "Mohan",
    number: "08",
    unit: "MIDFIELDERS",
    role: "Box-to-Box 8",
    foot: "Right",
    totalGoals: 5,
    bestMatch: "1G, 2A vs Mylapore Academy U19",
    quote: "Connect defense to attack with relentless forward runs through the channels.",
    image: PRO_IMAGES.macAllister,
  },
  {
    id: "u19-09-tomas-fernandez",
    firstName: "Tomás",
    lastName: "Fernández",
    number: "09",
    nation: "Argentina",
    unit: "FORWARDS",
    role: "Center Forward",
    foot: "Right",
    totalGoals: 12,
    bestMatch: "3G vs Velachery U19",
    quote: "Harass center backs all game and strike ruthlessly inside the box.",
    image: PRO_IMAGES.alvarez,
  },
  {
    id: "u19-10-aditya-ramachandran",
    firstName: "Aditya",
    lastName: "Ramachandran",
    number: "10",
    unit: "MIDFIELDERS",
    role: "Attacking Midfielder",
    foot: "Left",
    totalGoals: 9,
    bestMatch: "2G, 1A vs Marina Youth U19",
    quote: "Find the soft shoulder behind midfield and bend shots from twenty yards.",
    image: PRO_IMAGES.dybala,
  },
  {
    id: "u19-11-lucas-ferreira",
    firstName: "Lucas",
    lastName: "Ferreira",
    number: "11",
    nation: "Brazil",
    unit: "FORWARDS",
    role: "Left Inside Forward",
    foot: "Right",
    totalGoals: 11,
    bestMatch: "2G vs Chennai Colts U19",
    quote: "Take defenders on early and force fouls or openings inside the area.",
    image: PRO_IMAGES.vinicius,
  },
  {
    id: "u19-12-nikhil-senthil",
    firstName: "Nikhil",
    lastName: "Senthil",
    number: "12",
    unit: "DEFENDERS",
    role: "Recovery Center Back",
    foot: "Right",
    totalGoals: 1,
    bestMatch: "100% Duels vs Tambaram XI U19",
    quote: "Win the race into the corner and deny every through-ball in transition.",
    image: PRO_IMAGES.militao,
  },
  {
    id: "u19-13-shreyas-rajan",
    firstName: "Shreyas",
    lastName: "Rajan",
    number: "13",
    unit: "GOALKEEPERS",
    role: "Shot Stopper",
    foot: "Left",
    totalGoals: 0,
    bestMatch: "Clean Sheet vs Mylapore Academy U19",
    quote: "Stay tall in one-on-ones and claim crosses cleanly above the crowd.",
    image: PRO_IMAGES.alisson,
  },
  {
    id: "u19-14-thiago-rojas",
    firstName: "Thiago",
    lastName: "Rojas",
    number: "14",
    nation: "Argentina",
    unit: "MIDFIELDERS",
    role: "Deep Playmaker",
    foot: "Right",
    totalGoals: 4,
    bestMatch: "1G, 2A vs Chennai Colts U19",
    quote: "Scan twice before receiving and break lines with one forward touch.",
    image: PRO_IMAGES.enzo,
  },
  {
    id: "u19-15-sanjay-baskar",
    firstName: "Sanjay",
    lastName: "Baskar",
    number: "15",
    unit: "DEFENDERS",
    role: "Wing Back",
    foot: "Right",
    totalGoals: 2,
    bestMatch: "2 Assists vs Adyar Colts U19",
    quote: "Match the winger stride for stride, then drive past him on the turnover.",
    image: PRO_IMAGES.dePaul,
  },
  {
    id: "u19-16-ishaan-nair",
    firstName: "Ishaan",
    lastName: "Nair",
    number: "16",
    unit: "MIDFIELDERS",
    role: "Mezzala",
    foot: "Left",
    totalGoals: 6,
    bestMatch: "1G, 1A vs Guindy Colts U19",
    quote: "Slip passes around the corner and keep U19 possession fluid under pressure.",
    image: PRO_IMAGES.paqueta,
  },
  {
    id: "u19-17-varun-balaji",
    firstName: "Varun",
    lastName: "Balaji",
    number: "17",
    unit: "FORWARDS",
    role: "Wide Creator",
    foot: "Left",
    totalGoals: 7,
    bestMatch: "2G vs Mylapore Academy U19",
    quote: "Deliver early whipped balls across the six-yard box before defenders set.",
    image: PRO_IMAGES.diMaria,
  },
  {
    id: "u19-18-kunal-raghav",
    firstName: "Kunal",
    lastName: "Raghav",
    number: "18",
    unit: "MIDFIELDERS",
    role: "Creative 10",
    foot: "Right",
    totalGoals: 6,
    bestMatch: "3 Assists vs Tambaram XI U19",
    quote: "Turn half-chances in crowded pockets into clear shots for our forwards.",
    image: PRO_IMAGES.neymar,
  },
  {
    id: "u19-19-rafael-oliveira",
    firstName: "Rafael",
    lastName: "Oliveira",
    number: "19",
    nation: "Brazil",
    unit: "FORWARDS",
    role: "Second Striker",
    foot: "Right",
    totalGoals: 10,
    bestMatch: "2G, 1A vs Madras Youth U19",
    quote: "Ghost into the space behind the nine and finish rebounds on instinct.",
    image: PRO_IMAGES.lautaro,
  },
  {
    id: "u19-20-arjun-vasanth",
    firstName: "Arjun",
    lastName: "Vasanth",
    number: "20",
    unit: "MIDFIELDERS",
    role: "Central Midfielder",
    foot: "Left",
    totalGoals: 4,
    bestMatch: "1G vs Marina Youth U19",
    quote: "Play crisp triangles through midfield and keep the press compact.",
    image: PRO_IMAGES.messi,
  },
  {
    id: "u19-21-vihan-deshmukh",
    firstName: "Vihan",
    lastName: "Deshmukh",
    number: "21",
    unit: "FORWARDS",
    role: "Impact Striker",
    foot: "Left",
    totalGoals: 13,
    bestMatch: "3G vs Chennai Colts U19",
    quote: "Strike clean across the ball with zero hesitation when space opens.",
    image: PRO_IMAGES.endrick,
  },
  {
    id: "u19-22-aryan-thangavel",
    firstName: "Aryan",
    lastName: "Thangavel",
    number: "22",
    unit: "FORWARDS",
    role: "Inverted Winger",
    foot: "Left",
    totalGoals: 8,
    bestMatch: "2G off bench vs Adyar Colts U19",
    quote: "Bring direct speed on the flank and run at tired legs immediately.",
    image: PRO_IMAGES.estevao,
  },
  {
    id: "u19-23-sriram-velu",
    firstName: "Sriram",
    lastName: "Velu",
    number: "23",
    unit: "MIDFIELDERS",
    role: "Attacking Midfielder",
    foot: "Right",
    totalGoals: 7,
    bestMatch: "1G, 2A vs Guindy Colts U19",
    quote: "Connect the midfield diamond under pressure and slip passes into the wide channels.",
    image: PRO_IMAGES.rodrygo,
  },
].map((spec, index) => buildSquadPlayer({ ...spec, tier: "Under19" }, index + 39));

const UNDER16_ROSTER = [
  {
    id: "u16-01-rithvik-suresh",
    firstName: "Rithvik",
    lastName: "Suresh",
    number: "01",
    unit: "GOALKEEPERS",
    role: "Sweeper Keeper",
    foot: "Right",
    totalGoals: 0,
    bestMatch: "5 Saves vs Marina U16",
    quote: "Stay composed on back passes and direct the U16 back four clearly.",
    image: PRO_IMAGES.alisson,
  },
  {
    id: "u16-02-tharun-balan",
    firstName: "Tharun",
    lastName: "Balan",
    number: "02",
    unit: "DEFENDERS",
    role: "Right Back",
    foot: "Right",
    totalGoals: 1,
    bestMatch: "2 Assists vs Velachery U16",
    quote: "Recover quickly after overlaps and keep crosses simple and low.",
    image: PRO_IMAGES.molina,
  },
  {
    id: "u16-03-kabilan-murugan",
    firstName: "Kabilan",
    lastName: "Murugan",
    number: "03",
    unit: "DEFENDERS",
    role: "Left Back",
    foot: "Left",
    totalGoals: 1,
    bestMatch: "Clean Sheet vs Adyar Juniors U16",
    quote: "Track every diagonal run and step up cleanly with the rest of the line.",
    image: PRO_IMAGES.paredes,
  },
  {
    id: "u16-04-harsh-vardhan",
    firstName: "Harsh",
    lastName: "Vardhan",
    number: "04",
    unit: "DEFENDERS",
    role: "Center Back (C)",
    foot: "Right",
    totalGoals: 2,
    bestMatch: "1G, Clean Sheet vs Marina U16",
    quote: "Lead by communication and keep every academy defender switched on.",
    image: PRO_IMAGES.romero,
  },
  {
    id: "u16-05-yashwanth-kumar",
    firstName: "Yashwanth",
    lastName: "Kumar",
    number: "05",
    unit: "DEFENDERS",
    role: "Ball-Playing CB",
    foot: "Right",
    totalGoals: 1,
    bestMatch: "93% Pass Acc vs Mylapore U16",
    quote: "Stay calm under the high press and find our six between strikers.",
    image: PRO_IMAGES.marquinhos,
  },
  {
    id: "u16-06-nirmal-selvaraj",
    firstName: "Nirmal",
    lastName: "Selvaraj",
    number: "06",
    unit: "MIDFIELDERS",
    role: "Deep Holding 6",
    foot: "Right",
    totalGoals: 2,
    bestMatch: "7 Tackles vs Guindy Academy U16",
    quote: "Keep the midfield spacing tight and win second balls immediately.",
    image: PRO_IMAGES.casemiro,
  },
  {
    id: "u16-07-kaviyan-ravi",
    firstName: "Kaviyan",
    lastName: "Ravi",
    number: "07",
    unit: "FORWARDS",
    role: "Right Winger",
    foot: "Left",
    totalGoals: 9,
    bestMatch: "2G, 1A vs Marina U16",
    quote: "Stay fearless 1v1 out wide and cut inside with conviction.",
    image: PRO_IMAGES.estevao,
  },
  {
    id: "u16-08-siddhanth-rao",
    firstName: "Siddhanth",
    lastName: "Rao",
    number: "08",
    unit: "MIDFIELDERS",
    role: "Box-to-Box 8",
    foot: "Left",
    totalGoals: 6,
    bestMatch: "1G, 2A vs Velachery U16",
    quote: "Keep the tempo high with two-touch combinations across midfield.",
    image: PRO_IMAGES.macAllister,
  },
  {
    id: "u16-09-sanjeev-nathan",
    firstName: "Sanjeev",
    lastName: "Nathan",
    number: "09",
    unit: "FORWARDS",
    role: "Center Forward",
    foot: "Right",
    totalGoals: 10,
    bestMatch: "2G vs Marina Academy U16",
    quote: "Make sharp darts across the front post whenever the ball reaches wide.",
    image: PRO_IMAGES.rodrygo,
  },
  {
    id: "u16-10-rehan-fernando",
    firstName: "Rehan",
    lastName: "Fernando",
    number: "10",
    unit: "MIDFIELDERS",
    role: "Attacking Midfielder",
    foot: "Left",
    totalGoals: 8,
    bestMatch: "2G, 1A vs Kilpauk U16",
    quote: "Pick up pockets behind midfield and slide crisp passes into space.",
    image: PRO_IMAGES.dybala,
  },
  {
    id: "u16-11-jai-aditya",
    firstName: "Jai",
    lastName: "Aditya",
    number: "11",
    unit: "FORWARDS",
    role: "Left Inside Forward",
    foot: "Right",
    totalGoals: 9,
    bestMatch: "2G vs Adyar Juniors U16",
    quote: "Sprint behind fullbacks on the blindside and finish cleanly.",
    image: PRO_IMAGES.vinicius,
  },
  {
    id: "u16-12-pranav-ashok",
    firstName: "Pranav",
    lastName: "Ashok",
    number: "12",
    unit: "DEFENDERS",
    role: "Center Back",
    foot: "Right",
    totalGoals: 1,
    bestMatch: "100% Duels vs Madras Colts U16",
    quote: "Step front-foot to intercept passes before forwards can turn.",
    image: PRO_IMAGES.militao,
  },
  {
    id: "u16-13-abhinav-gopal",
    firstName: "Abhinav",
    lastName: "Gopal",
    number: "13",
    unit: "GOALKEEPERS",
    role: "Shot Stopper",
    foot: "Right",
    totalGoals: 0,
    bestMatch: "6 Saves vs Velachery U16",
    quote: "Own the six-yard area and stay loud on corners and free kicks.",
    image: PRO_IMAGES.martinezGk,
  },
  {
    id: "u16-14-matteo-almeida",
    firstName: "Matteo",
    lastName: "Almeida",
    number: "14",
    nation: "Brazil",
    unit: "MIDFIELDERS",
    role: "Deep Playmaker",
    foot: "Right",
    totalGoals: 4,
    bestMatch: "1G, 2A vs Guindy Academy U16",
    quote: "Switch the point of attack quickly so our wingers face isolated defenders.",
    image: PRO_IMAGES.enzo,
  },
  {
    id: "u16-15-dhruv-senthil",
    firstName: "Dhruv",
    lastName: "Senthil",
    number: "15",
    unit: "DEFENDERS",
    role: "Wing Back",
    foot: "Right",
    totalGoals: 2,
    bestMatch: "2 Assists vs Mylapore U16",
    quote: "Stay relentless up and down the touchline from kickoff to full time.",
    image: PRO_IMAGES.dePaul,
  },
  {
    id: "u16-16-rishabh-menon",
    firstName: "Rishabh",
    lastName: "Menon",
    number: "16",
    unit: "MIDFIELDERS",
    role: "Mezzala",
    foot: "Left",
    totalGoals: 5,
    bestMatch: "1G, 1A vs Kilpauk U16",
    quote: "Combine tightly on the left half-space and create overloads near the box.",
    image: PRO_IMAGES.paqueta,
  },
  {
    id: "u16-17-elango-prakash",
    firstName: "Elango",
    lastName: "Prakash",
    number: "17",
    unit: "FORWARDS",
    role: "Right Winger",
    foot: "Left",
    totalGoals: 6,
    bestMatch: "2G vs Guindy Academy U16",
    quote: "Attack space with speed and bend early service toward the far post.",
    image: PRO_IMAGES.diMaria,
  },
  {
    id: "u16-18-joaquin-cabrera",
    firstName: "Joaquin",
    lastName: "Cabrera",
    number: "18",
    nation: "Argentina",
    unit: "MIDFIELDERS",
    role: "Creative 10",
    foot: "Right",
    totalGoals: 7,
    bestMatch: "2 Assists vs Marina U16",
    quote: "Play with joy in tight spaces and spot the third-man run early.",
    image: PRO_IMAGES.neymar,
  },
  {
    id: "u16-19-tarun-sharma",
    firstName: "Tarun",
    lastName: "Sharma",
    number: "19",
    unit: "FORWARDS",
    role: "Pressing Forward",
    foot: "Right",
    totalGoals: 8,
    bestMatch: "2G, 1A vs Madras Colts U16",
    quote: "Trigger the high press from the front and stay composed one-on-one.",
    image: PRO_IMAGES.alvarez,
  },
  {
    id: "u16-20-nithin-aravind",
    firstName: "Nithin",
    lastName: "Aravind",
    number: "20",
    unit: "FORWARDS",
    role: "Striker",
    foot: "Right",
    totalGoals: 9,
    bestMatch: "2G vs Adyar Juniors U16",
    quote: "Fight for every aerial ball and stay alert inside the six-yard box.",
    image: PRO_IMAGES.lautaro,
  },
  {
    id: "u16-21-aakash-bharath",
    firstName: "Aakash",
    lastName: "Bharath",
    number: "21",
    unit: "FORWARDS",
    role: "Impact Striker",
    foot: "Left",
    totalGoals: 10,
    bestMatch: "2G off bench vs Velachery U16",
    quote: "Back your first touch on the turn and strike cleanly across goal.",
    image: PRO_IMAGES.endrick,
  },
  {
    id: "u16-22-kiran-rajesh",
    firstName: "Kiran",
    lastName: "Rajesh",
    number: "22",
    unit: "FORWARDS",
    role: "Target Forward",
    foot: "Right",
    totalGoals: 7,
    bestMatch: "2G vs Mylapore U16",
    quote: "Hold up play with strength and attack every near-post delivery.",
    image: PRO_IMAGES.richarlison,
  },
  {
    id: "u16-23-keshav-selva",
    firstName: "Keshav",
    lastName: "Selva",
    number: "23",
    unit: "MIDFIELDERS",
    role: "Wide Playmaker",
    foot: "Left",
    totalGoals: 6,
    bestMatch: "1G, 1A vs Kilpauk U16",
    quote: "Check inside to create overloads and deliver whipped diagonals toward the back post.",
    image: PRO_IMAGES.raphinha,
  },
].map((spec, index) => buildSquadPlayer({ ...spec, tier: "Under16" }, index + 61));

const ROSTER_BY_TIER = {
  Team: TEAM_ROSTER,
  Under19: UNDER19_ROSTER,
  Under16: UNDER16_ROSTER,
};

export const SQUAD_DATA = {
  hero: {
    eyebrow: "FIRST TEAM ROSTER • DIVUP5 SEASON 01",
    title: "LOCKED IN FOR NINETY MINUTES.",
    subtitle:
      "Zero passengers, high-tempo pressing, and clean ball progression — twenty-three squad players ready to cook from the first whistle.",
  },
  playersOfTheWeek: {
    eyebrow: "01 / PLAYERS OF THE WEEK",
    title: "Weekly Standouts by Tier.",
    subtitle:
      "Select Main Team, U19, or U16 to review matchweek leaders across every club pathway.",
    tiers: ["Main Team", "U19", "U16"],
    byTier: {
      "Main Team": [
        SHOWCASE_BY_ID["lionel-messi"],
        SHOWCASE_BY_ID["vinicius-jr"],
        SHOWCASE_BY_ID["emiliano-martinez"],
      ],
      U19: [
        SHOWCASE_BY_ID["endrick"],
        SHOWCASE_BY_ID["julian-alvarez"],
        SHOWCASE_BY_ID["enzo-fernandez"],
      ],
      U16: [
        SHOWCASE_BY_ID["estevao"],
        SHOWCASE_BY_ID["rodrygo"],
        SHOWCASE_BY_ID["alexis-mac-allister"],
      ],
    },
  },
  showcase: {
    eyebrow: "02 / SQUAD CUTOUTS",
    title: "Select Any Player to Expand.",
    subtitle:
      "Click a silhouette to inspect their full matchday spotlight while the rest of the floor clears.",
    players: SHOWCASE_PLAYERS,
  },
  system: {
    eyebrow: "03 / TACTICAL IDENTITY",
    title: "How United Thamizhagam FC Sets Up On Matchday.",
    description:
      "Built around a fluid 4-3-3 vertical press that squeezes midfield pockets and attacks half-spaces directly. Training sessions lock tactical triggers twice a week alongside matchday conditioning.",
    specs: [
      { label: "BASE SHAPE", value: "4-3-3 Press" },
      { label: "AVG SQUAD AGE", value: "21.4 YRS" },
      { label: "SEASON TARGET", value: "18+ PTS" },
      { label: "WEEKLY LOAD", value: "3 SESSIONS" },
    ],
  },
  roster: {
    eyebrow: "04 / REGISTERED PLAYERS",
    title: "Squad Directory.",
    subtitle: "Browse all 23 players across Team, Under19, and Under16.",
    positions: ["ALL", "GOALKEEPERS", "DEFENDERS", "MIDFIELDERS", "FORWARDS"],
    tiers: ["Team", "Under19", "Under16"],
    byTier: ROSTER_BY_TIER,
    players: ROSTER_BY_TIER.Team,
  },
  trialsBanner: {
    eyebrow: "OPEN SELECTION",
    title: "Think You Belong in This Dressing Room?",
    description:
      "We run open competitive trials before every new ten-match DIVUP cycle. Bring boots, fitness, and zero excuses.",
    ctaLabel: "Apply",
    ctaHref: ROUTES.CONTACT,
  },
};

export function getAllSquadPlayers() {
  const deduped = new Map();
  const sources = [
    ...SQUAD_DATA.showcase.players,
    ...SQUAD_DATA.roster.byTier.Team,
    ...SQUAD_DATA.roster.byTier.Under19,
    ...SQUAD_DATA.roster.byTier.Under16,
  ];

  for (const player of sources) {
    if (player?.id && !deduped.has(player.id)) {
      deduped.set(player.id, player);
    }
  }

  return Array.from(deduped.values());
}

export function getSquadPlayerById(id) {
  if (!id) {
    return null;
  }

  const targetId = String(id).trim();
  return getAllSquadPlayers().find((player) => player.id === targetId) ?? null;
}

export function getSquadPlayerContext(id) {
  if (!id) {
    return null;
  }

  const targetId = String(id).trim();
  const groups = [
    { groupKey: "Team", groupLabel: "Team", players: SQUAD_DATA.roster.byTier.Team },
    { groupKey: "Under19", groupLabel: "Under19", players: SQUAD_DATA.roster.byTier.Under19 },
    { groupKey: "Under16", groupLabel: "Under16", players: SQUAD_DATA.roster.byTier.Under16 },
    { groupKey: "showcase", groupLabel: "Featured Showcase", players: SQUAD_DATA.showcase.players },
  ];

  for (const entry of groups) {
    const index = entry.players.findIndex((player) => player.id === targetId);
    if (index >= 0) {
      const player = entry.players[index];
      const count = entry.players.length;
      const prevPlayer = count > 1 ? entry.players[(index - 1 + count) % count] : null;
      const nextPlayer = count > 1 ? entry.players[(index + 1) % count] : null;

      return {
        player,
        prevPlayer,
        nextPlayer,
        group: entry.players,
        groupKey: entry.groupKey,
        groupLabel: entry.groupLabel,
        index,
      };
    }
  }

  return null;
}
