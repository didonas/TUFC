"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { ROUTES } from "@/constants";

const STEPPED_MILESTONES = [
  {
    id: "m-day-01",
    year: "Day 01",
    month: "The Spark",
    title: "Reaction to 'No Football Culture'",
    quote: "“Who said there is no football culture here? Watch us build a real club from zero.”",
    content:
      "United Thamizhagam FC began as a direct answer to the comment that our region has no football culture — turning doubt into daily action.",
  },
  {
    id: "m-day-07",
    year: "Day 07",
    month: "The Mission",
    title: "Fan-Owned From Day One",
    quote: "“Built in the open, accountable to supporters, and driven by pure football merit.”",
    content:
      "Set out the club mission clearly for every newcomer: build a transparent, 100% supporter-owned club with zero gatekeeping.",
  },
  {
    id: "m-day-14",
    year: "Day 14",
    month: "Crest Reveal",
    title: "Rooted in Tamil Heritage",
    quote: "“Nilgiri Tahr, Sengandhal, Sikku Kolam, Paddy & Shield — our land in one badge.”",
    content:
      "Revealed the official United Thamizhagam FC crest uniting seven Tamil cultural emblems with India's 1956 Olympic football spirit.",
  },
  {
    id: "m-day-28",
    year: "Day 28",
    month: "Trials Open",
    title: "Merit Selection Launched",
    quote: "“No politics, no shortcuts — just boots on grass and honest 11v11 trials.”",
    content:
      "Opened open-to-all football trials across Chennai, welcoming players from every background to earn their place on the pitch.",
  },
  {
    id: "m-day-42",
    year: "Day 42",
    month: "150 / 150",
    title: "Open Trials Closed",
    quote: "“150/150 trial slots filled and completed — the hunger was always here.”",
    content:
      "Closed our landmark 150/150 open trial intake, proving first-hand how much discipline and football energy exists across Tamil Nadu.",
  },
  {
    id: "m-now",
    year: "Now",
    month: "DIVUP5",
    title: "Matchday 01 Underway",
    quote: "“Trials closed and Matchday 01 logged — our ten-match DIVUP climb is underway.”",
    content:
      "With trials concluded and Demo Matchday 01 (2–1 vs Madras Sporting Club) recorded in the shared ledger, the squad prepares for Matchday 02.",
  },
  {
    id: "m-2047",
    year: "2047",
    month: "Horizon",
    title: "Project 2047 Vision",
    quote: "“United Forever — grassroots ambition growing into a lasting CFA club.”",
    content:
      "Our long-horizon promise to turn a Day 01 spark into a permanent, fan-owned football institution built step by step.",
  },
];

export function StoryRoadmapSection({
  imageUrl = "/images/journey-stadium.jpg",
  imageAlt = "United Thamizhagam FC packed stadium floodlights on match night",
}) {
  return (
    <section
      aria-label="United Thamizhagam FC founding roadmap"
      className="w-full bg-section py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Editorial Intro + Visual Header */}
        <RevealBlock className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              CLUB ROADMAP &bull; DAY 01 TO 2047
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
              Not Just 90 Minutes. A Club Built Step by Step.
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              Every chapter of United Thamizhagam FC is logged openly — from a Day 01 spark in
              Chennai to 150 merit-selected trialists and our long-range Project 2047 vision.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href={ROUTES.FAN_OWNED}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>How Fan Ownership Works</span>
                <ArrowRight size={14} className="text-accent" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-surface">
              <Image
                src={imageUrl}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 56vw"
                className="object-cover"
              />
            </div>
          </div>
        </RevealBlock>

        {/* Responsive Stepped Milestone Track (Zero Fixed-Pixel Scroll Hijack) */}
        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPPED_MILESTONES.map((milestone, index) => {
            const isHorizon = milestone.id === "m-2047";

            return (
              <RevealBlock
                key={milestone.id}
                delay={Math.min(index, 4) * 0.04}
                className={isHorizon ? "md:col-span-2 lg:col-span-3" : "h-full"}
              >
                <article
                  className={`flex h-full flex-col justify-between rounded-[6px] p-6 sm:p-7 ${
                    isHorizon ? "bg-primary text-on-primary" : "bg-background text-heading"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`font-sports text-3xl leading-none tracking-wider ${
                          isHorizon ? "text-accent" : "text-primary"
                        }`}
                      >
                        {milestone.year}
                      </span>
                      <span
                        className={`rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] ${
                          isHorizon
                            ? "bg-background/15 text-on-primary"
                            : "bg-section text-primary"
                        }`}
                      >
                        {milestone.month}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 font-subheading text-xl font-extrabold leading-snug sm:text-2xl ${
                        isHorizon ? "text-on-primary" : "text-heading"
                      }`}
                    >
                      {milestone.title}
                    </h3>

                    <p
                      className={`mt-2.5 font-body text-sm leading-relaxed ${
                        isHorizon ? "text-on-primary/90" : "text-text"
                      }`}
                    >
                      {milestone.content}
                    </p>
                  </div>

                  <blockquote
                    className={`mt-5 rounded-[6px] px-4 py-3 font-body text-xs italic leading-relaxed sm:text-sm ${
                      isHorizon
                        ? "bg-background/10 text-accent"
                        : "bg-section text-heading"
                    }`}
                  >
                    {milestone.quote}
                  </blockquote>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
