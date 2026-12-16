import { QUOTE_DATA } from "@/data/home";
import styles from "./HomeSections.module.css";

export function QuoteBannerSection() {
  return (
    <section aria-label={QUOTE_DATA.eyebrow} className="w-full bg-primary">
      <div className={`${styles.container} py-20 md:py-28`}>
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-accent">
            {QUOTE_DATA.eyebrow}
          </p>

          <blockquote className="mt-6 font-heading text-2xl font-extrabold leading-[1.15] tracking-tight text-on-primary sm:text-4xl lg:text-[2.75rem]">
            &ldquo;{QUOTE_DATA.quote}&rdquo;
          </blockquote>

          <p className="mt-6 font-accent text-xl tracking-wide text-accent sm:text-2xl">
            {QUOTE_DATA.attribution}
          </p>
        </div>
      </div>
    </section>
  );
}
