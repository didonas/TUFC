"use client";

import Image from "next/image";
import Link from "next/link";
import { SQUAD_DATA } from "@/data/clubPages";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const PORTRAIT_EDGE_MASK_STYLE = {
  maskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  WebkitMaskComposite: "source-in",
};

export function SquadPngShowcase() {
  const { showcase } = SQUAD_DATA;
  const players = showcase?.players ?? [];
  const prefersReducedMotion = useReducedMotion();

  if (!showcase || players.length === 0) {
    return null;
  }

  return (
    <section
      id="squad-png-showcase"
      aria-labelledby="squad-png-showcase-heading"
      className="scroll-mt-24 overflow-x-clip bg-background py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Gallery Header */}
        <div className="max-w-3xl">
          <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
            {showcase.eyebrow}
          </p>
          <h2
            id="squad-png-showcase-heading"
            className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl"
          >
            {showcase.title}
          </h2>
          <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-base">
            {showcase.subtitle}
          </p>
        </div>

        {/* 16-Player Gradient-Edge PNG Cutout Grid — Minimal Captions */}
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {players.map((player) => (
            <Link
              key={player.id}
              href={`/squad/${player.id}`}
              aria-label={`View ${player.fullName}, #${player.number}, ${player.role}`}
              className={cn(
                "group flex w-full flex-col items-center text-center focus:outline-none",
                !prefersReducedMotion &&
                  "transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:-translate-y-1",
              )}
            >
              <div className="relative aspect-[4/5] w-full shrink-0">
                <div
                  className={cn(
                    "absolute inset-x-2 bottom-0 top-3 origin-bottom",
                    !prefersReducedMotion &&
                      "transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04]",
                  )}
                  style={PORTRAIT_EDGE_MASK_STYLE}
                >
                  {player.image ? (
                    <Image
                      src={player.image}
                      alt={`${player.fullName} — #${player.number} ${player.role}`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 44vw, (max-width: 1024px) 28vw, 22vw"
                      className="object-contain object-bottom"
                    />
                  ) : null}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-baseline justify-center gap-x-2 gap-y-0.5">
                <span className="font-sports text-xl leading-none tracking-wider text-primary sm:text-2xl">
                  #{player.number}
                </span>
                <span className="font-subheading text-base font-extrabold leading-tight tracking-tight text-heading transition-colors group-hover:text-primary group-focus-visible:text-primary sm:text-lg">
                  {player.fullName}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
