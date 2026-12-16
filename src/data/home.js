import { ROUTES } from "@/constants";

export const HERO_DATA = {
  eyebrow: "More Than a Football Club",
  titleLines: ["One Club.", "One Identity."],
  subtitle: "Built on passion. Driven by ambition.",
  ctaLabel: "Explore Our Story",
  ctaHref: ROUTES.STORY,
  image: "/images/journey-stadium.jpg",
  imageAlt: "Supporters filling the stadium tiers on match night",
  revealImage: "/images/hero-stadium.jpg",
};

export const ABOUT_SLIDES = [
  {
    eyebrow: "Club News • Dec 2026",
    title: "United Thamizhagam FC Prepares for Inaugural DIVUP5 Season",
    description:
      "United Thamizhagam FC steps onto the pitch for a ten-match competitive campaign — building squad chemistry, tactical discipline, and matchday culture from day one.",
    ctaLabel: "Follow the Campaign",
    ctaHref: ROUTES.DIVUP,
    src: "/images/news-pitch.jpg",
    imageAlt: "United Thamizhagam FC match football on the pitch ahead of the DIVUP5 kickoff",
  },
  {
    eyebrow: "Club News • Academy Pathway",
    title: "United Thamizhagam FC Launches Chennai Youth Conditioning Block",
    description:
      "Bi-weekly tactical development sessions open for U-18 and U-21 players focused on high-tempo pressing triggers, positional rotations, and match video review.",
    ctaLabel: "Explore News Updates",
    ctaHref: ROUTES.NEWS,
    src: "/images/news-academy.jpg",
    imageAlt: "Players preparing on pitch beside match footballs for youth training",
  },
  {
    eyebrow: "Club News • Road to CFA",
    title: "Matchday Operations & Open Trial Schedule Confirmed",
    description:
      "Full front-office governance, volunteer touchline crews, and competitive 11-a-side selection windows lock in ahead of our next qualifying ten-match block.",
    ctaLabel: "View Trial Schedule",
    ctaHref: ROUTES.SQUAD,
    src: "/images/news-chapter.jpg",
    imageAlt: "Championship silverware and official match football on turf before kickoff",
  },
];

export const CLUB_STATS = [
  { value: "150/150", label: "Open Trials Completed" },
  { value: "DIVUP5", label: "Inaugural Competition" },
  { value: "100%", label: "Supporter-Owned Club" },
];

export const CLUB_REEL_IMAGES = Array.from(
  { length: 35 },
  (_, index) => `/images/reel/action-${String(index + 1).padStart(2, "0")}.jpg`,
);

