import { ROUTES } from "@/constants";

export const COOKIE_CONSENT_STORAGE_KEY = "unitedfc_cookie_consent";
export const COOKIE_CONSENT_EVENT = "unitedfc:open-cookie-consent";

export const COOKIE_BANNER_DATA = {
  eyebrow: "COOKIE PREFERENCES",
  title: "Control Your Matchday Telemetry.",
  description:
    "United Thamizhagam FC uses essential cookies to keep club pages reliable and optional analytics to measure match-log and fixture engagement.",
  acceptLabel: "Accept",
  rejectLabel: "Reject",
  moreLabel: "More",
  lessLabel: "Less",
  saveLabel: "Save",
  policyLabel: "Read Cookies Policy",
  categories: [
    {
      id: "essential",
      title: "Strictly Necessary",
      description: "Required for navigation stability, form validation, and storing your consent.",
      locked: true,
    },
    {
      id: "preferences",
      title: "Club Preferences",
      description: "Remembers squad unit filters, DIVUP governance tab views, and reading state.",
      locked: false,
    },
    {
      id: "analytics",
      title: "Match & Site Analytics",
      description: "Aggregated traffic telemetry helping club operations scale matchday coverage.",
      locked: false,
    },
  ],
};

export const COOKIES_PAGE_DATA = {
  lastUpdated: "DECEMBER 2026",
  metadata: {
    code: "UTFC-CK-2026",
    steward: "United Thamizhagam FC & FC Technologies",
    jurisdiction: "Chennai, Tamil Nadu",
    deskEmail: "hello@unitedfc.club",
  },
  sidebar: {
    cursiveEyebrow: "/ Cookies Charter",
    titleLines: ["Transparent", "club", "telemetry."],
    subtitle:
      "We run zero ad-network trackers. Browser storage exists strictly for navigation reliability, club filters, ballot session safety, and optional matchday analytics.",
  },
  hero: {
    word: "cookies",
    description:
      "How United Thamizhagam FC handles browser storage, session integrity, supporter voting states, and digital privacy across every club touchpoint.",
    bullets: [
      "Zero ad-network retargeting trackers",
      "Transparent essential vs optional controls",
      "Zero checkout cookies while gateway is deferred",
    ],
  },
  sections: [
    {
      number: "01",
      tag: "Governance",
      title: "WHO IS RESPONSIBLE",
      paragraphs: [
        "United Thamizhagam FC (operated operationally alongside FC Technologies at Chennai Grassroots Complex, Tamil Nadu 600001) maintains this website strictly as a supporter, competition, and club governance information platform.",
        "Unlike commercial media portals, this domain does not monetize supporter attention through behavioral ad networks or affiliate tracking cookies. Digital stewardship is routed cleanly through functional club desks rather than opaque third-party brokers.",
        "Any question regarding browser storage, local state keys, or consent logging can be directed to hello@unitedfc.club.",
      ],
    },
    {
      number: "02",
      tag: "Essential",
      title: "STRICTLY NECESSARY STORAGE",
      paragraphs: [
        "Essential browser storage runs automatically to preserve core route transitions, form validation, anti-spam safeguards, and Contact Desk routing across desktop and mobile sessions.",
        "Your explicit cookie consent choice is saved locally inside your browser under the key unitedfc_cookie_consent so the preferences notice remembers your selection without repeatedly interrupting match-log or policy reading.",
        "Disabling essential storage inside browser developer tools may prevent preference dialogs or submission state notices from functioning reliably.",
      ],
    },
    {
      number: "03",
      tag: "Preferences",
      title: "FUNCTIONAL CLUB PREFERENCES",
      paragraphs: [
        "When preference storage is permitted, the website remembers non-identifying interface choices such as positional unit filters in the First Team Directory, active DIVUP competition governance tabs, and reading state across news dispatches.",
        "Local preference entries may also recall your selected provisional membership tier when navigating from the tier comparison table into the pre-launch interest registration desk.",
        "These local entries contain zero personal names, residential addresses, or cross-site identifiers and never follow your activity outside United Thamizhagam FC pages.",
      ],
    },
    {
      number: "04",
      tag: "Telemetry",
      title: "MATCHDAY ANALYTICS TELEMETRY",
      paragraphs: [
        "If you opt in to optional analytics, aggregated operational measurements record overall page load health, viewport layout stability, match-log readership trends, and navigation flow across fixtures and club announcements.",
        "These aggregate signals help the club operations team prepare bandwidth and server stability ahead of open trial windows and ten-match DIVUP fixture releases.",
        "United Thamizhagam FC never builds cross-domain behavioral profiles, never deploys third-party ad-network pixels, and never sells or rents supporter traffic metrics.",
      ],
    },
    {
      number: "05",
      tag: "Ballot Integrity",
      title: "SUPPORTER POLLS & BALLOT SESSIONS",
      paragraphs: [
        "Public community suggestion polls on the Community Voting page record your chosen suggestion locally in your browser so live community tallies display accurately without forcing account creation or personal login cookies.",
        "When private secret ballots open for verified paying tiers (Super Fan, Member, and Super Member), eligibility verification and ballot casting will rely strictly on essential cryptographic session tokens rather than analytics or marketing cookies.",
        "Individual ballot selections are never linked to advertising identifiers or exposed through client-side tracking scripts.",
      ],
    },
    {
      number: "06",
      tag: "Payments",
      title: "DEFERRED CHECKOUT & GATEWAY BOUNDARY",
      paragraphs: [
        "United Thamizhagam FC is establishing its registered legal entity, dedicated club banking, and merchant payment gateway onboarding directly before accepting paid supporter memberships online.",
        "While live payment collection remains switched off, zero third-party card processor, wallet checkout, or merchant fraud-scoring cookies are loaded onto your browser.",
        "Once verified payment infrastructure activates, any gateway session cookies will load exclusively inside the isolated checkout flow and will be documented clearly in an updated edition of this charter.",
      ],
    },
    {
      number: "07",
      tag: "External Links",
      title: "EXTERNAL SOCIAL & PARTNER CHANNELS",
      paragraphs: [
        "Links leading to United Thamizhagam FC social channels including X, LinkedIn, Instagram, and Facebook, as well as FC Technologies partner profiles, navigate directly to dedicated partner pages or separate domains.",
        "United Thamizhagam FC does not embed invisible social-network follow pixels or background retargeting scripts on club pages.",
        "External providers set their own cookies only after you choose to leave the United Thamizhagam FC domain and are governed entirely by their respective privacy and cookie charters.",
      ],
    },
    {
      number: "08",
      tag: "Retention",
      title: "STORAGE LIFESPAN & ROTATION",
      paragraphs: [
        "Transient session interface states clear automatically when you close your browser tab or session, while your saved consent decision under unitedfc_cookie_consent remains stored locally for up to twelve months unless reset earlier.",
        "Aggregated operational page telemetry is periodically rotated on a rolling cycle and never pairs persistent IP logs with local club interface preferences.",
        "Local public poll markers remain strictly inside your own device storage until cleared via browser settings.",
      ],
    },
    {
      number: "09",
      tag: "Browser Controls",
      title: "BROWSER SETTINGS & PRIVACY SIGNALS",
      paragraphs: [
        "You may block, inspect, or delete cookies and localStorage entries at any time inside your browser privacy and security settings, or browse using private/incognito sessions that clear storage upon exit.",
        "Where supported by your browser, United Thamizhagam FC honors default non-tracking preferences by keeping optional analytics disabled until you actively choose to accept them.",
        "Rejecting optional storage never restricts access to public fixtures, squad directories, DIVUP tables, or news dispatches.",
      ],
    },
    {
      number: "10",
      tag: "Controls",
      title: "MANAGING PREFERENCES & REVISIONS",
      paragraphs: [
        "You can accept all categories, reject optional storage, or toggle individual preference and analytics switches at any moment using the Cookie Preferences panel accessible via the Preferences button on this page.",
        "Material updates to browser storage practices—such as the future activation of secret-ballot session tokens or verified payment gateway cookies—will update the revision stamp shown in this charter.",
        "For assistance auditing or clearing stored club preferences, write directly to hello@unitedfc.club.",
      ],
    },
  ],
  relatedLinks: [
    { label: "Privacy Policy", href: ROUTES.PRIVACY },
    { label: "Terms of Service", href: ROUTES.TERMS },
  ],
};

