/**
 * Character-staggered vertical flip text triggered on parent `.group` hover.
 */
export function FlipText({ text, accentOnHover = true }) {
  const letters = text.split("");

  return (
    <>
      <span
        className="relative inline-block overflow-hidden whitespace-nowrap leading-[1.15]"
        aria-hidden="true"
      >
        <span className="flex">
          {letters.map((letter, index) => (
            <span
              key={`primary-${index}`}
              className="inline-block transition-transform duration-300 ease-in-out group-hover:-translate-y-[110%] group-focus-visible:-translate-y-[110%] motion-reduce:transform-none motion-reduce:transition-none"
              style={{ transitionDelay: `${index * 25}ms` }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </span>

        <span className={`absolute inset-0 flex ${accentOnHover ? "text-primary" : ""}`.trim()}>
          {letters.map((letter, index) => (
            <span
              key={`flip-${index}`}
              className="inline-block translate-y-[110%] transition-transform duration-300 ease-in-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:hidden"
              style={{ transitionDelay: `${index * 25}ms` }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </span>
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}