export const CLUB_PRODUCTS = {
  items: [
    {
      id: "player-edition",
      name: "United Thamizhagam FC Home Match Jersey",
      title: "Home Match",
      subtitle: "Player Kit",
      eyebrow: "#1 Official Matchwear",
      label: "Home Match",
      image: "/images/merch/player-jersey.png",
      imageAlt: "United Thamizhagam FC Official Home Match Jersey in deep maroon",
      rating: 4.9,
      studio: "United Thamizhagam FC Kit Lab",
      collection: "2026 First Team Collection",
      description:
        "Engineered in deep club maroon with breathable aero-mesh paneling and a heat-pressed Thamizhagam crest.",
      likes: 842,
      specs: ["185gsm Aero-Mesh", "Heat-Sealed Crest", "Athletic Cut", "Moisture-Wick"],
    },
    {
      id: "fan-edition",
      name: "United Thamizhagam FC Fan Edition Jersey",
      title: "Fan Edition",
      subtitle: "Terrace Kit",
      eyebrow: "#2 Supporter Favorite",
      label: "Fan Edition",
      image: "/images/merch/fan-jersey.png",
      imageAlt: "United Thamizhagam FC Fan Edition Supporter Jersey in champagne sand",
      rating: 4.8,
      studio: "Chennai Terrace Studio",
      collection: "2026 Supporter Line",
      description:
        "Champagne sand supporter jersey with maroon collar rib and relaxed matchday tailoring for packed stands.",
      likes: 719,
      specs: ["210gsm Cotton-Poly", "Embroidered Crest", "Relaxed Fit", "Ribbed Collar"],
    },
    {
      id: "away-charcoal",
      name: "United Thamizhagam FC Away Charcoal Kit",
      title: "Away Night",
      subtitle: "Charcoal Kit",
      eyebrow: "#3 Road Fixtures",
      label: "Away Charcoal",
      image: "/images/merch/away-jersey.png",
      imageAlt: "United Thamizhagam FC Away Charcoal Kit in obsidian black",
      rating: 4.9,
      studio: "United Thamizhagam FC Kit Lab",
      collection: "2026 Away Collection",
      description:
        "Stealth charcoal road shirt built for floodlit away grounds, featuring subtle tonal ribbing and crisp trim.",
      likes: 634,
      specs: ["Micro-Pique Knit", "Stealth Trim", "Laser Perforated", "Lightweight"],
    },
    {
      id: "third-ivory",
      name: "United Thamizhagam FC Third Ivory Kit",
      title: "Heritage",
      subtitle: "Ivory Kit",
      eyebrow: "#4 Heritage Drop",
      label: "Third Ivory",
      image: "/images/merch/third-jersey.png",
      imageAlt: "United Thamizhagam FC Third Ivory Kit in warm parchment ivory",
      rating: 4.7,
      studio: "Chennai Heritage Archive",
      collection: "2026 Limited Drop",
      description:
        "Warm ivory third kit accented with deep maroon neck trim — honoring the founding roots of Tamil football.",
      likes: 588,
      specs: ["Combed Jacquard", "Maroon V-Neck", "Woven Tag", "Tailored Hem"],
    },
    {
      id: "gk-emerald",
      name: "United Thamizhagam FC Goalkeeper Emerald Kit",
      title: "Shot Stopper",
      subtitle: "Keeper Kit",
      eyebrow: "#5 Last Line",
      label: "Keeper Kit",
      image: "/images/merch/gk-jersey.png",
      imageAlt: "United Thamizhagam FC Goalkeeper Emerald Kit in deep forest teal",
      rating: 4.8,
      studio: "United Thamizhagam FC Kit Lab",
      collection: "2026 Goalkeeper Line",
      description:
        "High-contrast forest emerald keeper shirt with articulated shoulder gussets for unrestricted diving reach.",
      likes: 495,
      specs: ["4-Way Stretch", "Raglan Sleeve", "Abrasion Guard", "Pro Fit"],
    },
    {
      id: "training-anthem",
      name: "United Thamizhagam FC Training Anthem Jersey",
      title: "Pre-Match",
      subtitle: "Anthem Top",
      eyebrow: "#6 Touchline Wear",
      label: "Anthem Top",
      image: "/images/merch/training-jersey.png",
      imageAlt: "United Thamizhagam FC Training Anthem Jersey in crimson maroon",
      rating: 4.8,
      studio: "Chennai Performance Lab",
      collection: "2026 Training Range",
      description:
        "Quick-dry pre-match anthem top worn during warm-ups and touchline drills across every DIVUP fixture.",
      likes: 512,
      specs: ["Dry-Fit Interlock", "Anti-Chafe Seams", "UV Shield", "Breathable"],
    },
  ],
};

const SQUAD_THIGH_JERSEY_CUTOUTS = [
  "/images/squad/thigh-p1.png",
  "/images/squad/thigh-p2.png",
  "/images/squad/thigh-p3.png",
  "/images/squad/thigh-away.png",
];

