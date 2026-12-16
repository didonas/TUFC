import { ShieldCheck } from "lucide-react";
import { ENOMOTIA_URL } from "@/constants";
import { FOOTBALL_SPONSORS } from "@/data/home";
import styles from "./HomeSections.module.css";

function SponsorLogoMark({ name }) {
  if (name === "ENOMOTIA") {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="56 96 368 272"
        className="h-7 w-9 shrink-0 sm:h-8 sm:w-10"
        fill="none"
      >
        <path
          d="M151 208H181V134H334L364 104H178.947C171.488 103.888 164.303 106.807 159.035 112.09C153.767 117.372 150.868 124.565 151 132.024V208Z"
          className="fill-heading"
        />
        <path
          d="M151 256H181V330H334L364 360H178.947C171.488 360.112 164.303 357.193 159.035 351.91C153.767 346.628 150.868 339.435 151 331.976V256Z"
          className="fill-heading"
        />
        <circle cx="87" cy="231.8" r="24.5" className="fill-heading" />
        <circle cx="392.1" cy="231.8" r="24.5" className="fill-primary" />
        <path
          d="M129 231.8H351"
          className="stroke-primary"
          strokeWidth="12"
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

          if (sponsor.name === "ENOMOTIA") {
            return (
              <a
                key={`${sponsor.name}-${index}`}
                href={ENOMOTIA_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit ENOMOTIA website"
                className={`${styles.sponsorItem} rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary`}
              >
                {content}
              </a>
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

      <div className="mx-auto mt-6 w-[92%] md:w-[76%]">
        <div className="overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <SponsorTrack items={allSponsors} />
        </div>
      </div>
    </section>
  );
}
