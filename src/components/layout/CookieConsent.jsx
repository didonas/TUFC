"use client";

import { ChevronDown, ChevronUp, Cookie, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ROUTES } from "@/constants";
import { COOKIE_BANNER_DATA, COOKIE_CONSENT_EVENT, COOKIE_CONSENT_STORAGE_KEY } from "@/data/legal";

const DEFAULT_PREFERENCES = {
  essential: true,
  preferences: true,
  analytics: true,
};

function readStoredConsent() {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const saved = readStoredConsent();
      if (!saved) {
        setVisible(true);
        return;
      }
      setPreferences({
        essential: true,
        preferences: Boolean(saved.preferences),
        analytics: Boolean(saved.analytics),
      });
    });

    const handleReopen = () => {
      const saved = readStoredConsent();
      if (saved) {
        setPreferences({
          essential: true,
          preferences: Boolean(saved.preferences),
          analytics: Boolean(saved.analytics),
        });
      }
      setExpanded(true);
      setVisible(true);
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, handleReopen);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener(COOKIE_CONSENT_EVENT, handleReopen);
    };
  }, []);

  const persistChoice = (choice) => {
    const payload = {
      essential: true,
      preferences: Boolean(choice.preferences),
      analytics: Boolean(choice.analytics),
      updatedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in private sessions.
    }

    setPreferences(payload);
    setVisible(false);
    setExpanded(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <aside
      aria-label="Cookie preferences notice"
      className="fixed bottom-4 right-4 z-[260] w-[calc(100vw-2rem)] max-w-[400px] rounded-[6px] bg-section p-5 shadow-[0_24px_60px_rgba(34,30,30,0.18)] sm:bottom-6 sm:right-6 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <Cookie size={14} className="shrink-0 text-primary" aria-hidden="true" />
          <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
            {COOKIE_BANNER_DATA.eyebrow}
          </p>
        </div>

        <button
          type="button"
          onClick={() => persistChoice({ preferences: false, analytics: false })}
          aria-label="Dismiss with essential cookies only"
          className="cursor-pointer rounded-sm p-1 text-text transition-colors hover:text-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      <h3 className="mt-2.5 font-subheading text-lg font-bold leading-snug text-heading">
        {COOKIE_BANNER_DATA.title}
      </h3>
      <p className="mt-1.5 font-body text-xs leading-relaxed text-text">
        {COOKIE_BANNER_DATA.description}
      </p>

      {expanded ? (
        <div className="mt-4 space-y-2 pt-2">
          {COOKIE_BANNER_DATA.categories.map((category) => {
            const active = category.locked ? true : Boolean(preferences[category.id]);

            return (
              <div key={category.id} className="flex items-start justify-between gap-4 py-3">
                <div>
                  <p className="font-subheading text-xs font-bold uppercase tracking-[0.08em] text-heading">
                    {category.title}
                  </p>
                  <p className="mt-0.5 font-body text-[11px] leading-snug text-text">
                    {category.description}
                  </p>
                </div>

                {category.locked ? (
                  <span className="shrink-0 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    Required
                  </span>
                ) : (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={active}
                    aria-label={`Toggle ${category.title}`}
                    onClick={() =>
                      setPreferences((prev) => ({
                        ...prev,
                        [category.id]: !prev[category.id],
                      }))
                    }
                    className={`relative mt-0.5 inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      active ? "bg-primary" : "bg-surface"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 rounded-full transition-transform ${
                        active ? "translate-x-[18px] bg-on-primary" : "translate-x-1 bg-heading"
                      }`}
                    />
                  </button>
                )}
              </div>
            );
          })}

          <div className="pt-3">
            <Link
              href={ROUTES.COOKIES}
              onClick={() => setVisible(false)}
              className="font-subheading text-[11px] font-semibold text-primary transition-opacity hover:opacity-80"
            >
              {COOKIE_BANNER_DATA.policyLabel} &rarr;
            </Link>
          </div>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-2 pt-2">
        <button
          type="button"
          onClick={() =>
            persistChoice(expanded ? preferences : { preferences: true, analytics: true })
          }
          className="flex-1 cursor-pointer rounded-[6px] bg-primary px-3.5 py-2.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {expanded ? COOKIE_BANNER_DATA.saveLabel : COOKIE_BANNER_DATA.acceptLabel}
        </button>

        <button
          type="button"
          onClick={() => persistChoice({ preferences: false, analytics: false })}
          className="flex-1 cursor-pointer rounded-[6px] bg-surface px-3.5 py-2.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {COOKIE_BANNER_DATA.rejectLabel}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] px-2.5 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>{expanded ? COOKIE_BANNER_DATA.lessLabel : COOKIE_BANNER_DATA.moreLabel}</span>
          {expanded ? (
            <ChevronUp size={13} aria-hidden="true" />
          ) : (
            <ChevronDown size={13} aria-hidden="true" />
          )}
        </button>
      </div>
    </aside>
  );
}