export const HOME_SQUAD_LINEUP = {
  headline: "squad",
  ctaLabel: "Next →",
  ctaHref: ROUTES.SQUAD,
  players: [
    { number: "01", name: "Dinesh Pandiyan", position: "Sweeper Keeper", unit: "GOALKEEPERS" },
    { number: "02", name: "Gowtham Sekar", position: "Right Back", unit: "DEFENDERS" },
    { number: "03", name: "Saravanan Elango", position: "Inverted Fullback", unit: "DEFENDERS" },
    { number: "04", name: "Mithun Chakravarthy", position: "Center Back (C)", unit: "DEFENDERS" },
    { number: "05", name: "Nithish Babu K.", position: "Ball-Playing CB", unit: "DEFENDERS" },
    { number: "06", name: "Surya Prakash", position: "Deep Holding 6", unit: "MIDFIELDERS" },
    { number: "07", name: "Yuvan Shankar", position: "Right Winger", unit: "FORWARDS" },
    { number: "08", name: "Kavin Arasu", position: "Box-to-Box 8", unit: "MIDFIELDERS" },
    { number: "09", name: "Vikramaditya S.", position: "Center Forward", unit: "FORWARDS" },
    { number: "10", name: "Roshan Dev", position: "Attacking Midfielder", unit: "MIDFIELDERS" },
    { number: "11", name: "Deepak Varma", position: "Left Inside Forward", unit: "FORWARDS" },
    { number: "12", name: "Siddharth Raj", position: "Reserve Sweeper GK", unit: "GOALKEEPERS" },
    { number: "13", name: "Harish Murali", position: "Shot Stopper", unit: "GOALKEEPERS" },
    { number: "14", name: "Prakash Mani", position: "Defensive Midfielder", unit: "MIDFIELDERS" },
    { number: "15", name: "Bala Murugan", position: "Center Back", unit: "DEFENDERS" },
    { number: "16", name: "Ajith Kumar R.", position: "Mezzala", unit: "MIDFIELDERS" },
    { number: "17", name: "Vigneshwaran T.", position: "Right Wing Back", unit: "DEFENDERS" },
    { number: "18", name: "Manoj Prabhu", position: "Left Center Back", unit: "DEFENDERS" },
    { number: "19", name: "Praveen Antony", position: "Impact Striker", unit: "FORWARDS" },
    { number: "20", name: "Lokesh Kannan", position: "Central Midfielder", unit: "MIDFIELDERS" },
    { number: "21", name: "Sathish Kumar V.", position: "Wide Forward", unit: "FORWARDS" },
    { number: "22", name: "Naveen Bharathi", position: "Utility Fullback", unit: "DEFENDERS" },
  ].map((p, idx) => ({
    ...p,
    image:
      p.unit === "GOALKEEPERS"
        ? "/images/squad/thigh-gk.png"
        : SQUAD_THIGH_JERSEY_CUTOUTS[idx % SQUAD_THIGH_JERSEY_CUTOUTS.length],
    mirror: idx % 2 === 1,
  })),
};

export const FOOTBALL_SPONSORS = {
  eyebrow: "Club Ecosystem & Partners",
  title: "Built Transparently With Our Founding Partner",
  rowOne: [
    { name: "FC TECHNOLOGIES", tag: "Founding Club Partner" },
    { name: "PROJECT 2047", tag: "Long-Horizon Club Vision" },
    { name: "DIVUP5", tag: "10-Match Progression Ladder" },
  ],
  rowTwo: [
    { name: "100% FAN-OWNED", tag: "Supporter Governance" },
    { name: "CHENNAI GRASSROOTS", tag: "Merit-First Open Trials" },
    { name: "FOUNDING PARTNER OPEN", tag: "2026 Matchday Collaborations" },
  ],
};

export const QUOTE_DATA = {
  eyebrow: "Touchline Truth",
  quote:
    "Every established club treats an upcoming team like a warm-up fixture — right up until minute eighty, when they are time-wasting at the corner flag.",
  attribution: "United Thamizhagam FC • Still Taking Notes",
};

export const JOURNEY_DATA = {
  eyebrow: "Our Journey",
  titleLines: ["From Our Roots", "to Greater Heights."],
  description: "A journey of dedication, teamwork and unbreakable spirit.",
  ctaLabel: "Discover Our History",
  ctaHref: ROUTES.STORY,
  image: "/images/journey-stadium.jpg",
  imageAlt: "Football stadium and packed stands at match night",
};

