import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { FC_TECH_URL } from "@/constants";
import { FOOTBALL_SPONSORS } from "@/data/home";
import styles from "./HomeSections.module.css";

function SponsorLogoMark({ name }) {
  if (name === "FC TECHNOLOGIES") {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
        fill="none"
      >
        <path
          d="M14 10h36l6 10v24l-24 12L8 44V20l6-10z"
          className="stroke-heading"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M20 22h14v5H25v4h7v5h-7v8h-5V22z"
          className="fill-primary"
        />
        <path
          d="M44 27a6.5 6.5 0 0 0-5.5 6.5A6.5 6.5 0 0 0 44 40"
          className="stroke-heading"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return <ShieldCheck size={22} className="shrink-0 text-primary" aria-hidden="true" />;
}

function SponsorTrack({ items }) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className={styles.marqueeTrackWrap}>
      <div className={styles.marqueeTrack}>
        {repeated.map((sponsor, index) => {
          const content = (
            <div className="flex items-center gap-3">
              <SponsorLogoMark name={sponsor.name} />
              <div className="flex flex-col text-left">
                <span className="font-heading text-lg font-extrabold tracking-tight text-heading sm:text-xl md:text-2xl">
                  {sponsor.name}
                </span>
                <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  {sponsor.tag}
                </span>
              </div>
            </div>
          );

          if (sponsor.name === "FC TECHNOLOGIES") {
            return (
              <Link
                key={`${sponsor.name}-${index}`}
                href={FC_TECH_URL}
                aria-label="Explore FC Technologies founding partnership"
                className={`${styles.sponsorItem} rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary`}
              >
                {content}
              </Link>
            );
          }

          return (
            <div key={`${sponsor.name}-${index}`} className={styles.sponsorItem}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SponsorMarqueeSection({ className = "" }) {
  const allSponsors = [...FOOTBALL_SPONSORS.rowOne, ...FOOTBALL_SPONSORS.rowTwo];

  return (
    <section
      aria-label={FOOTBALL_SPONSORS.title}
      className={`w-full bg-background pt-6 pb-20 sm:pt-8 sm:pb-24 ${className}`.trim()}
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] text-center">
        <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
          {FOOTBALL_SPONSORS.eyebrow} &bull; {FOOTBALL_SPONSORS.title}
        </p>
      </div>

      <div className="mx-auto mt-6 w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
        <div className="overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <SponsorTrack items={allSponsors} />
        </div>
      </div>
    </section>
  );
}
