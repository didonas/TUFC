export const COMMUNITY_VOTING_DATA = {
  hero: {
    word: "community",
    description:
      "Vote for Player of the Week, back club polls, and share ideas in the Fan Box.",
    bullets: [
      "Player of the Week & MD01 top performers",
      "Four live polls & next-match fan predictor",
      "Supporter suggestion box & member ballots",
    ],
  },
  potwSection: {
    matchLabel: "MD 01 • UTFC 2 — 1 MSC",
    title: "Player of the Week",
    subtitle: "Vote for United Thamizhagam FC's standout performer from Matchday 01.",
    nominees: [
      {
        id: "roshan-dev",
        number: "10",
        name: "Roshan Dev",
        role: "AM / Match Winner",
        statLine: "1 Goal (78') • 8.6 Rating",
        image: "/images/squad/pro/argentina-lionel-messi.png",
        votes: 142,
      },
      {
        id: "vikramaditya-s",
        number: "09",
        name: "Vikramaditya S.",
        role: "ST / Opener",
        statLine: "1 Goal (34') • 8.3 Rating",
        image: "/images/squad/pro/argentina-julian-alvarez.png",
        votes: 118,
      },
      {
        id: "yuvan-shankar",
        number: "07",
        name: "Yuvan Shankar",
        role: "RW / Playmaker",
        statLine: "1 Assist • 8.1 Rating",
        image: "/images/squad/pro/brazil-rodrygo.png",
        votes: 76,
      },
      {
        id: "kavin-arasu",
        number: "08",
        name: "Kavin Arasu",
        role: "CM / Engine",
        statLine: "1 Assist • 7.8 Rating",
        image: "/images/squad/pro/argentina-alexis-mac-allister.png",
        votes: 54,
      },
    ],
  },
  topPerformers: [
    {
      rank: 1,
      number: "10",
      name: "Roshan Dev",
      position: "AM",
      rating: "8.6",
      highlight: "78' Winner",
      image: "/images/squad/pro/argentina-lionel-messi.png",
    },
    {
      rank: 2,
      number: "09",
      name: "Vikramaditya S.",
      position: "ST",
      rating: "8.3",
      highlight: "34' Goal",
      image: "/images/squad/pro/argentina-julian-alvarez.png",
    },
    {
      rank: 3,
      number: "07",
      name: "Yuvan Shankar",
      position: "RW",
      rating: "8.1",
      highlight: "1 Assist",
      image: "/images/squad/pro/brazil-rodrygo.png",
    },
    {
      rank: 4,
      number: "08",
      name: "Kavin Arasu",
      position: "CM",
      rating: "7.8",
      highlight: "1 Assist",
      image: "/images/squad/pro/argentina-alexis-mac-allister.png",
    },
    {
      rank: 5,
      number: "04",
      name: "Mithun Chakravarthy",
      position: "CB (C)",
      rating: "7.6",
      highlight: "92% Passes",
      image: "/images/squad/pro/argentina-cristian-romero.png",
    },
  ],
  nextMatchPredictor: {
    id: "md02-predictor",
    matchLabel: "MD 02 • Dec 20 • Chennai Grassroots Complex",
    question: "UTFC vs Mylapore Rangers FC — Fan Prediction",
    options: [
      { id: "home-win", label: "UTFC Win", votes: 184 },
      { id: "draw", label: "Draw", votes: 39 },
      { id: "away-win", label: "MRF Win", votes: 21 },
    ],
  },
  suggestionBox: {
    categories: ["Matchday Experience", "Kit & Merch", "Youth & Trials", "Fan Zone"],
    starterIdeas: [
      {
        id: "idea-01",
        category: "Matchday Experience",
        author: "Karthik N. • Mylapore",
        text: "Set up a chilled water & hydration refill station near the South Gate spectator line.",
        upvotes: 34,
      },
      {
        id: "idea-02",
        category: "Fan Zone",
        author: "Priya D. • Adyar",
        text: "Print a pocket matchday squad card with player numbers so new supporters can learn names fast.",
        upvotes: 28,
      },
      {
        id: "idea-03",
        category: "Youth & Trials",
        author: "Arjun V. • Velachery",
        text: "Host a 30-minute U14 passing session right after full-time on home Sunday fixtures.",
        upvotes: 21,
      },
    ],
  },
  publicSection: {
    eyebrow: "MODE 01 / PUBLIC VOTING",
    title: "Open Community Suggestions.",
    subtitle:
      "Open to all supporters — vote on kit details, matchday traditions, programme spotlights, and grassroots clinics with live tallies instead of counting replies by hand in Instagram comments.",
    polls: [
      {
        id: "kit-accent-direction",
        topic: "KIT STYLE SUGGESTION",
        statusLabel: "CYCLE 01 • OPEN POLL",
        question: "Which trim detail should define our first supporter training top?",
        context:
          "Guides fabric trim direction for our inaugural pre-match supporter warm-up range.",
        options: [
          {
            id: "kolam-cuff",
            label: "Champagne Sand Sikku Kolam Collar & Cuff Pattern",
            votes: 48,
          },
          {
            id: "tahr-chest",
            label: "Tonal Maroon Jacquard Nilgiri Tahr Texture",
            votes: 37,
          },
          {
            id: "clean-classic",
            label: "Clean Deep Maroon with Minimal Gold Crest Embroidery",
            votes: 29,
          },
        ],
      },
      {
        id: "crest-story-spot",
        topic: "CREST & MATCHDAY IDENTITY",
        statusLabel: "CYCLE 01 • OPEN POLL",
        question: "What should lead our pre-kickoff matchday programme notes?",
        context:
          "Sets the opening editorial page distributed on touchlines before DIVUP5 home fixtures.",
        options: [
          {
            id: "tamil-roots",
            label: "Local Chennai Neighbourhood Ground & Day-Count Diary",
            votes: 62,
          },
          {
            id: "crest-elements",
            label: "Spotlight on One Crest Symbol & Player Story Each Match",
            votes: 44,
          },
          {
            id: "fan-quotes",
            label: "Featured Supporter Questions & Community Poll Summary",
            votes: 31,
          },
        ],
      },
      {
        id: "matchday-supporter-chant",
        topic: "MATCHDAY CHANT & ANTHEM",
        statusLabel: "CYCLE 01 • OPEN POLL",
        question: "Which terrace tradition should kick off every home touchline walkout?",
        context:
          "Coordinates with our volunteer Fan Zone hosts to establish a unified matchday rhythm.",
        options: [
          {
            id: "parai-rhythm",
            label: "Tamil Parai Percussion Cue & Full-Stand Clap",
            votes: 57,
          },
          {
            id: "anthem-chorus",
            label: "Bilingual Tamil–English Club Anthem Chorus Before Kickoff",
            votes: 51,
          },
          {
            id: "captain-call",
            label: "Crest Call-and-Response Led by the Fan Zone Crew",
            votes: 34,
          },
        ],
      },
      {
        id: "grassroots-open-day",
        topic: "GRASSROOTS CLINIC & OPEN DAY",
        statusLabel: "CYCLE 01 • OPEN POLL",
        question: "What format should our first Chennai supporter open-pitch day prioritize?",
        context:
          "Shapes our post-trials community gathering once friendly match logistics lock in.",
        options: [
          {
            id: "u16-clinic",
            label: "U14 & U16 Neighbourhood Conditioning & Ball-Mastery Clinic",
            votes: 64,
          },
          {
            id: "supporter-five",
            label: "Mixed Supporter 5v5 Festival Alongside First-Team Warmups",
            votes: 49,
          },
          {
            id: "tactical-qa",
            label: "Open Training Session With Coaching & Volunteer Desk Walkthrough",
            votes: 27,
          },
        ],
      },
    ],
  },
  communityRoutine: {
    id: "community-routine",
    eyebrow: "COMMUNITY ROUTINE • PROPOSAL STANDARDS",
    title: "From Open Poll to Matchday Execution.",
    subtitle:
      "Public polls replace unstructured social media comment threads with a predictable four-step routine — turning supporter input into verified club action.",
    proposalStandards: [
      {
        step: "01",
        phase: "OPEN INTAKE",
        title: "Supporter Idea Collection",
        rule: "Every supporter — including free Fan tier followers — can propose kit accents, terrace chants, programme features, and grassroots open-day ideas ahead of each cycle.",
        standard: "Open to all supporters • Zero paywall",
      },
      {
        step: "02",
        phase: "OPS CHECK",
        title: "Feasibility & Integrity Filter",
        rule: "Club operations review ground rules, production timelines, and DIVUP competition boundaries before polling so every listed option is genuinely deliverable.",
        standard: "Sporting rules stay non-negotiable",
      },
      {
        step: "03",
        phase: "LIVE TALLY",
        title: "Transparent Multi-Option Voting",
        rule: "Shortlisted ideas publish on this board with live percentages and vote counts — replacing manual tallies across scattered social posts.",
        standard: "One saved choice per browser • Live count",
      },
      {
        step: "04",
        phase: "EXECUTION",
        title: "Scheduled Delivery & Dispatch",
        rule: "Winning community directions move into the next matchday or club production block, with outcomes logged openly in Club News dispatches.",
        standard: "Tracked openly from poll to pitch",
      },
    ],
    seasonalSchedule: {
      eyebrow: "SEASONAL VOTING CADENCE",
      title: "Recurring Community Voting Windows.",
      note: "Creative and supporter-experience polls follow our 10-match DIVUP season rhythm (~1 friendly every 2–3 weeks), while binding governance ballots await payment gateway activation.",
      windows: [
        {
          code: "WINDOW 01",
          cadence: "PRE-SEASON",
          title: "Kit Trims & Identity",
          detail:
            "Supporter training-top details, programme themes, and terrace visual identity locked prior to Matchday 01.",
        },
        {
          code: "WINDOW 02",
          cadence: "EVERY 2–3 WEEKS",
          title: "Matchday & Optional Opponents",
          detail:
            "Walkout chants, matchday spotlights, and optional fixture picks whenever multiple vetted opponents are shortlisted.",
        },
        {
          code: "WINDOW 03",
          cadence: "QUARTERLY",
          title: "Grassroots & Open Days",
          detail:
            "Chennai youth conditioning clinics, mixed supporter 5v5 festivals, and volunteer fan-zone hosting plans.",
        },
        {
          code: "WINDOW 04",
          cadence: "POST-CYCLE",
          title: "Cycle Review & Ballot Prep",
          detail:
            "Post-season feedback on public initiatives alongside secret-ballot readiness once entity banking goes live.",
        },
      ],
    },
  },
  privateSection: {
    id: "private-voting",
    eyebrow: "MODE 02 / PRIVATE VOTING",
    title: "Secret Ballot & Election Governance.",
    subtitle:
      "Restricted to verified voting members once club payment activation completes. Individual ballots stay private; only quorum outcomes publish.",
    gateStatus: {
      badge: "LOCKED • DRAFT POLICY",
      label: "Pending Membership Gateway",
      detail:
        "Activates when registered-entity payments go live. No election ballots are open yet.",
    },
    eligibilityTiers: [
      {
        tier: "Fan",
        cost: "Free",
        voteAccess: "Public polls only",
        electionAccess: "Not eligible",
        eligible: false,
      },
      {
        tier: "Super Fan",
        cost: "₹300 / yr",
        voteAccess: "Secret ballot vote",
        electionAccess: "Voting only",
        eligible: true,
      },
      {
        tier: "Member",
        cost: "₹15,000 × 2 / yr",
        voteAccess: "Secret ballot vote",
        electionAccess: "After repeat cycle",
        eligible: true,
      },
      {
        tier: "Super Member",
        cost: "₹50,000 / yr",
        voteAccess: "Secret ballot vote",
        electionAccess: "Immediate standing",
        eligible: true,
      },
    ],
  },
};