export const PRIVACY_PAGE_DATA = {
  lastUpdated: "DECEMBER 2026",
  metadata: {
    code: "UTFC-PR-2026",
    steward: "United Thamizhagam FC & FC Technologies",
    jurisdiction: "Chennai, Tamil Nadu",
    deskEmail: "hello@unitedfc.club",
  },
  sidebar: {
    cursiveEyebrow: "/ Privacy Charter",
    titleLines: ["Protecting", "player & club", "records."],
    subtitle:
      "We safeguard trialist medical clearances, supporter secret ballots, matchday volunteers, and first-team records — collecting strictly what keeps football operations honest.",
  },
  hero: {
    word: "privacy",
    description:
      "Protecting player records, trialist medical consent, supporter ballot secrecy, volunteer rosters, and club communications across United Thamizhagam FC.",
    bullets: [
      "Trial & volunteer data used strictly for ops",
      "Strict supporter secret-ballot confidentiality",
      "U-18 guardian verification & medical isolation",
    ],
  },
  sections: [
    {
      number: "01",
      tag: "Governance",
      title: "DATA CONTROLLER & ROLE-BASED GOVERNANCE",
      paragraphs: [
        "United Thamizhagam FC, supported operationally by FC Technologies from Chennai Grassroots Complex, Tamil Nadu 600001, acts as steward for personal records submitted through open trial notices, volunteer registrations, membership interest forms, and matchday inquiries.",
        "Inbound club communications are structured around four transparent role-based desks—Sponsorship (sponsorship@unitedfc.club), Membership (membership@unitedfc.club), Players (players@unitedfc.club), and Volunteers (volunteers@unitedfc.club)—so named officers can transition cleanly without exposing supporter records across unrelated teams.",
        "General data protection queries, access requests, and consent withdrawals are coordinated centrally through hello@unitedfc.club.",
      ],
    },
    {
      number: "02",
      tag: "Data Minimization",
      title: "PUBLIC BROWSING & MINIMAL RECORDING",
      paragraphs: [
        "Reading United Thamizhagam FC squad profiles, DIVUP tables, transparency report stubs, and club dispatches requires zero account creation or personal sign-in.",
        "When optional telemetry is accepted, only aggregate page-health indicators and device-viewport metrics are reviewed so matchday schedules load cleanly on mobile and desktop networks.",
        "United Thamizhagam FC never rents supporter mailing lists, never sells member contact books, and never monetizes visitor records through third-party data brokers.",
      ],
    },
    {
      number: "03",
      tag: "Membership",
      title: "MEMBERSHIP INTENT & DEFERRED PAYMENTS",
      paragraphs: [
        "When you select a provisional membership tier (Fan, Super Fan, Member, or Super Member) on the Join or Contact desks, United Thamizhagam FC collects only your name, email address, chosen tier label, and optional introductory note.",
        "Because official club entity registration, dedicated club banking, and merchant payment gateway onboarding remain in progress directly with the club, online card numbers, UPI credentials, and bank account details are neither requested nor stored on this website.",
        "Registering tier interest creates an invitation queue for verified onboarding once official payment infrastructure launches—never an automatic financial deduction.",
      ],
    },
    {
      number: "04",
      tag: "Ballot Secrecy",
      title: "SUPPORTER BALLOT CONFIDENTIALITY",
      paragraphs: [
        "Open public suggestion polls (such as crest, kit, and matchday programme feedback) count anonymous community preferences without attaching individual names or building supporter voting dossiers.",
        "Once private secret ballots launch for verified voting tiers (Super Fan, Member, and Super Member), eligibility validation is architecturally separated from ballot tally storage so no club officer, founder, or technical operator can inspect how any named supporter voted.",
        "Only aggregated final quorum counts and winning resolutions are published in club governance logs and the Annual Transparency Report—individual voting histories are never disclosed, leaked, or shared.",
      ],
    },
    {
      number: "05",
      tag: "Trials",
      title: "OPEN TRIAL APPLICATIONS & MERIT SCOUTING",
      paragraphs: [
        "Footballers contacting the Players desk for upcoming open trial cycles provide their full name, contact email or phone number, preferred tactical position, age bracket, and brief playing history.",
        "Following completion of the inaugural 150-applicant trial intake, subsequent merit-trial inquiries are reviewed exclusively by technical scouting and coaching leads to assign pitch assessment slots across upcoming ten-match DIVUP cycles.",
        "Trial contact details are never shared with outside player agents or commercial academies without your explicit written authorization.",
      ],
    },
    {
      number: "06",
      tag: "Safety & Consent",
      title: "TRIALIST SAFETY, MEDICAL CONSENT & U-18 SAFEGUARDS",
      paragraphs: [
        "Prior to stepping onto the pitch for any assessment match or training block, shortlisted trialists provide self-certified physical fitness confirmation, known allergy or medical alert disclosures, and an active emergency next-of-kin contact.",
        "Medical readiness declarations, pitchside injury reports, and concussion-protocol notes are treated as strictly confidential health records: they remain isolated inside restricted offline club administration files accessible solely to designated medical/safety leads and are never uploaded to public web servers.",
        "Applicants under eighteen years of age participating in youth or U-18/U-16 assessments must supply verified parent or legal guardian written consent and reachable emergency contact verification before participating in any on-pitch activity.",
      ],
    },
    {
      number: "07",
      tag: "Volunteers",
      title: "MATCHDAY VOLUNTEER CREWS & ACCREDITATION",
      paragraphs: [
        "Supporters registering for Touchline & Match Operations, Media & Reels, Stats & Performance Logging, or Community Fan Zone Hosting share contact details, skill preferences, and fixture availability.",
        "These records are used exclusively to issue pre-match crew briefings 48 hours before kickoff, coordinate pitchside safety accreditation, and manage matchday logistics at Chennai venues.",
        "Volunteer rosters are never repurposed for unrelated promotional campaigns outside official United Thamizhagam FC operations.",
      ],
    },
    {
      number: "08",
      tag: "Club Records",
      title: "PLAYER PROFILES & DIVUP LEDGERS",
      paragraphs: [
        "Registered first-team players competing under United Thamizhagam FC sporting governance appear in public match logs and the First Team Directory with their club name, squad number, tactical role, and verified DIVUP performance indicators (appearances, goals, assists, and disciplinary tallies).",
        "Private residential addresses, personal telephone numbers, identity verification numbers, and offline medical clearances remain strictly confidential inside restricted administration records and are never published on club pages.",
        "Verified squad members may request factual updates or biographical corrections at any time through the Players desk.",
      ],
    },
    {
      number: "09",
      tag: "Media Rights",
      title: "MATCHDAY PHOTOGRAPHY, REELS & TAKEDOWN CONSENT",
      paragraphs: [
        "Public fixtures, open trial scrimmages, and official training sessions at Chennai Grassroots Complex may be photographed or filmed for match highlights, documentary reels, and Project 2047 club archives.",
        "Notice of matchday filming is posted at pitch entry points and in pre-match crew briefings so attendees, trialists, and visiting opponents understand photography takes place in public sporting zones.",
        "Any player, volunteer, parent/guardian, or supporter requesting removal or blurring of a specific photograph or video clip may write to hello@unitedfc.club with the fixture date and description for prompt, respectful action.",
      ],
    },
    {
      number: "10",
      tag: "Security",
      title: "ACCESS ISOLATION & RETENTION SCHEDULE",
      paragraphs: [
        "United Thamizhagam FC enforces least-privilege access across club desks so scouting leads view trial inquiries, volunteer coordinators view crew rosters, and medical/safety records stay segmented offline.",
        "All digital form submissions travel over encrypted HTTPS transport, while unsuccessful trial logs, seasonal friendly inquiries, and expired volunteer sheets are purged once their active ten-match cycle or competitive season concludes.",
        "Governance audit summaries and Annual Transparency Report totals retain only non-identifying aggregate figures required for supporter accountability.",
      ],
    },
    {
      number: "11",
      tag: "Your Rights",
      title: "ACCESS, CORRECTION & ERASURE DESK",
      paragraphs: [
        "You retain complete rights to request a copy of personal records held by United Thamizhagam FC, correct inaccurate squad, volunteer, or inquiry entries, withdraw optional media or trial consent, and request permanent deletion of your submissions.",
        "Where applicable under Indian digital personal data protection standards, withdrawal of consent is honored promptly without affecting prior verified match records required for official competition integrity.",
        "Submit any access, correction, or erasure request directly to hello@unitedfc.club for documented human review within fourteen business days.",
      ],
    },
  ],
  relatedLinks: [
    { label: "Cookies Policy", href: ROUTES.COOKIES },
    { label: "Terms of Service", href: ROUTES.TERMS },
  ],
};