export const CLUB_VOICES = [
  {
    name: "Mithun",
    role: "Club Captain & Defense",
    mark: "united thamizhagam fc",
    image: "/images/voices/cutout-1.png",
    segments: [
      { text: "The real ", highlight: true },
      { text: "strength of United Thamizhagam FC ", highlight: false },
      { text: "is the dressing room. It's like ", highlight: true },
      { text: "having 22 ", highlight: false },
      { text: "brothers on ", highlight: true },
      { text: "match night.", highlight: false },
    ],
  },
  {
    name: "Surya Prakash",
    role: "Deep Holding Midfielder",
    mark: "divup",
    image: "/images/voices/cutout-2.png",
    segments: [
      { text: "Every fixture ", highlight: true },
      { text: "under the floodlights ", highlight: false },
      { text: "tests ten months of ", highlight: true },
      { text: "tactical discipline ", highlight: false },
      { text: "until the ", highlight: true },
      { text: "final whistle.", highlight: false },
    ],
  },
  {
    name: "Dinesh Pandiyan",
    role: "First Team Goalkeeper",
    mark: "fc technologies",
    image: "/images/voices/cutout-3.png",
    segments: [
      { text: "Clean sheets ", highlight: true },
      { text: "begin long before ", highlight: false },
      { text: "kickoff — inside ", highlight: true },
      { text: "Chennai sessions ", highlight: false },
      { text: "built on ", highlight: true },
      { text: "zero shortcuts.", highlight: false },
    ],
  },
  {
    name: "Arjun Tamizh",
    role: "Sporting Strategy",
    mark: "project2047",
    image: "/images/voices/cutout-4.png",
    segments: [
      { text: "One badge ", highlight: true },
      { text: "forged from grassroots ", highlight: false },
      { text: "ambition, proving ", highlight: true },
      { text: "talent meets ", highlight: false },
      { text: "structure on ", highlight: true },
      { text: "every pitch.", highlight: false },
    ],
  },
];

export const CLUB_ECOSYSTEM_DATA = {
  zoomBannerWord: "UNITED THAMIZHAGAM FC",
  crestSrc: "/images/united-crest.png",
  crestAlt: "United Thamizhagam FC Official Crest",
  signature: "United Forever",
  partnerNode: {
    eyebrow: "OFFICIAL TECH PARTNER",
    name: "FC TECHNOLOGIES",
  },
  nilgiriTahr: {
    eyebrow: "01 / THE NILGIRI TAHR",
    title: "The Spirit of Our Land",
    description:
      "Our state animal. A sure-footed climber that reminds us to keep moving forward, one step at a time.",
    image: "/images/crest-story/nilgiri-tahr.png",
    imageAlt: "Nilgiri Tahr standing atop mountain ridges in warm gold light",
  },
  tamilNaduHome: {
    eyebrow: "02 / OUR HOME",
    title: "Rooted in Tamil Nadu",
    description: "Different places. Different stories. One land that brings us together.",
    image: "/images/crest-story/tamil-nadu.png",
    imageAlt: "Luminous golden outline map of Tamil Nadu above dark crimson hills",
  },
  sikkuKolam: {
    eyebrow: "03 / THE SIKKU KOLAM",
    title: "Connected by Culture",
    description:
      "One continuous line woven around many points — just like our club, where different people unite to create something greater.",
    image: "/images/crest-story/sikku-kolam.png",
    imageAlt: "Continuous golden Sikku Kolam knot pattern around glowing dots",
  },
  vintageFootball: {
    eyebrow: "04 / THE VINTAGE FOOTBALL",
    title: "Honouring Our Football History",
    description:
      "Inspired by the 1950s footballs of India's 1956 Olympic semifinal era — honouring our past and the future we build.",
    image: "/images/crest-story/vintage-football.png",
    imageAlt: "1950s vintage stitched brown leather football with central laces",
  },
  sengandhalFlower: {
    eyebrow: "05 / THE SENGANDHAL",
    title: "A Flower of Our Land",
    description:
      "Our state flower. Its distinctive flame-shaped petals bring Tamil Nadu's natural heritage directly into our club identity.",
    image: "/images/crest-story/sengandhal.png",
    imageAlt: "Sengandhal flame lily flower with crimson-and-gold petals",
  },
  paddyStalks: {
    eyebrow: "06 / THE PADDY STALKS",
    title: "A Land That Feeds Us",
    description:
      "Paddy fields have long defined life in Tamil Nadu. The stalks in our crest pay tribute to our farmers and the land they cultivate.",
    image: "/images/crest-story/paddy-stalks.png",
    imageAlt: "Twin arching golden paddy rice stalks in warm harvest light",
  },
  warriorShield: {
    eyebrow: "07 / THE SHIELD",
    title: "Standing Together",
    description:
      "Inspired by the shields once carried by warriors — reminding us that a club is stronger when its people stand together.",
    image: "/images/crest-story/warrior-shield.png",
    imageAlt: "Golden-rimmed heraldic warrior shield above a crimson heritage banner",
  },
};
