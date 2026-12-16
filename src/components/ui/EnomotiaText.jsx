import { ENOMOTIA_URL } from "@/constants";

const ENOMOTIA_SPLIT_REGEX = /(\bENOMOTIA\b)/gi;
const ENOMOTIA_EXACT_REGEX = /^ENOMOTIA$/i;

/**
 * Splits prose containing the ENOMOTIA brand name and wraps each mention in an
 * external link redirecting to the official Enomotia website.
 */
export function EnomotiaText({ text, inverted = false, linkClassName }) {
  if (typeof text !== "string" || !text) {
    return null;
  }

  const resolvedLinkClassName =
    linkClassName ??
    (inverted
      ? "font-semibold text-accent underline decoration-accent/65 underline-offset-4 transition-opacity hover:opacity-80 focus:outline-none"
      : "font-semibold text-primary underline decoration-primary/45 underline-offset-4 transition-opacity hover:opacity-80 focus:outline-none");

  const parts = text.split(ENOMOTIA_SPLIT_REGEX);

  return parts.map((part, index) => {
    if (ENOMOTIA_EXACT_REGEX.test(part)) {
      return (
        <a
          key={`enomotia-${index}`}
          href={ENOMOTIA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={resolvedLinkClassName}
        >
          {part}
        </a>
      );
    }

    return part;
  });
}
