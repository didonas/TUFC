import { JOIN_MEMBERSHIP_DATA } from "./join";

export const CONTACT_DATA = {
  hero: {
    eyebrow: "CLUB HQ • ROLE-BASED DESKS",
    title: "FOUR CLEAR DESKS. ZERO RUNAROUND.",
    subtitle:
      "Every category below routes by functional role — Sponsorship, Membership, Players, or Volunteers — so named club officers can step into each role seamlessly without rebuilding the site.",
    word: "contact",
    description:
      "Direct club desks for Sponsorship, Membership, Players, and Volunteers.",
    bullets: [
      "Four functional desks with response SLAs",
      "Chennai Grassroots Complex & trial policy",
      "Open matchday volunteer roles",
    ],
  },
  desks: {
    eyebrow: "01 / ROLE-BASED ROUTING",
    title: "Four Desks. Clear Scope Before You Write.",
    subtitle:
      "Select any club desk below to sync the dispatch form. Every category routes directly to an operational wing with published response SLAs and handling scope.",
    items: [
      {
        code: "CAT-01",
        title: "Sponsorship",
        routeValue: "Sponsorship",
        email: "sponsorship@unitedfc.club",
        deskName: "Commercial & Partner Desk",
        sla: "24–48 hrs • Mon–Sat",
        scope: "Matchday backing, kits, grassroots pitches, gear & community events",
        routingNote: "Routed to Commercial & Partnerships Wing",
        explanation:
          "For brands, local businesses, and partners interested in backing matchday operations, kits, grassroots pitches, or community events. Share your partnership brief and our commercial desk will follow up with club-aligned opportunities.",
        meta: "Role-based routing • Commercial & Partner Desk",
      },
      {
        code: "CAT-02",
        title: "Membership",
        routeValue: "Membership",
        email: "membership@unitedfc.club",
        deskName: "Supporter & Voting Desk",
        sla: "24–48 hrs • Mon–Sat",
        scope: "Fan to Super Member tiers, ballot rights & pre-gateway registration",
        routingNote: "Routed to Supporter Governance Wing",
        explanation:
          "For supporters asking about Fan, Super Fan, Member, or Super Member tiers, voting rights, or election eligibility. While entity banking and online payments are still being finalized, this desk handles supporter registration intent.",
        meta: "Role-based routing • Supporter & Voting Desk",
      },
      {
        code: "CAT-03",
        title: "Players",
        routeValue: "Players",
        email: "players@unitedfc.club",
        deskName: "Sporting & Trials Desk",
        sla: "48 hrs • Trial Window Log",
        scope: "Upcoming trial notices, player history & visiting opposition friendlies",
        routingNote: "Routed to Technical Scouting & Trials",
        explanation:
          "For footballers looking to attend open trials or share playing history. Our inaugural 150/150 trial intake has just closed, so writing here puts you on notice for upcoming open trial windows and scouting dates.",
        meta: "Role-based routing • Sporting & Trials Desk",
      },
      {
        code: "CAT-04",
        title: "Volunteers",
        routeValue: "Volunteers",
        email: "volunteers@unitedfc.club",
        deskName: "Matchday Crew Desk",
        sla: "24 hrs • Matchday Ops",
        scope: "Touchline logistics, reels/photo crew, live stat logging & fan hosts",
        routingNote: "Routed to Ground & Matchday Coordinators",
        explanation:
          "For supporters ready to run touchline logistics, shoot reels/photography, log live match stats, or host fans on matchday. No gatekeeping — tell us what skill you want to bring and when you are available.",
        meta: "Role-based routing • Matchday Crew Desk",
      },
    ],
  },
  tracks: ["Sponsorship", "Membership", "Players", "Volunteers"],
  groundOps: {
    id: "matchday-desk-info",
    eyebrow: "02 / MATCHDAY & TRIAL DESK INFO",
    title: "Ground Protocols, Trial Windows & Desk Standards.",
    subtitle:
      "Review Chennai Grassroots Complex entry rules, open trial intake notices, volunteer matchday reporting windows, and press or partner turnaround standards before visiting or writing in.",
    venueBadge: "HOME COMPLEX • CHENNAI, TAMIL NADU",
    items: [
      {
        code: "OPS-01",
        tag: "GROUND ACCESS",
        title: "Chennai Grassroots Complex Guidelines",
        summary:
          "Supporter entry opens 45 minutes prior to kickoff. Visiting squads, accredited media, and matchday volunteers check in at the touchline gate using their desk confirmation.",
        detailLabel: "Footwear & Ground Conduct",
        detail:
          "Molded studs or turf footwear only during conditioning blocks; full-contact 11-a-side squads must meet medical readiness and uphold unconditional respect for match officials.",
        cadence: "Gates open T-45 mins",
      },
      {
        code: "OPS-02",
        tag: "TRIAL POLICY",
        title: "Open Trial Notice Policy",
        summary:
          "The inaugural 150/150 trial intake has closed. Fresh open merit-trial windows open strictly ahead of each ten-match DIVUP cycle with zero paid entry fees or roster buy-ins.",
        detailLabel: "Shortlist & U18 Clearance",
        detail:
          "Confirmed trialists receive direct ground timings via the Players desk. Applicants under 18 require verified parent or guardian emergency contact clearance before stepping onto the pitch.",
        cadence: "100% Merit • Zero Trial Fee",
      },
      {
        code: "OPS-03",
        tag: "VOLUNTEER BRIEF",
        title: "Volunteer Onboarding Expectations",
        summary:
          "New crew members step straight into active matchday stations — touchline logistics, reels, live stat logging, or fan hosting — after a concise 20-minute pre-match briefing.",
        detailLabel: "Matchday Reporting Window",
        detail:
          "Volunteers report 60 minutes before kickoff to lock in hydration zones, camera sightlines, or live scorecard sync. Consistency and pitch discipline matter more than agency CVs.",
        cadence: "Report T-60 mins • 20m Walk-through",
      },
      {
        code: "OPS-04",
        tag: "DESK TURNAROUND",
        title: "Press & Partner Turnaround Times",
        summary:
          "Commercial partnership briefs, grassroots backing proposals, and editorial press inquiries receive an initial front-office response within 24–48 hours Monday through Saturday.",
        detailLabel: "Matchweek Escalation",
        detail:
          "Accredited matchday photography clearances and visiting team captain schedule confirmations are fast-tracked within 12 hours during active matchweeks.",
        cadence: "24–48 hrs Standard • 12 hrs Matchweek",
      },
    ],
    footerNote: {
      label: "MONSOON & TURF DRAINAGE NOTICE",
      text: "Published open trial dates and friendly kickoff times at Chennai Grassroots Complex remain subject to monsoon weather and turf drainage safety checks. Any schedule shift is sent directly to shortlisted trialists and visiting captains.",
    },
  },
  membership: JOIN_MEMBERSHIP_DATA,
  volunteers: {
    id: "volunteers",
    eyebrow: "03 / VOLUNTEERS PROGRAM",
    title: "Run the Matchday With Us.",
    subtitle:
      "Big-club atmosphere does not build itself. Our volunteer crew keeps touchlines crisp, cameras rolling, and supporters locked in — no gatekeeping, real sports-ops experience.",
    onboardingSummary:
      "Pre-match crew check-in opens 60 minutes before kickoff with a 20-minute station briefing.",
    roles: [
      {
        number: "01",
        tag: "MATCHDAY OPS",
        title: "Touchline & Match Operations",
        description:
          "Manage equipment zones, match balls, hydration benches, scoreboard updates, and referee hospitality from warm-up to full-time.",
        windowLabel: "Station Window",
        window: "T-60 mins to Full-Time",
      },
      {
        number: "02",
        tag: "VISUAL MEDIA",
        title: "Media, Photo & Reels Crew",
        description:
          "Shoot touchline clips, post-match locker reactions, and rapid vertical cuts that give grassroots players big-stadium shine.",
        windowLabel: "Station Window",
        window: "Touchline & Tunnel Access",
      },
      {
        number: "03",
        tag: "LIVE LEDGER",
        title: "Stats & Performance Logging",
        description:
          "Track goals scored, scorers, yellow/red cards, substitutions, and verified match records live from the sidelines for our shared Matches ledger.",
        windowLabel: "Station Window",
        window: "90 Mins Live Verification",
      },
      {
        number: "04",
        tag: "FAN ZONE",
        title: "Community & Fan Zone Hosts",
        description:
          "Run supporter check-ins, matchday chants, public community polls, and first-time visitor welcomes with immaculate club energy.",
        windowLabel: "Station Window",
        window: "T-45 mins Supporter Entry",
      },
    ],
  },
};
