import { FirstSectionFadeUp, SectionTransitionPair } from "./SectionTransition";

export function PageScaffoldPair({ eyebrow, title, subtitle, secondHeading, secondDescription }) {
  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <section className="flex h-[100svh] items-center bg-background pt-[var(--navbar-height)]">
            <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)] py-[var(--section-padding-y)]">
              <FirstSectionFadeUp>
                <p className="font-subheading text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                  {eyebrow}
                </p>
                <h1 className="mt-4 font-heading text-[var(--hero-title-size)] font-extrabold uppercase leading-[0.94] tracking-tight text-heading">
                  {title}
                </h1>
                <p className="mt-5 max-w-2xl font-body text-[var(--body-size)] text-text">
                  {subtitle}
                </p>
              </FirstSectionFadeUp>
            </div>
          </section>
        }
        secondSection={
          <section className="min-h-[65svh] bg-transparent">
            <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)] py-[var(--section-padding-y)]">
              <h2 className="font-heading text-[var(--section-title-size)] font-bold text-heading">
                {secondHeading}
              </h2>
              <p className="mt-4 max-w-2xl font-body text-[var(--body-size)] text-text">
                {secondDescription}
              </p>
            </div>
          </section>
        }
      />
    </main>
  );
}
