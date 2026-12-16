import { ROUTES } from "@/constants";

export const FOUNDING_TEAM_DATA = {
  hero: {
    word: "founders",
    eyebrow: "PROJECT 2047 • SEVEN FOUNDING SEATS",
    title: "SEVEN FOUNDERS. BUILT IN THE OPEN.",
    description:
      "Seven founding seats supporting a transparent partial rollout — four confirmed leaders live and three marked To Be Announced.",
    subtitle:
      "Supporting a clean partial rollout — four founding seats confirmed (anchored operationally with ENOMOTIA) and three seats marked To Be Announced.",
    bullets: [
      "04 confirmed seats including CEO of ENOMOTIA",
      "03 seats clearly queued To Be Announced",
      "100% fan-owned governance standards",
    ],
  },
  thesis: {
    eyebrow: "01 / THE FOUNDING CHARTER",
    title: "Seven Founding Seats. Partial Rollout Live.",
    description:
      "Rather than waiting behind closed doors until every seat is finalized, United Thamizhagam FC publishes its seven-seat founding architecture now — showcasing four confirmed leaders anchored with ENOMOTIA alongside three upcoming seats clearly marked To Be Announced.",
    anchorNote: {
      label: "STRATEGIC BACKING",
      text: "Anchored operationally with the CEO of ENOMOTIA — embedding transparent governance, shared match telemetry, and long-term club discipline from day one.",
      highlights: [
        "Unified Matches & DIVUP5 telemetry schema live from day one",
        "Provisional membership tiers remain club-owned, never pre-signed by ENOMOTIA",
        "Structured for deferred legal entity, banking, and gateway onboarding",
      ],
    },
    ctaLabel: "Seats",
    metrics: [
      {
        value: "07",
        label: "Total Founding Seats",
        detail: "Fixed seven-seat charter across Governance, Ops, Media & Treasury",
      },
      {
        value: "04",
        label: "Confirmed Founders Live",
        detail: "Governance and Football Ops operating post-150/150 trial completion",
      },
      {
        value: "03",
        label: "Seats To Be Announced",
        detail: "Culture, Community & Finance reserved for Phase 03 public naming",
      },
      {
        value: "2047",
        label: "Long-Horizon Club Roadmap",
        detail: "21-year Project 2047 institutional continuity and league runway",
      },
    ],
  },
  leaders: {
    eyebrow: "02 / THE SEVEN FOUNDERS",
    title: "Four Confirmed. Three To Be Announced.",
    subtitle:
      "Select any seat to inspect confirmed operational mandates, deliverables, or upcoming founding roles queued for public announcement.",
    categories: ["ALL", "CONFIRMED", "TO BE ANNOUNCED"],
    members: [
      {
        index: "01",
        name: "Raghavan Murugesan",
        role: "Co-Founder & CEO of ENOMOTIA",
        category: "CONFIRMED",
        wing: "GOVERNANCE",
        badge: "CEO of ENOMOTIA",
        status: "Active Seat",
        tenure: "Phase 01",
        desk: "Institutional Systems & Data",
        isTba: false,
        focus: "Institutional Backing & Shared Architecture",
        bio: "Leads ENOMOTIA while anchoring United Thamizhagam FC's technical backbone, shared Matches-DIVUP5 schema, and Project 2047 continuity.",
        mandates: [
          "ENOMOTIA systems alignment & shared Matches-DIVUP5 schema",
          "Pre-gateway entity and hosting readiness tracking",
          "Zero-placeholder public scorecard and ledger integrity",
        ],
      },
      {
        index: "02",
        name: "Aravindhan Selvam",
        role: "Co-Founder & Club President",
        category: "CONFIRMED",
        wing: "GOVERNANCE",
        badge: "Confirmed",
        status: "Active Seat",
        tenure: "Phase 01",
        desk: "Charter, Ownership & CFA Path",
        isTba: false,
        focus: "100% Fan-Owned Charter & League Roadmap",
        bio: "Steers the Day 01 club mission — overseeing legal entity setup, provisional membership policy review, and alignment toward CFA Fourth Division.",
        mandates: [
          "100% fan-owned charter protecting crest and member control",
          "Provisional governance across Fan, Super Fan & Member tiers",
          "Legal entity formation, club banking & CFA pathway liaison",
        ],
      },
      {
        index: "03",
        name: "Karthik Subramanian",
        role: "Co-Founder & Head of Football Operations",
        category: "CONFIRMED",
        wing: "FOOTBALL OPS",
        badge: "Confirmed",
        status: "Active Seat",
        tenure: "Phase 01",
        desk: "Fixtures, Venues & Standards",
        isTba: false,
        focus: "DIVUP5 Match Logistics & Officiating",
        bio: "Runs 11-a-side DIVUP5 matchday operations — vetting independent Chennai opponents, enforcing officiating panels, and logging verified scorecards.",
        mandates: [
          "10-match DIVUP5 scheduling on a 2–3 week friendly cadence",
          "Pre-kickoff qualifying designation & referee compliance",
          "Verified matchday scorer and discipline log updates",
        ],
      },
      {
        index: "04",
        name: "Pranav Narayanan",
        role: "Co-Founder & Sporting Director",
        category: "CONFIRMED",
        wing: "FOOTBALL OPS",
        badge: "Confirmed",
        status: "Active Seat",
        tenure: "Phase 01",
        desk: "Trials, Scouting & Squads",
        isTba: false,
        focus: "Merit Trials & Senior / U19 / U16 Pathways",
        bio: "Leads scouting and post-150/150 trial squad selection strictly on merit across Senior, U19, and U16 units without outside influence.",
        mandates: [
          "Merit-only squad grading and tactical session standards",
          "Coordinated progression across U16, U19, and Senior teams",
          "Upcoming open trial windows via the Players desk",
        ],
      },
      {
        index: "05",
        name: "To Be Announced",
        role: "Founding Member • Seat 05",
        category: "TO BE ANNOUNCED",
        wing: "CULTURE & MEDIA",
        badge: "To Be Announced",
        status: "Queued",
        tenure: "Phase 03",
        desk: "Brand, Film & Club News",
        isTba: true,
        focus: "Visual Direction & Matchday Dispatches",
        bio: "Reserved seat in the seven-founder structure directing crest storytelling, matchday reels, and verified News dispatches upon Phase 03 naming.",
        mandates: [
          "Crest heritage, kit storytelling, and visual stewardship",
          "Matchday documentary reels and touchline photography",
          "Official News dispatches synced with Football Ops",
        ],
      },
      {
        index: "06",
        name: "To Be Announced",
        role: "Founding Member • Seat 06",
        category: "TO BE ANNOUNCED",
        wing: "COMMUNITY & VOLUNTEERS",
        badge: "To Be Announced",
        status: "Queued",
        tenure: "Phase 03",
        desk: "Polls & Volunteer Crew",
        isTba: true,
        focus: "Supporter Polls & Matchday Crew",
        bio: "Reserved seat directing the four matchday volunteer crews, public suggestion polls, and supporter secret-ballot routines once paid tiers open.",
        mandates: [
          "Four-track volunteer crew onboarding and matchday rosters",
          "Public Community Routine polls and quorum administration",
          "Supporter ballot coordination as live tiers activate",
        ],
      },
      {
        index: "07",
        name: "To Be Announced",
        role: "Founding Member • Seat 07",
        category: "TO BE ANNOUNCED",
        wing: "FINANCE & TRANSPARENCY",
        badge: "To Be Announced",
        status: "Queued",
        tenure: "Phase 03",
        desk: "Treasury & Annual Audit",
        isTba: true,
        focus: "Club Treasury & Year 01 Transparency Report",
        bio: "Reserved seat overseeing entity banking controls, gateway reconciliation, and independent audit publication for the Year 01 Transparency Report.",
        mandates: [
          "Registered-entity banking controls and dual-signoff ledger",
          "Merchant gateway reconciliation once paid tiers open",
          "Annual Transparency Report audit publication",
        ],
      },
    ],
  },
  pillars: {
    eyebrow: "03 / FRONT-OFFICE ARCHITECTURE",
    title: "Seven Seats. Partial Rollout Support.",
    subtitle:
      "The club ships transparency before perfection — four confirmed seats operate today across Governance and Football Ops while three announced seats plug cleanly into Wing 03 once named.",
    items: [
      {
        code: "WING 01",
        status: "Active • Phase 01",
        title: "Governance & Institutional Backing",
        seats: "Seats 01 & 02 • Incl. CEO of ENOMOTIA",
        summary:
          "Constitutional structure, ENOMOTIA technical stewardship, legal entity onboarding, and long-horizon Project 2047 planning.",
        deliverables: [
          "100% fan-owned charter & provisional tier policy framework",
          "Legal entity registration, banking & merchant gateway coordination",
          "Shared Matches & DIVUP5 ledger data architecture",
        ],
      },
      {
        code: "WING 02",
        status: "Active • Phase 01",
        title: "Football Ops & Trials Selection",
        seats: "Seats 03 & 04 • Match & Squad Ops",
        summary:
          "Post-trials squad formation, DIVUP5 10-match scheduling, independent opponent vetting, and merit-first player pathways.",
        deliverables: [
          "150/150 open trial evaluation dossiers & merit selection",
          "11-a-side friendly fixtures scheduled every 2–3 weeks",
          "Verified matchday stats, scorers & discipline logging",
        ],
      },
      {
        code: "WING 03",
        status: "Queued • Phase 03",
        title: "Community, Media & Treasury",
        seats: "Seats 05–07 • Queued (To Be Announced)",
        summary:
          "Dedicated seats reserved for supporter voting routines, documentary storytelling, volunteer crews, and annual financial transparency.",
        deliverables: [
          "Four-track volunteer crew & matchday host operations",
          "Public suggestion polls & member secret-ballot governance",
          "Cycle 01 Annual Transparency Report & treasury audit controls",
        ],
      },
    ],
  },
  principles: {
    eyebrow: "04 / NON-NEGOTIABLE STANDARDS",
    title: "Standards Inside the Crest.",
    subtitle:
      "Four binding operating guardrails governing every founding seat, open trial, fixture record, and rupee inside United Thamizhagam FC.",
    items: [
      {
        code: "STD-01",
        title: "Ship Truth, Not Placeholders",
        detail:
          "Where profiles, fixtures, or financial cycles are still in progress, the site states it honestly instead of fabricating names, match scores, or account balances.",
        enforcement: "Public TBA seat states & empty Year 01 ledger stubs until verified",
      },
      {
        code: "STD-02",
        title: "Merit Over Connections",
        detail:
          "Every seat on the pitch and inside the club remains accountable to work rate, discipline, and supporter trust rather than personal recommendations.",
        enforcement: "150/150 merit-scored trial evaluations & pre-designated DIVUP5 fixtures",
      },
      {
        code: "STD-03",
        title: "100% Fan-Owned Accountability",
        detail:
          "Private secret ballots, provisional tier disclosures, and annual financial summaries are engineered so members always see how decisions and funds move.",
        enforcement: "Secret-ballot member governance & Annual Transparency Report audit",
      },
      {
        code: "STD-04",
        title: "No Gatekeeping Allowed",
        detail:
          "Any footballer, matchday volunteer, or supporter who brings discipline and hunger has a clear, role-based door into building Tamil football culture.",
        enforcement: "Four open role-based desks (Sponsorship, Membership, Players, Volunteers)",
      },
    ],
  },
  milestones: {
    eyebrow: "05 / INSTITUTIONAL ROLLOUT",
    title: "Project 2047 Institutional Rollout Milestones.",
    subtitle:
      "A transparent four-phase roadmap tracking how the club progresses from four confirmed founding seats to registered entity onboarding, full board appointment, and annual supporter governance.",
    items: [
      {
        code: "PHASE 01",
        status: "Live",
        isActive: true,
        seats: "Seats 01–04",
        title: "Phase 01: 4 Confirmed Seats & Charter",
        summary:
          "Four confirmed founders active across Governance and Football Ops, publishing the seven-seat charter with ENOMOTIA operational backing while closing the 150/150 inaugural trial intake.",
        deliverables: [
          "7-seat charter & open TBA status published publicly",
          "150/150 open player trial slate completed in Chennai",
          "Shared Matches & DIVUP5 progression model live",
        ],
      },
      {
        code: "PHASE 02",
        status: "In Progress",
        isActive: false,
        seats: "Governance & Legal",
        title: "Phase 02: Entity & Banking Setup",
        summary:
          "Completing registered club entity incorporation, dedicated bank account setup, hosting, and verified merchant payment gateway readiness before accepting any live membership dues.",
        deliverables: [
          "Registered club legal entity & dedicated bank account",
          "Verified merchant payment gateway integration",
          "Provisional four-tier membership policy review",
        ],
      },
      {
        code: "PHASE 03",
        status: "Upcoming",
        isActive: false,
        seats: "Seats 05–07",
        title: "Phase 03: Seats 05–07 Public Appointment",
        summary:
          "Confirming and publishing named founding officers for Culture & Media, Community & Volunteers, and Finance & Transparency directly into the live founding board ledger.",
        deliverables: [
          "Seat 05 Culture & Media officer onboarded publicly",
          "Seat 06 Community & Volunteer lead appointed",
          "Seat 07 Finance & Transparency lead confirmed",
        ],
      },
      {
        code: "PHASE 04",
        status: "Target • Year 01",
        isActive: false,
        seats: "Full 7-Seat Board",
        title: "Phase 04: Inaugural Annual Assembly",
        summary:
          "Convening the first member governance cycle once paid tiers activate — opening private secret-ballot elections, auditing Year 01 accounts, and publishing the inaugural Annual Transparency Report.",
        deliverables: [
          "Private secret-ballot governance voting goes live",
          "Year 01 inflows, matchday spend & reserves audited",
          "Inaugural Annual Transparency Report published",
        ],
      },
    ],
  },
  closing: {
    eyebrow: "06 / JOIN THE MOVEMENT",
    title: "Four Founders Live. Three Seats Incoming.",
    description:
      "Explore our four provisional membership tiers, read how 100% supporter ownership works, or review open club accountability before gateway launch.",
    highlights: [
      { value: "04 / 07", label: "Active Founding Seats" },
      { value: "100%", label: "Fan-Owned Charter" },
      { value: "₹0", label: "Charged Until Gateway Live" },
    ],
    cardTitle: "Supporter Pathways",
    cardDescription:
      "Register provisional tier interest ahead of payment activation or inspect our plain-language 100% fan-owned governance guide.",
    primaryCta: { label: "Join", href: ROUTES.JOIN },
    secondaryCta: { label: "Ownership", href: ROUTES.FAN_OWNED },
  },
};
