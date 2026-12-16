import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/constants";

export const metadata = {
  title: "404 — Page Not Found",
  description: "The requested United Thamizhagam FC page could not be found.",
};

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[calc(100svh-var(--navbar-height))] items-center bg-background">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)] py-20">
        <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
          STATUS 404 • PAGE NOT FOUND
        </p>

        <h1 className="mt-4 font-heading text-[clamp(3.25rem,9vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight text-heading">
          WAY OFFSIDE.
        </h1>

        <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-text sm:text-lg">
          That route ran ahead of the backline — no page exists at this address. Return to active
          club coverage below.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm"
          >
            <span>Back to Home</span>
            <ArrowRight size={15} className="text-accent" aria-hidden="true" />
          </Link>

          <Link
            href={ROUTES.DIVUP}
            className="rounded-sm font-subheading text-sm font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            View DIVUP →
          </Link>
        </div>
      </div>
    </main>
  );
}
