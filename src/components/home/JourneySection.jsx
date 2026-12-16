import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JOURNEY_DATA } from "@/data/home";
import styles from "./HomeSections.module.css";

export function JourneySection() {
  return (
    <section className="bg-background">
      <div
        className={`${styles.container} ${styles.sectionSpace} grid grid-cols-1 items-center gap-10 lg:grid-cols-12`}
      >
        <div className="lg:col-span-5">
          <p className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-primary">
            {JOURNEY_DATA.eyebrow}
          </p>

          <h2 className={`mt-4 font-heading font-bold text-heading ${styles.sectionTitle}`}>
            {JOURNEY_DATA.titleLines[0]}
            <br />
            {JOURNEY_DATA.titleLines[1]}
          </h2>

          <p className={`mt-4 font-body text-text ${styles.bodyText}`}>
            {JOURNEY_DATA.description}
          </p>

          <div className="mt-7">
            <Link
              href={JOURNEY_DATA.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-subheading text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{JOURNEY_DATA.ctaLabel}</span>
              <ArrowRight size={15} className="text-accent" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className={`${styles.angledFrame} aspect-video w-full rounded-[6px]`}>
            <Image
              src={JOURNEY_DATA.image}
              alt={JOURNEY_DATA.imageAlt}
              fill
              sizes="(max-width: 1024px) 92vw, 56vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