export const TERMS_PAGE_DATA = {
  lastUpdated: "DECEMBER 2026",
  metadata: {
    code: "UTFC-TM-2026",
    steward: "United Thamizhagam FC & FC Technologies",
    jurisdiction: "Chennai, Tamil Nadu",
    deskEmail: "hello@unitedfc.club",
  },
  sidebar: {
    cursiveEyebrow: "/ Club Governance",
    titleLines: ["One rulebook", "from pitch to", "digital."],
    subtitle:
      "Clear standards governing 100% fan-owned governance, secret ballots, open merit trials, trialist safety & consent, Chennai ground conduct, and club intellectual property.",
  },
  hero: {
    word: "terms",
    description:
      "Rules of engagement covering fan-owned governance, supporter ballot integrity, open trial eligibility and safety consent, Chennai ground conduct, and club IP.",
    bullets: [
      "Merit-only open trial & DIVUP standards",
      "Trialist safety, medical consent & ground conduct",
      "Crest, Project 2047 & editorial IP protections",
    ],
  },
  sections: [
    {
      number: "01",
      tag: "Governance",
      title: "ACCEPTANCE & FAN-OWNED CHARTER",
      paragraphs: [
        "By accessing the United Thamizhagam FC website, expressing membership interest, casting public polls or member ballots, applying for open trials or volunteer crews, or attending fixtures operated by United Thamizhagam FC (backed operationally with FC Technologies), you agree to abide by these Terms of Service.",
        "United Thamizhagam FC is structured around a 100% fan-owned grassroots constitution: no private shareholder may sell, relocate, or extract commercial dividends from the club, and club resources remain dedicated to Chennai football operations.",
        "If you do not accept any provision of these terms, please refrain from submitting operational registrations, attending club trial grounds, or reproducing club intellectual property.",
      ],
    },
    {
      number: "02",
      tag: "Membership",
      title: "PROVISIONAL TIERS & DEFERRED CHECKOUT",
      paragraphs: [
        "The four membership tiers displayed across this platform—Fan (Free), Super Fan (₹300/year), Member (₹15,000 × 2/year), and Super Member (₹50,000/year)—represent the club's provisional draft governance policy and are explicitly flagged as awaiting final legal-entity adoption rather than final commercial endorsement by FC Technologies.",
        "No live online payments, dues, or recurring charges are processed until the club completes legal entity incorporation, dedicated club banking, and verified merchant payment gateway onboarding.",
        "Submitting a tier selection through the Join or Contact desks records non-binding expression of interest only; paid membership benefits, ballot access, and election standing activate strictly upon future verified enrollment.",
      ],
    },
    {
      number: "03",
      tag: "Ballots",
      title: "SUPPORTER VOTING & BALLOT CONFIDENTIALITY",
      paragraphs: [
        "Open community polls are provided in good faith for creative and matchday suggestions without conferring binding governance authority, whereas future private secret ballots govern club leadership elections and constitutional proposals across eligible paying tiers (Super Fan voting rights; Member election standing after a repeat payment cycle; Super Member immediate election standing).",
        "Every eligible supporter receives strictly one secret ballot per qualifying vote: automated voting scripts, duplicate identity manipulation, vote buying, or coercive campaigning inside club channels result in immediate ballot disqualification and membership suspension.",
        "United Thamizhagam FC commits to strict ballot confidentiality—publishing verified quorum outcomes and Year 01 Annual Transparency Report accounts openly while keeping every individual supporter's secret ballot strictly private.",
      ],
    },
    {
      number: "04",
      tag: "Merit Trials",
      title: "OPEN TRIAL ELIGIBILITY & MERIT SELECTION",
      paragraphs: [
        "Submitting a trial application enters a candidate for technical review across upcoming open assessment windows (following the inaugural 150-applicant trial cycle) and never guarantees invitation to pitch assessments or final inclusion on the 22-player first-team squad.",
        "United Thamizhagam FC operates strictly on merit-only sporting criteria—judging conditioning, tactical discipline, attitude, and match performance without paid trial entry fees, roster buy-ins, or personal favoritism.",
        "Selection decisions made by the Sporting Director, coaching staff, and founding football operations panel are final.",
      ],
    },
    {
      number: "05",
      tag: "Safety & Consent",
      title: "TRIALIST SAFETY, MEDICAL CONSENT & GEAR",
      paragraphs: [
        "Full-contact 11-a-side football carries inherent physical risks including sprains, collisions, and surface abrasions; by attending any United Thamizhagam FC trial, training session, or friendly fixture, all trialists, squad athletes, and visiting opponents expressly assume ordinary sporting risk and warrant that they are medically fit to compete.",
        "Molded cleats suited to turf conditions, regulation shin guards, and honest pre-session disclosure of recent concussions or acute injuries are mandatory prior to entering the pitch; athletes under eighteen must deliver verified parent or legal guardian signed consent and emergency contact clearance before participating.",
        "Match officials, coaches, and touchline operations staff hold absolute authority to remove or rest any participant exhibiting suspected concussion, heat exhaustion, or unsafe tackle conduct without appeal.",
      ],
    },
    {
      number: "06",
      tag: "DIVUP Rules",
      title: "DIVUP MATCH INTEGRITY & RESCHEDULING",
      paragraphs: [
        "DIVUP operates as an internal five-division (DIVUP5 through DIVUP1), ten-match-per-season progression framework toward CFA Fourth Division readiness—not an externally sanctioned association league. Every qualifying 11-a-side friendly must be designated before kickoff, and all ten matches must be completed without retroactive score edits or early graduation.",
        "Published kickoff schedules, trial slots, and venue allocations at Chennai Grassroots Complex remain subject to adjustment due to monsoon rain, turf drainage safety, daylight limits, or opponent availability.",
        "Visiting captains, match officials, and shortlisted trialists receive direct Club Desk notice whenever weather or ground conditions require rescheduling.",
      ],
    },
    {
      number: "07",
      tag: "Conduct",
      title: "GROUND CONDUCT & ZERO TOLERANCE",
      paragraphs: [
        "Supporters, trialists, visiting squads, and volunteers attending Chennai Grassroots Complex or any away venue under the United Thamizhagam FC banner must uphold unconditional respect toward referees, opponents, touchline crews, and neighborhood residents.",
        "Caste, religious, linguistic, gender, or racial slurs, verbal intimidation, violent conduct, unauthorized pitch encroachment, and alcohol or banned-substance possession on match grounds trigger immediate ejection and permanent club bans.",
        "Visiting teams and supporters agree to keep equipment zones clear and follow touchline safety steward directions from warm-up through full-time.",
      ],
    },
    {
      number: "08",
      tag: "Volunteers",
      title: "VOLUNTEER BRIEFINGS & OPERATIONS",
      paragraphs: [
        "Accredited matchday volunteers agree to respect technical-zone boundaries, referee hospitality norms, accurate stats-logging discipline, and pre-match crew briefings issued 48 hours prior to kickoff.",
        "Content captured on club cameras or official media shifts during volunteer duty forms part of the official club archive so players and supporters receive consistent editorial coverage.",
        "Volunteering provides authentic grassroots sports-operations participation and community access without creating salaried employment, agency authority, or financial liability unless set forth in a separate signed agreement.",
      ],
    },
    {
      number: "09",
      tag: "Intellectual Property",
      title: "CREST, BRAND & INTELLECTUAL PROPERTY",
      paragraphs: [
        "All United Thamizhagam FC trademarks, crest artwork (including the Nilgiri Tahr and Sikku Kolam visual identity), Project 2047 heritage materials, DIVUP documentation, matchday photography, reels, and editorial copy—alongside the FC Technologies wordmark and brand assets—remain the exclusive intellectual property of their respective owners.",
        "Supporters and community journalists are warmly welcome to share unedited match logs, news links, and club photography for non-commercial commentary with clear United Thamizhagam FC attribution.",
        "Printing unauthorized merchandise, selling counterfeit match passes, scraping squad data for commercial betting feeds, training third-party commercial AI models on club media without license, or misrepresenting commercial sponsorship or endorsement is strictly prohibited.",
      ],
    },
    {
      number: "10",
      tag: "Liability",
      title: "RECORD ACCURACY & LIABILITY BOUNDARIES",
      paragraphs: [
        "United Thamizhagam FC publishes squad appearances, goalscorers, yellow/red card logs, and DIVUP points totals in good faith following post-match verification, without warranty against temporary clerical updates or network outages.",
        "To the fullest extent permitted by applicable law, neither United Thamizhagam FC nor FC Technologies shall be liable for indirect or incidental damages arising from temporary website downtime, external social-platform interruptions, or weather-driven fixture postponements.",
        "Nothing in these terms limits statutory personal rights or non-waivable obligations under Indian law.",
      ],
    },
    {
      number: "11",
      tag: "Jurisdiction",
      title: "AMENDMENTS, GOVERNING LAW & NOTICES",
      paragraphs: [
        "As United Thamizhagam FC transitions from provisional draft policies into its formal registered supporter entity, updated editions of these Terms of Service will publish on this page with an updated revision stamp and clear notice in club dispatches.",
        "These Terms of Service are governed by and construed in accordance with the laws of India, with exclusive jurisdiction vested in the competent courts of Chennai, Tamil Nadu.",
        "Formal legal notices, intellectual property inquiries, takedown requests, and governance correspondence should be delivered in writing to hello@unitedfc.club.",
      ],
    },
  ],
  relatedLinks: [
    { label: "Privacy Policy", href: ROUTES.PRIVACY },
    { label: "Cookies Policy", href: ROUTES.COOKIES },
  ],
};
