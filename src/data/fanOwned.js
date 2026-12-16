import { ROUTES } from "@/constants";

export const FAN_OWNED_DATA = {
  hero: {
    word: "fan-owned",
    description:
      "Owned by supporters. Governed by equal ballots. Open books from Year 01.",
    bullets: [
      "100% supporter-owned charter",
      "1 member = 1 equal secret ballot",
      "Open Year 01 accounts from day one",
    ],
  },
  heroMetrics: [
    {
      value: "100%",
      label: "Fan-Owned",
      note: "Never sold or relocated",
      tone: "maroon",
    },
    {
      value: "1 = 1",
      label: "Equal Ballot",
      note: "One vote per voting member",
      tone: "emerald",
    },
    {
      value: "0%",
      label: "Private Profit",
      note: "Surplus stays in football",
      tone: "amber",
    },
    {
      value: "₹0 / ₹300+",
      label: "Open Access",
      note: "Free polls or voting tier",
      tone: "slate",
    },
  ],
  corePillars: [
    {
      number: "01",
      tag: "Ownership",
      title: "Never Sold or Moved",
      summary:
        "No private owner can rename, sell, or move the club away from Chennai.",
    },
    {
      number: "02",
      tag: "Voting",
      title: "Equal Secret Ballots",
      summary:
        "Higher membership tiers never buy extra votes — every member has one equal vote.",
    },
    {
      number: "03",
      tag: "Finances",
      title: "Every Rupee in Football",
      summary:
        "Zero dividends paid out. Club funds pay for pitches, kits, refs, and open merit trials.",
    },
    {
      number: "04",
      tag: "Tiers",
      title: "Start Free Anytime",
      summary:
        "Follow free in open polls on /community, or join formal voting tiers from ₹300/year.",
    },
  ],
  explainer: {
    id: "plain-guide",
    eyebrow: "01 / PLAIN-LANGUAGE GUIDE",
    title: "What Does 100% Fan-Owned Actually Mean?",
    subtitle:
      "If you have never heard the phrase 'fan-owned club' before, think of it simply: instead of one wealthy owner calling every shot behind closed doors, the supporters who care about the badge guide the club together.",
    summaryCard: {
      label: "THE CORE PROMISE",
      title: "Owned by the Community. Never Up for Private Sale.",
      detail:
        "Follow free as a Fan in open community polls, or step into verified private governance ballots from ₹300 a year once entity banking and payment onboarding go live.",
    },
    points: [
      {
        number: "01",
        tag: "SOVEREIGNTY",
        title: "Nobody Can Buy Out or Relocate the Club",
        detail:
          "At most football teams, a single private owner can sell the club, rename it, or change everything overnight. Here, the club is protected by its supporter structure so its home, crest, and Tamil roots stay permanently with the community.",
        practice: "Crest, club name, and Chennai grassroots identity cannot be sold unilaterally.",
      },
      {
        number: "02",
        tag: "BALLOT POWER",
        title: "Supporters Hold Real Votes — Not Just Likes",
        detail:
          "Voting members don't just cheer from the touchline or react in social comments. Paid voting tiers take part in private secret ballots for major club decisions and leadership elections, while open public polls let everyone weigh in on creative suggestions.",
        practice: "Public polls run open on /community; binding votes use verified secret ballots.",
      },
      {
        number: "03",
        tag: "TREASURY",
        title: "Every Rupee Supports Football on the Pitch",
        detail:
          "Because there are no private shareholders extracting dividends or buyout payouts, club income stays inside the game — funding ground rentals, match balls, kits, licensed referees, open trials, and safe matchday operations.",
        practice: "Net annual surplus stays in club reserves for Year 02 and beyond.",
      },
      {
        number: "04",
        tag: "ACCESS",
        title: "Start Free or Step Into Governance",
        detail:
          "You never have to pay to follow the team or share open suggestions (Fan tier is Free). Whenever you want a formal vote or want to stand for club elections, provisional voting tiers start at ₹300 a year.",
        practice: "Fan (Free) • Super Fan (₹300/yr) • Member (₹15k×2/yr) • Super Member (₹50k/yr).",
      },
      {
        number: "05",
        tag: "SPORTING MERIT",
        title: "Supporters Guide Direction — Merit Picks the XI",
        detail:
          "Fan ownership governs long-term club direction, budgets, and leadership — it never auctions squad places or matchday lineups. Playing selection stays strictly earned through open trials, training discipline, and match readiness.",
        practice: "Inaugural 150/150 trial intake evaluated purely on performance and attitude.",
      },
      {
        number: "06",
        tag: "OPEN LEDGER",
        title: "Open Books From Day Zero — Not Just Good Years",
        detail:
          "Many organisations promise transparency only after signing commercial deals. We publish the full Year 01 accounting structure publicly while it is still empty, so supporters can trace real inflows and matchday costs from rupee one.",
        practice: "Year 01 stub remains live at #transparency-report ahead of gateway launch.",
      },
    ],
  },
  safeguards: {
    id: "safeguards",
    eyebrow: "02 / STRUCTURAL SAFEGUARDS",
    title: "Four Rules Protecting Supporter Control.",
    subtitle:
      "Good intentions alone cannot protect a football club when money or outside pressure arrives. These four institutional safeguards lock supporter control into how United Thamizhagam FC operates.",
    charterNote: {
      label: "ENTITY & CHARTER READINESS",
      text: "Written to anchor the club's registered legal entity alongside FC Technologies-backed operational transparency as club banking and gateway onboarding finalize.",
    },
    rules: [
      {
        code: "RULE 01",
        category: "IDENTITY LOCK",
        title: "Asset & Crest Lock",
        detail:
          "The United Thamizhagam FC crest, legal name, colours, Tamil cultural mandate, and any acquired training or matchday assets are held strictly for the football mission. No individual officer or sponsor can sell, pledge, rebrand, or relocate the club without a supermajority supporter referendum.",
        threshold: "Supermajority Lock",
        enforcement: "Zero unilateral sale, crest transfer, or city relocation permitted.",
      },
      {
        code: "RULE 02",
        category: "SURPLUS RETENTION",
        title: "Zero Private Dividends",
        detail:
          "Neither founding seats nor paying tiers hold private equity shares or profit-withdrawal rights. Every rupee remaining after ground fees, equipment, officiating, coaching, and player welfare rolls directly back into club reserves and grassroots growth.",
        threshold: "100% Reinvested",
        enforcement: "No private dividend payouts or commercial equity exits at any tier.",
      },
      {
        code: "RULE 03",
        category: "BALLOT EQUALITY",
        title: "One-Member-One-Ballot Quorum",
        detail:
          "Higher provisional tiers unlock earlier election-standing eligibility, never extra vote multipliers. In private governance ballots, a ₹300/yr Super Fan casts one equal secret ballot alongside a ₹50,000/yr Super Member — subject to minimum member quorum participation.",
        threshold: "1 Member = 1 Vote",
        enforcement: "Equal secret-ballot weight across all verified voting tiers.",
      },
      {
        code: "RULE 04",
        category: "EXTERNAL REVIEW",
        title: "Independent Annual Audit",
        detail:
          "Financial cycles cannot be closed by internal staff sign-off alone. At the end of each operating year, an independent auditor reviews bank statements, matchday vouchers, and closing reserves before the Year-End Transparency Report publishes openly.",
        threshold: "External Sign-Off",
        enforcement: "Independent verification required ahead of annual ledger closure.",
      },
    ],
  },
  governanceCycle: {
    id: "governance-cycle",
    eyebrow: "03 / ANNUAL GOVERNANCE CADENCE",
    title: "Four Checkpoints Across Every Club Year.",
    subtitle:
      "Supporter ownership only works when members know when decisions happen and where records land. This four-stage rhythm turns governance into a predictable annual routine.",
    cadenceNote: {
      label: "ROLLOUT SCHEDULE",
      text: "Open community polls already run live on /community. Formal quarterly filings, secret-ballot assemblies, and audited annual accounts activate as registered-entity payments switch on.",
    },
    stages: [
      {
        step: "01",
        cadence: "QUARTERLY • Q1–Q4",
        title: "Quarterly Financial Briefings",
        detail:
          "Every three months, the club publishes an interim breakdown of membership receipts, ground rentals, kit spending, and cash reserves so supporters never wait twelve months to see how funds are moving.",
        access: "All Supporters & Members",
        deliverable: "Interim Cashflow Brief",
      },
      {
        step: "02",
        cadence: "PRE-DIVUP WINDOWS",
        title: "Pre-DIVUP Matchday Polls",
        detail:
          "Ahead of each 10-match DIVUP season and key friendly fixtures, supporters vote openly on kit trim accents, matchday programme themes, and community focus areas instead of informal comment threads.",
        access: "Open Public Voting",
        deliverable: "Live Poll Outcome Logged",
      },
      {
        step: "03",
        cadence: "ONCE ANNUALLY",
        title: "Annual Member Assembly",
        detail:
          "Verified voting members review the club's sporting progress and governance charter together, vote via private secret ballot on key resolutions, and fill open seats across elected club roles.",
        access: "Paid Voting Tiers (₹300+)",
        deliverable: "Quorum & Election Record",
      },
      {
        step: "04",
        cadence: "YEAR-END CLOSE",
        title: "End-of-Year Transparency Report",
        detail:
          "Once Year 01 fixtures and accounts complete independent audit sign-off, every line in the Annual Transparency Report updates with verified totals and carries closing reserves cleanly into the next season.",
        access: "Public Open Ledger",
        deliverable: "Audited Year-End Accounts",
      },
    ],
  },
  transparencyReport: {
    id: "transparency-report",
    eyebrow: "04 / ANNUAL TRANSPARENCY REPORT",
    title: "Open Club Accounts. Year 01 Stub.",
    statusNote:
      "This financial report is genuinely empty right now because United Thamizhagam FC is in its inaugural Year 01 pre-revenue cycle (zero membership fees collected until entity banking and payment gateway go live). The reporting structure lives here from day one so Year 01's real figures publish directly without rebuilding.",
    statusPanel: {
      period: "Year 01 (Inaugural Cycle)",
      status: "Cycle Not Yet Completed — Empty",
      basis: "INR (₹) • Verified Bank & Voucher Ledger",
      auditState: "Pending Post-Cycle Independent Review",
      explanation:
        "All financial figures remain blank (—) until registered-entity banking, payment gateway onboarding, and opening DIVUP5 matchday operations begin recording real inflows and expenses.",
    },
    periods: [{ year: "Year 01 (Inaugural Cycle)", status: "Cycle Not Yet Completed — Empty" }],
    ledgerRows: [
      {
        code: "ACC-01",
        category: "PERIOD",
        label: "Reporting Cycle",
        value: "Year 01",
        note: "Inaugural club operating period (pre-revenue & pre-matchday state)",
      },
      {
        code: "ACC-02",
        category: "INFLOW",
        label: "Membership Inflows",
        value: "—",
        note: "Opens once club entity, banking & payment gateway launch",
      },
      {
        code: "ACC-03",
        category: "INFLOW",
        label: "Sponsorship & Grants",
        value: "—",
        note: "Commercial backing & partner contributions logged with zero hidden terms",
      },
      {
        code: "ACC-04",
        category: "SPORTING",
        label: "Matchday & Ground Ops",
        value: "—",
        note: "11-a-side pitch hire, DIVUP5 hosting, match balls, officiating & logistics",
      },
      {
        code: "ACC-05",
        category: "SPORTING",
        label: "Trials & Player Welfare",
        value: "—",
        note: "Open trial operations (150/150 intake), squad kits & medical cover",
      },
      {
        code: "ACC-06",
        category: "GOVERNANCE",
        label: "Entity & Audit Compliance",
        value: "—",
        note: "Registered-entity filings, independent audit fees & banking charges",
      },
      {
        code: "ACC-07",
        category: "RESERVE",
        label: "Closing Reserve Balance",
        value: "—",
        note: "100% retained club surplus carried forward directly into Year 02",
      },
      {
        code: "ACC-08",
        category: "VERIFICATION",
        label: "Audit Sign-Off",
        value: "Pending",
        note: "Published openly after independent Year 01 review completes",
      },
    ],
    methodology: {
      eyebrow: "EXPLANATORY LEDGER NOTES",
      title: "How to Read This Year 01 Ledger",
      items: [
        {
          title: "Zero Forecast Filler",
          detail:
            "Empty dashes (—) indicate no bank inflows or expenses have closed yet. We never publish projected estimates disguised as realized accounts.",
        },
        {
          title: "Sporting vs Admin Split",
          detail:
            "Pitch hire, officiating, and player welfare sit separate from entity compliance so members can verify how directly rupees reach football.",
        },
        {
          title: "Direct Live Activation",
          detail:
            "Once entity banking, gateway activation, and DIVUP5 matchdays begin, quarterly updates and audited closing totals populate this exact structure.",
        },
      ],
    },
    ctas: {
      primary: { label: "Join Membership", href: ROUTES.JOIN },
      secondary: { label: "Open Community Polls", href: ROUTES.COMMUNITY },
    },
  },
};
