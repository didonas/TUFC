import { ROUTES } from "@/constants";

export const NEWS_PAGE_DATA = {
  hero: {
    word: "news",
    description:
      "Official club dispatches, open trial recaps, supporter updates, and pre-season milestones from United Thamizhagam FC.",
    bullets: [
      "150/150 open trial milestones",
      "Club ownership & voting launches",
      "Volunteer crew & pre-season updates",
    ],
  },
  featured: {
    eyebrow: "CLUB DISPATCH • SEASON KICKOFF",
    date: "DEC 2026",
    readTime: "4 MIN READ",
    title: "150 / 150 Trialists Evaluated & Matchday 01 Logged for United Thamizhagam FC.",
    summary:
      "With all 150 open trial slots completed in Chennai and our opening DIVUP5 demo fixture (2–1 vs Madras Sporting Club) recorded in the shared match ledger, United Thamizhagam FC moves into Matchday 02 preparations.",
    briefingNote:
      "Sporting coordinators consolidated all 150 merit evaluations into the inaugural matchday panel, with Matchday 01 totals now synced across Matches and the DIVUP Season Log.",
    image: "/images/news-pitch.jpg",
    imageAlt: "Match ball ready on the turf pitch ahead of opening fixtures",
    ctaLabel: "View Matchday Ledger",
    ctaHref: ROUTES.MATCHES,
    metrics: [
      { label: "TRIAL SLOTS CLOSED", value: "150 / 150", note: "Merit-only open Chennai intake" },
      { label: "MATCHES PLAYED", value: "1 / 10", note: "DIVUP5 Matchday 01 (2–1 Win)" },
      { label: "CYCLE LENGTH", value: "10 MATCHES", note: "Mandatory per DIVUP season" },
      { label: "STARTING TIER", value: "DIVUP5", note: "3 / 18 pts toward promotion" },
    ],
  },
  pressDesk: {
    eyebrow: "PRESS & SUPPORTER BRIEFING",
    title: "Official Club Dispatches Without Rumour or Speculation.",
    editorialNote:
      "Every club dispatch is issued directly after sign-off across Football Operations, Governance, and Matchday Volunteering alongside ENOMOTIA systems alignment.",
    cadence: "Milestone-verified releases",
    channel: "Press & Supporter Desk • Chennai",
    ctaLabel: "Contact Press Desk",
    ctaHref: ROUTES.CONTACT,
  },
  categories: ["ALL", "TRIALS", "GOVERNANCE", "DIVUP", "VOLUNTEERS"],
  articles: [
    {
      id: "trials-closed-150",
      date: "DEC 2026",
      category: "TRIALS",
      readTime: "4 MIN READ",
      desk: "Sporting & Trials Desk",
      title: "Landmark 150/150 Open Player Trial Intake Officially Closes in Chennai.",
      excerpt:
        "Across open 11-a-side sessions built purely on merit and match fitness, United Thamizhagam FC completed its inaugural 150-player trial slate in Chennai. Every applicant stepped onto the turf on equal footing without recommendations or shortcuts.",
      details:
        "Selectors and coaching coordinators evaluated all 150 trialists across positional awareness, pressing stamina, ball retention under pressure, and dressing-room attitude. Zero spots were reserved through personal connections or paid fees, keeping the selection pipeline faithful to our Day 01 founding promise. Shortlisted players are now moving into pre-season squad integration while late applicants can register interest through the Players desk for the next recruitment window.",
      highlights: [
        "150 / 150 inaugural slots completed",
        "Merit-only 11-a-side assessment across Chennai",
        "Next trial window queued via Players desk",
      ],
      image: "/images/news-academy.jpg",
      imageAlt: "Players lacing boots beside training balls before open trial sessions",
      ctaHref: ROUTES.CONTACT,
      ctaLabel: "Contact Trials Desk",
    },
    {
      id: "youth-academy-conditioning",
      date: "DEC 2026",
      category: "TRIALS",
      readTime: "3 MIN READ",
      desk: "Youth & Conditioning Desk",
      title: "Youth & Academy Conditioning Launch Sets Weekly Tactical Rhythm.",
      excerpt:
        "United Thamizhagam FC has opened its bi-weekly conditioning and tactical development block in Chennai for emerging U-18 and U-21 prospects. Sessions focus on high-tempo pressing triggers, compact defensive spacing, and match video review.",
      details:
        "Built to bridge raw street and college talent into disciplined 11-a-side football, the conditioning block emphasizes repeated sprint recovery, half-space passing combinations, and structured set-piece roles. Training evaluations pair on-pitch metrics with tactical walkthroughs so younger players understand first-team expectations before stepping into DIVUP fixtures. Players seeking upcoming U-16, U-19, or development assessments can reach our scouting intake directly.",
      highlights: [
        "Bi-weekly U-18 & U-21 tactical sessions",
        "Pressing triggers & half-space buildup work",
        "Direct progression path toward Squad tiers",
      ],
      image: "/images/reel/action-07.jpg",
      imageAlt:
        "Players in maroon match kits driving forward with the ball during conditioning play",
      ctaHref: ROUTES.SQUAD,
      ctaLabel: "Explore Squad Tiers",
    },
    {
      id: "chennai-pitch-matchday-ops",
      date: "DEC 2026",
      category: "DIVUP",
      readTime: "4 MIN READ",
      desk: "Matchday Operations",
      title: "Chennai Grassroots Pitch & Matchday Operations Readiness Locked for Opener.",
      excerpt:
        "Ground inspections, touchline safety zones, and referee coordination protocols have been finalized ahead of United Thamizhagam FC's opening fixture block. The club's matchday checklist ensures consistent 11-a-side standards from warm-up through full-time.",
      details:
        "Every qualifying friendly requires pre-match designation, agreed substitution limits, confirmed officiating, and verified touchline stat logging before kickoff. Equipment kits, hydration stations, medical kits, and sideline photography zones are now standardized across our shortlisted Chennai grassroots grounds. By locking operational discipline before Matchday 01, every goal, caution, and point flows cleanly into the unified Matches and DIVUP ledger.",
      highlights: [
        "Pre-match DIVUP designation protocol locked",
        "Officiating & medical bench checklist ready",
        "Unified sideline stat logging before kickoff",
      ],
      image: "/images/hero-stadium.jpg",
      imageAlt: "Floodlit football pitch prepared for competitive matchday operations",
      ctaHref: ROUTES.MATCHES,
      ctaLabel: "Open Matches Ledger",
    },
    {
      id: "founding-charter-rollout",
      date: "NOV 2026",
      category: "GOVERNANCE",
      readTime: "4 MIN READ",
      desk: "Founding Charter",
      title: "Founding Charter Rollout Confirms Four Leaders & Three Open Seats.",
      excerpt:
        "United Thamizhagam FC has published its seven-seat founding leadership architecture in the open — naming four confirmed leaders anchored operationally with ENOMOTIA alongside three upcoming seats marked To Be Announced.",
      details:
        "Rather than delaying club accountability until every role is filled behind closed doors, the founding charter separates immediate operational mandates across Governance and Football Operations while keeping Seats 05 through 07 visibly reserved for Media, Community Volunteering, and Treasury Compliance. ENOMOTIA systems alignment reinforces transparent match telemetry and long-range Project 2047 runway planning from day one. Each remaining seat will publish its full profile and mandate directly on the Founding Team page once confirmed.",
      highlights: [
        "04 confirmed seats across Governance & Ops",
        "03 seats reserved for Media, Community & Finance",
        "Operational systems backed with ENOMOTIA",
      ],
      image: "/images/hero-crest-reveal.jpg",
      imageAlt: "United Thamizhagam FC official crest displayed over the stadium pitch",
      ctaHref: ROUTES.FOUNDING_TEAM,
      ctaLabel: "View Founding Seats",
    },
    {
      id: "divup-provisional-spec",
      date: "NOV 2026",
      category: "DIVUP",
      readTime: "5 MIN READ",
      desk: "Competition Framework",
      title: "DIVUP Provisional Progression Ladder Shared Ahead of First Fixture.",
      excerpt:
        "Our five-division challenge model and ten-match seasonal scorecard are now public alongside the shared Matches ledger ahead of final competition rules review. Supporters can follow every step from DIVUP5 toward the club's long-term CFA Fourth Division target.",
      details:
        "Under the provisional working model, each DIVUP season spans ten mandatory qualifying 11-a-side friendlies against independent opponents, with 3 points for a win and 1 for a draw. Early mathematical safety or promotion never shortens a cycle, ensuring all ten matches shape squad standards and verified records. Both the DIVUP Season Log and Matches page read from one shared data source so matchday updates reflect identically across the site.",
      highlights: [
        "5 internal divisions: DIVUP5 to DIVUP1",
        "10 mandatory qualifying fixtures per season",
        "18-point provisional promotion target in DIVUP5",
      ],
      image: "/images/news-chapter.jpg",
      imageAlt: "Official match football on turf ahead of club fixtures",
      ctaHref: ROUTES.DIVUP,
      ctaLabel: "View DIVUP Ladder",
    },
    {
      id: "supporters-strength",
      date: "NOV 2026",
      category: "VOLUNTEERS",
      readTime: "3 MIN READ",
      desk: "Matchday Crew & Community",
      title: "Matchday Volunteer Crew & Supporter Voting Routines Announced.",
      excerpt:
        "Supporter volunteer teams now operate across touchline logistics, matchday media capture, live stats logging, and fan-zone hosting while open community suggestion polls launch online. The club keeps participation open with zero gatekeeping.",
      details:
        "Instead of hand-counting replies across social media comments, public community polls now tally supporter input live on kit accents and matchday programme topics. On the touchline, volunteer crews gain hands-on sports operations experience — running equipment bays, shooting vertical matchday reels, and recording verified match events. Supporters looking to join the crew can apply directly under the Volunteers track on Contact.",
      highlights: [
        "4 active volunteer tracks on matchday",
        "Live public supporter suggestion polls",
        "Open sign-up with zero gatekeeping",
      ],
      image: "/images/about-team.jpg",
      imageAlt: "Squad and matchday personnel gathered on the pitch before operations",
      ctaHref: `${ROUTES.CONTACT}#volunteers`,
      ctaLabel: "Join Volunteer Crew",
    },
    {
      id: "fan-owned-transparency",
      date: "OCT 2026",
      category: "GOVERNANCE",
      readTime: "4 MIN READ",
      desk: "Ownership & Transparency",
      title: "100% Fan-Owned Governance & Annual Transparency Report Structure Live.",
      excerpt:
        "We published a plain-language guide to supporter ownership alongside our Year 01 Annual Transparency Report ledger stub and four provisional membership tiers. The structure ensures members understand their voting rights and financial oversight from day one.",
      details:
        "No private owner can relocate or sell United Thamizhagam FC, and every rupee of future club revenue stays inside pitch hire, kits, officiating, trials, and player welfare. Provisional tiers range from Free Fan access for public polls up to Super Fan, Member, and Super Member secret-ballot governance, with all online payments cleanly paused until registered entity banking and merchant gateway onboarding conclude. Year 01 ledger lines remain honestly blank until the club completes its inaugural operating cycle.",
      highlights: [
        "Plain-language 100% fan-ownership guide",
        "Year 01 transparency stub ready for audit",
        "Zero online payments until gateway launch",
      ],
      image: "/images/journey-stadium.jpg",
      imageAlt: "Packed night stadium illuminated under match floodlights",
      ctaHref: ROUTES.FAN_OWNED,
      ctaLabel: "Read Ownership Guide",
    },
  ],
};
