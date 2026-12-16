const SURFACE_CLASSES = {
  background: "bg-background",
  section: "bg-section",
  surface: "bg-surface",
  primary: "bg-primary",
};

export function DivupSectionHeader({ eyebrow, title, subtitle, inverted = false }) {
  return (
    <div className="max-w-3xl">
      <p
        className={`font-subheading text-xs font-bold uppercase tracking-[0.22em] ${
          inverted ? "text-accent" : "text-primary"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl ${
          inverted ? "text-on-primary" : "text-heading"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 max-w-2xl font-body text-base leading-relaxed sm:text-lg ${
            inverted ? "text-on-primary/85" : "text-text"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function DivupLedgerNote({ label, text, inverted = false, tone }) {
  const resolvedTone = tone ?? (inverted ? "primary" : "background");
  const isPrimarySurface = resolvedTone === "primary";
  const surfaceClass = SURFACE_CLASSES[resolvedTone] ?? SURFACE_CLASSES.background;

  return (
    <div className={`rounded-[6px] p-6 ${surfaceClass}`}>
      <p
        className={`font-subheading text-xs font-bold uppercase tracking-[0.2em] ${
          isPrimarySurface ? "text-accent" : "text-primary"
        }`}
      >
        {label}
      </p>
      <p
        className={`mt-2 max-w-3xl font-body text-sm leading-relaxed sm:text-base ${
          isPrimarySurface ? "text-on-primary/90" : "text-heading/85"
        }`}
      >
        {text}
      </p>
    </div>
  );
}

export function DivupNumberedCard({
  number,
  title,
  description,
  tone = "background",
  layout = "stacked",
}) {
  const isPrimarySurface = tone === "primary";
  const surfaceClass = SURFACE_CLASSES[tone] ?? SURFACE_CLASSES.background;
  const numberClass = `font-sports text-3xl leading-none tracking-wider ${
    isPrimarySurface ? "text-accent" : "text-primary"
  }`;
  const titleClass = `font-subheading text-xl font-bold ${
    isPrimarySurface ? "text-on-primary" : "text-heading"
  }`;

  if (layout === "inline") {
    return (
      <div className={`rounded-[6px] p-6 sm:p-7 ${surfaceClass}`}>
        <div className="grid grid-cols-[2.75rem_1fr] items-baseline gap-4">
          <span className={numberClass}>{number}</span>
          <div>
            <h3 className={`${titleClass} sm:text-2xl`}>{title}</h3>
            <p
              className={`mt-2 font-body text-sm leading-relaxed sm:text-base ${
                isPrimarySurface ? "text-on-primary/85" : "text-text"
              }`}
            >
              {description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-[6px] p-6 sm:p-7 ${surfaceClass}`}>
      <span className={numberClass}>{number}</span>
      <h3 className={`mt-2.5 ${titleClass}`}>{title}</h3>
      <p
        className={`mt-2 font-body text-sm leading-relaxed ${
          isPrimarySurface ? "text-on-primary/85" : "text-text"
        }`}
      >
        {description}
      </p>
    </div>
  );
}
