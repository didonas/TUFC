import { ROUTES } from "@/constants";

export const mainNavigation = [
  {
    label: "Story & Journey",
    href: ROUTES.STORY,
    description: "The founding reaction, Day-count log, and milestones of United Thamizhagam FC",
  },
  {
    label: "Founding Team",
    href: ROUTES.FOUNDING_TEAM,
    description: "The seven founding seats behind United Thamizhagam FC",
  },
  {
    label: "Squad",
    href: ROUTES.SQUAD,
    description: "United Thamizhagam FC squad overview",
  },
  {
    label: "Matches",
    href: ROUTES.MATCHES,
    description: "United Thamizhagam FC matchday stats, past game, and next game display",
  },
  {
    label: "DIVUP",
    href: ROUTES.DIVUP,
    description: "Provisional DIVUP competition ladder and 10-match season framework",
  },
  {
    label: "Fan-Owned",
    href: ROUTES.FAN_OWNED,
    description: "How 100% supporter ownership works and annual transparency report",
  },
  {
    label: "Community",
    href: ROUTES.COMMUNITY,
    description: "Public supporter polls and private member ballot governance",
  },
  {
    label: "Join",
    href: ROUTES.JOIN,
    description: "Provisional membership tiers and supporter registration",
  },
  {
    label: "News",
    href: ROUTES.NEWS,
    description: "Official United Thamizhagam FC dispatches, trial updates, and club notes",
  },
  {
    label: "Contact",
    href: ROUTES.CONTACT,
    description: "Role-based club desks for Sponsorship, Membership, Players, and Volunteers",
  },
];

export const footerColumns = [
  {
    heading: "Club",
    links: [
      { label: "Home", href: ROUTES.HOME },
      { label: "Story & Journey", href: ROUTES.STORY },
      { label: "Founding Team", href: ROUTES.FOUNDING_TEAM },
      { label: "Squad", href: ROUTES.SQUAD },
    ],
  },
  {
    heading: "Football & Structure",
    links: [
      { label: "DIVUP Explainer", href: ROUTES.DIVUP },
      { label: "Match Stats", href: ROUTES.MATCHES },
      { label: "Past & Next Game", href: ROUTES.MATCHES },
      { label: "DIVUP Season Log", href: `${ROUTES.DIVUP}#records` },
    ],
  },
  {
    heading: "Governance",
    links: [
      { label: "100% Fan-Owned", href: ROUTES.FAN_OWNED },
      { label: "Transparency Report", href: `${ROUTES.FAN_OWNED}#transparency-report` },
      { label: "Community Voting", href: ROUTES.COMMUNITY },
      { label: "Join the Club", href: ROUTES.JOIN },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Contact Us", href: ROUTES.CONTACT },
      { label: "Volunteers", href: `${ROUTES.CONTACT}#volunteers` },
      { label: "News", href: ROUTES.NEWS },
    ],
  },
];
