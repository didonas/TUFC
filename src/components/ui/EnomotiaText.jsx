import Link from "next/link";
import { FC_TECH_URL } from "@/constants";

const FC_TECH_SPLIT_REGEX = /(\bFC Technologies\b)/gi;
const FC_TECH_EXACT_REGEX = /^FC Technologies$/i;

/**
 * Highlights mentions of FC Technologies inside club prose and links cleanly
 * to the club's Founding Team & Technical Alliance page.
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

  const parts = text.split(FC_TECH_SPLIT_REGEX);

  return parts.map((part, index) => {
    if (FC_TECH_EXACT_REGEX.test(part)) {
      return (
        <Link key={`fc-tech-${index}`} href={FC_TECH_URL} className={resolvedLinkClassName}>
          {part}
        </Link>
      );
    }

    return part;
  });
}
