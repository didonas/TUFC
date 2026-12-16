export const JOIN_MEMBERSHIP_DATA = {
  id: "membership",
  eyebrow: "JOIN THE CLUB • PROVISIONAL DRAFT POLICY",
  title: "Four Provisional Tiers. Built for Supporter Governance.",
  subtitle:
    "Flagged clearly as the club's provisional draft policy — awaiting final legal entity and FC Technologies platform adoption. Select a tier to preview rights and register interest; real payment charging remains switched off until club entity and payment gateway onboarding are complete.",
  dependencyNotice: {
    label: "DEFERRED PAYMENT DEPENDENCY",
    text: "The club is setting up its registered legal entity, bank account, hosting, and merchant payment gateway directly. No real charges are taken online yet — choosing a tier logs your sign-up intent without a half-built checkout.",
  },
  plans: [
    {
      level: "fan",
      name: "Fan",
      shortName: "Fan",
      tierLabel: "Tier 01 • Entry",
      badge: "Free",
      priceDisplay: "Free",
      cycleNumeric: 0,
      annualNumeric: 0,
      cyclePeriod: "forever • public polls only",
      annualPeriod: "forever • public polls only",
      cycleBillingNote: "No payment required • No private ballot vote",
      annualBillingNote: "No payment required • Open entry forever",
      intervalDisplay: "forever • public polls only",
      rightsSummary: "No vote",
      summary:
        "Open entry tier for anyone following United Thamizhagam FC — stay informed and take part in public community suggestions.",
      billingNote: "No payment required • No private ballot vote",
      ctaLabel: "Register",
      featuresList: [
        "Public Community Routine Polls (Crest / Name / Kit Ideas)",
        "Club Updates, Match Logs & Open Trial Alerts",
        "Zero online fees or advance deposit",
      ],
    },
    {
      level: "super-fan",
      name: "Super Fan",
      shortName: "Super Fan",
      tierLabel: "Tier 02 • Voting Supporter",
      badge: "Votes",
      popular: true,
      priceDisplay: "₹300",
      cycleNumeric: 300,
      annualNumeric: 300,
      cyclePeriod: "/ year",
      annualPeriod: "/ year",
      cycleBillingNote: "₹300 billed annually • Provisional draft tier",
      annualBillingNote: "₹300 annual total • Verified governance vote",
      intervalDisplay: "/ year",
      rightsSummary: "Votes",
      summary:
        "Entry voting tier giving everyday supporters a verified ballot in club governance votes and supporter decisions.",
      billingNote: "₹300 billed annually • Provisional draft tier",
      ctaLabel: "Register",
      featuresList: [
        "Public Community Routine Polls (Crest / Name / Kit Ideas)",
        "Club Updates, Match Logs & Open Trial Alerts",
        "Private Governance Ballot Voting Rights",
      ],
    },
    {
      level: "member",
      name: "Member",
      shortName: "Member",
      tierLabel: "Tier 03 • Bi-Annual Voting Member",
      badge: "Repeat Cycle for Election",
      priceDisplay: "₹15,000 × 2",
      cycleNumeric: 15000,
      annualNumeric: 30000,
      cyclePeriod: "/ half-year (× 2)",
      annualPeriod: "/ year total (2 cycles)",
      cycleBillingNote: "₹15,000 per cycle (2 payments) • Election on repeat cycle",
      annualBillingNote: "₹30,000 annual total • Election on repeat cycle",
      intervalDisplay: "/ year (two payments)",
      rightsSummary: "Votes; election after repeat cycle",
      summary:
        "Full governance voting plus eligibility to stand for club election only after completing a repeat payment in a later cycle.",
      billingNote: "₹15,000 twice per year • Election on repeat cycle",
      ctaLabel: "Register",
      featuresList: [
        "Public Community Routine Polls (Crest / Name / Kit Ideas)",
        "Club Updates, Match Logs & Open Trial Alerts",
        "Private Governance Ballot Voting Rights",
        "Eligible to Stand for Club Election After Repeat Cycle",
      ],
    },
    {
      level: "super-member",
      name: "Super Member",
      shortName: "Super Member",
      tierLabel: "Tier 04 • Immediate Standing",
      badge: "Immediate Election Eligibility",
      priceDisplay: "₹50,000",
      cycleNumeric: 50000,
      annualNumeric: 50000,
      cyclePeriod: "/ year",
      annualPeriod: "/ year",
      cycleBillingNote: "₹50,000 billed annually • Immediate election standing",
      annualBillingNote: "₹50,000 annual total • Immediate election standing",
      intervalDisplay: "/ year",
      rightsSummary: "Votes; immediate election right",
      summary:
        "Top governance tier granting immediate eligibility to stand for club elections alongside full secret-ballot voting rights.",
      billingNote: "₹50,000 billed annually • Immediate election standing",
      ctaLabel: "Register",
      featuresList: [
        "Public Community Routine Polls (Crest / Name / Kit Ideas)",
        "Club Updates, Match Logs & Open Trial Alerts",
        "Private Governance Ballot Voting Rights",
        "Eligible to Stand for Club Election After Repeat Cycle",
        "Eligible to Stand for Club Election Immediately",
      ],
    },
  ],
  features: [
    {
      name: "Public Community Routine Polls (Crest / Name / Kit Ideas)",
      includedIn: ["fan", "super-fan", "member", "super-member"],
    },
    {
      name: "Club Updates, Match Logs & Open Trial Alerts",
      includedIn: ["fan", "super-fan", "member", "super-member"],
    },
    {
      name: "Private Governance Ballot Voting Rights",
      includedIn: ["super-fan", "member", "super-member"],
    },
    {
      name: "Eligible to Stand for Club Election After Repeat Cycle Payment",
      includedIn: ["member", "super-member"],
    },
    {
      name: "Eligible to Stand for Club Election Immediately",
      includedIn: ["super-member"],
    },
  ],
  onboardingSteps: [
    {
      number: "01",
      title: "Select Provisional Tier",
      phase: "Open Preview",
      description:
        "Compare Fan (Free), Super Fan (₹300/yr), Member (₹15,000 × 2/yr), and Super Member (₹50,000/yr) in the provisional rights matrix to see how public polls, secret ballots, and election rules differ.",
      note: "Provisional draft policy • Terms remain open ahead of FC Technologies systems finalization.",
    },
    {
      number: "02",
      title: "Log Supporter Intent",
      phase: "Zero Charge",
      description:
        "Click Register on your chosen tier to pre-fill the Membership track below and record your name, email, and tier preference directly with our front-office desk.",
      note: "No card numbers, UPI mandates, or pre-launch deposits collected.",
    },
    {
      number: "03",
      title: "Entity & Gateway Activation",
      phase: "In Progress",
      description:
        "United Thamizhagam FC is completing registered legal entity setup, club banking, hosting, and verified merchant payment gateway onboarding before any online billing turns on.",
      note: "Logged supporters receive priority notice once live checkout opens.",
    },
    {
      number: "04",
      title: "Verify Ballot Credentials",
      phase: "Governance Live",
      description:
        "Once gateway onboarding is active and your chosen paid tier is confirmed, your verified secret-ballot access activates cleanly alongside public community voting.",
      note: "Election eligibility follows each tier's cycle rules automatically.",
    },
  ],
  faqs: [
    {
      id: "free-fan-access",
      number: "01",
      topic: "Free Fan Access",
      question: "What does the free Fan tier include, and is there any hidden fee?",
      answer:
        "Fan is free forever with zero payment required. You receive club updates, match logs, and open trial alerts, and you can participate in all public community routine polls covering crest, name, and kit ideas. Fan access does not include private governance ballot voting or eligibility to stand for club elections.",
    },
    {
      id: "super-fan-ballot-rights",
      number: "02",
      topic: "₹300 Ballot Rights",
      question: "What governance rights come with the ₹300/year Super Fan tier?",
      answer:
        "Under the provisional draft policy, Super Fan (₹300 billed annually) is the accessible entry tier for verified supporter governance. Once live membership activation begins, Super Fans hold private secret-ballot voting rights on club decisions alongside full public poll access, while standing for club elections begins at Member levels.",
    },
    {
      id: "member-repeat-cycle-rules",
      number: "03",
      topic: "Election Rules",
      question: "How do Member repeat-cycle election rules compare with Super Member?",
      answer:
        "Member (₹15,000 × 2 per year, paid across two installments) unlocks private governance ballot voting right away, but eligibility to stand for club elections activates only after completing a repeat payment in a later cycle. Supporters who want immediate eligibility to stand for club elections upon activation can select Super Member (₹50,000/year).",
    },
    {
      id: "zero-pre-gateway-charging",
      number: "04",
      topic: "Zero Pre-Gateway Charging",
      question: "Why is no online payment collected during pre-launch registration?",
      answer:
        "Real online charging depends on registered legal entity completion, club bank onboarding, and verified merchant payment gateway setup handled directly by the club. Rather than running a half-built checkout, online billing stays off until infrastructure goes live — and remember this tier structure is a provisional draft policy pending final adoption alongside FC Technologies.",
    },
  ],
};
