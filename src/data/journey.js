import { defineLifeline } from "@/lib/lifeline-data";

export const JOURNEY_TIMELINE_HEADER = {
  eyebrow: "OUR STORY",
  title: "Day 01 to Project 2047.",
  subtitle: "From the 'no football culture' comment to crest reveal and 150/150 closed trials.",
};

export const journeyLifeline = defineLifeline({
  slug: "united-thamizhagam-fc",
  name: "United Thamizhagam FC",
  birthYear: 2025,
  endYear: 2026,
  description:
    "How United Thamizhagam FC began in response to 'no football culture' — our mission, Day-count log, crest reveal, and 150/150 trials closed.",
  milestones: {
    2025: {
      id: "day-01-spark",
      age: "DAY 01",
      events: [
        {
          text: "Founded in direct response to the 'no football culture' comment — deciding to build a real supporter-owned club from scratch.",
          image: {
            src: "/images/news-pitch.jpg",
            alt: "United Thamizhagam FC Day 01 founding pitch",
          },
        },
        "Defined the club mission: 100% fan-owned governance, open merit trials, and transparent public match records.",
      ],
      photos: [
        {
          src: "/images/news-pitch.jpg",
          alt: "Day 01 founding mission",
          x: 0.25,
          y: 26,
          rotate: -3.5,
          width: 175,
        },
      ],
    },
    2026: {
      id: "trials-150",
      age: "DAY 42+",
      events: [
        {
          text: "Unveiled the official Tamil heritage crest and completed our landmark 150/150 open player trials.",
          image: {
            src: "/images/news-chapter.jpg",
            alt: "United Thamizhagam FC crest reveal and closed 150/150 trials",
          },
          effect: "fireworks",
        },
        "Zero matches played yet — preparing our opening DIVUP5 10-match campaign.",
      ],
      photos: [
        {
          src: "/images/news-chapter.jpg",
          alt: "150/150 trials milestone",
          x: 0.25,
          y: 30,
          rotate: 2.5,
          width: 185,
        },
      ],
    },
  },
});

export const JOURNEY_MILESTONES = journeyLifeline.markers.filter(
  (marker) => marker.events.length > 0,
);
