"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FlipText } from "@/components/ui/FlipText";
import { FC_TECH_URL, ROUTES } from "@/constants";
import styles from "./Footer.module.css";

const FOOTER_NAV_COLUMNS = [
  {
    heading: "Club",
    links: [
      { label: "Home", href: ROUTES.HOME },
      { label: "Story & Journey", href: ROUTES.STORY },
      { label: "Founding Team", href: ROUTES.FOUNDING_TEAM },
      { label: "Squad", href: ROUTES.SQUAD },
    ],
  },
  {
    heading: "Competitions",
    links: [
      { label: "Matches", href: ROUTES.MATCHES },
      { label: "DIVUP", href: ROUTES.DIVUP },
      { label: "Season Log", href: `${ROUTES.DIVUP}#records` },
      { label: "News", href: ROUTES.NEWS },
    ],
  },
  {
    heading: "Ownership",
    links: [
      { label: "100% Fan-Owned", href: ROUTES.FAN_OWNED },
      { label: "Transparency Report", href: `${ROUTES.FAN_OWNED}#transparency-report` },
      { label: "Community", href: ROUTES.COMMUNITY },
      { label: "Join the Club", href: ROUTES.JOIN },
    ],
  },
  {
    heading: "Club Desks",
    alignEnd: true,
    links: [
      { label: "Contact", href: ROUTES.CONTACT },
      { label: "Volunteers", href: `${ROUTES.CONTACT}#volunteers` },
    ],
  },
];

const CONTACT_CHANNELS = [
  {
    id: "email",
    label: "hello@unitedfc.club",
    href: "mailto:hello@unitedfc.club",
    copyAriaLabel: "Copy club email address",
  },
  {
    id: "phone",
    label: "+91 44 2047 0110",
    href: "tel:+914420470110",
    copyAriaLabel: "Copy club phone number",
  },
];

const GROUND_ADDRESS_LINES = [
  "Chennai Grassroots Complex",
  "Touchline Ground, Sector 01",
  "Chennai 600001",
  "Tamil Nadu, India",
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "X", href: "https://x.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: ROUTES.PRIVACY },
  { label: "Terms & Conditions", href: ROUTES.TERMS },
  { label: "Cookies Policy", href: ROUTES.COOKIES },
];

const CHENNAI_TIME_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function getChennaiTimeSnapshot() {
  return CHENNAI_TIME_FORMATTER.format(new Date());
}

function getChennaiTimeServerSnapshot() {
  return "--:--";
}

function subscribeToMinuteTicks(callback) {
  let intervalId;
  const now = new Date();
  const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50;

  const timeoutId = setTimeout(() => {
    callback();
    intervalId = setInterval(callback, 60_000);
  }, msUntilNextMinute);

  return () => {
    clearTimeout(timeoutId);
    if (intervalId) {
      clearInterval(intervalId);
    }
  };
}

export function Footer() {
  const pathname = usePathname();
  const [copiedId, setCopiedId] = useState(null);
  const copyTimeoutRef = useRef(null);
  const chennaiTime = useSyncExternalStore(
    subscribeToMinuteTicks,
    getChennaiTimeSnapshot,
    getChennaiTimeServerSnapshot,
  );

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const showRecruitmentBanner =
    pathname !== ROUTES.PRIVACY &&
    pathname !== ROUTES.TERMS &&
    pathname !== ROUTES.COOKIES &&
    pathname !== ROUTES.OFFLINE;

  const handleCopy = async (id, value) => {
    try {
      if (!navigator?.clipboard?.writeText) {
        return;
      }
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch {
      // Clipboard write may fail if permission is denied.
    }
  };

  return (
    <footer className={styles.footer}>
      {/* Band 1: Full-Bleed Dark Squad Lineup Banner (Omitted on Legal & Offline Utility Pages) */}
      {showRecruitmentBanner ? (
        <div className="relative flex min-h-[28svh] w-full flex-none flex-col justify-center overflow-hidden bg-secondary">
          <Image
            src="/images/footer-lineup-banner.jpg"
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover object-[50%_38%] opacity-65"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-secondary/95 via-secondary/55 to-secondary/92"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-secondary/50 via-transparent to-primary/40"
            aria-hidden="true"
          />

          <div
            className={`${styles.container} relative z-10 flex min-h-[220px] items-center py-12 sm:min-h-[248px] sm:py-14`}
          >
            <div className="flex w-full flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-md space-y-2">
                <span className="inline-block rounded-[4px] bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-on-primary">
                  தமிழகம் • Chennai Football
                </span>
                <h2 className="font-heading text-2xl font-bold leading-[1.12] tracking-tight text-on-primary sm:text-3xl lg:text-[2.2rem]">
                  Step Into the United Squad?
                </h2>
                <p className="font-body text-xs text-accent sm:text-sm">
                  Open for players, voting members, volunteers &amp; partners.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 md:items-end md:text-right">
                <p className="font-heading text-xl font-bold leading-tight tracking-tight text-on-primary sm:text-2xl lg:text-3xl">
                  DIVUP5 Season 2026
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={ROUTES.JOIN}
                    className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-section focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                  >
                    <span>Join Club</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={ROUTES.CONTACT}
                    className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <FlipText text="Connect" accentOnHover={false} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Band 2 & Band 3: Editorial Canvas — Club Wordmark, Site Navigation & Club Metadata */}
      <div className="flex w-full flex-col justify-between bg-section pt-10 pb-10 sm:pt-12 sm:pb-12">
        <div className={`${styles.container} flex flex-col justify-between gap-8 sm:gap-10`}>
          {/* Edge-to-Edge Uppercase Club Wordmark */}
          <div className="@container w-full overflow-x-clip py-[0.06em]">
            <p
              data-footer-wordmark
              className="font-heading text-[clamp(1.35rem,6.95cqw,10.5rem)] font-bold leading-[0.88] tracking-[-0.04em] uppercase whitespace-nowrap"
            >
              <span className="text-heading">UNITED</span>{" "}
              <span className="text-primary">THAMIZHAGAM</span>{" "}
              <span className="text-heading">FC</span>
            </p>
          </div>

          {/* Site Navigations Row Aligned on Same 4-Column Axis */}
          <nav
            aria-label="Footer site navigation"
            className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-[1.3fr_1.2fr_1.05fr_0.7fr] lg:gap-6"
          >
            {FOOTER_NAV_COLUMNS.map((column) => (
              <div
                key={column.heading}
                className={`flex flex-col gap-2.5 ${column.alignEnd ? "lg:items-end lg:text-right" : ""}`.trim()}
              >
                <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  {column.heading}
                </p>
                <ul
                  className={`flex flex-col gap-1.5 ${column.alignEnd ? "lg:items-end" : ""}`.trim()}
                >
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={`group inline-flex rounded-sm font-subheading text-xs font-semibold uppercase tracking-[0.12em] text-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${styles.footerLinkUnderline}`}
                      >
                        <FlipText text={item.label} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* 4-Column Metadata Row (Contact, Club Clock, Ground Address, Socials) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1.05fr_0.7fr] lg:gap-6">
            <div className="flex flex-col items-start gap-2">
              {CONTACT_CHANNELS.map((channel) => {
                const isCopied = copiedId === channel.id;
                return (
                  <div key={channel.id} className="inline-flex items-center gap-2">
                    <a
                      href={channel.href}
                      className={`group inline-flex rounded-sm font-body text-sm font-medium text-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${styles.footerLinkUnderline}`}
                    >
                      <FlipText text={channel.label} />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(channel.id, channel.label)}
                      aria-label={isCopied ? `${channel.label} copied` : channel.copyAriaLabel}
                      title={isCopied ? "Copied" : "Copy"}
                      className="inline-flex cursor-pointer items-center justify-center rounded-sm p-1 text-primary/80 transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {isCopied ? (
                        <Check size={13} className="text-primary" aria-hidden="true" />
                      ) : (
                        <Copy size={13} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-1">
              <p className="font-body text-xs text-text">Club local time</p>
              <p className="font-heading text-sm font-semibold text-primary tabular-nums">
                <span>{chennaiTime}</span>{" "}
                <span className="font-body font-normal text-heading/80">Chennai (IST)</span>
              </p>
            </div>

            <address className="font-body text-xs leading-relaxed text-heading/85 not-italic sm:text-sm sm:leading-relaxed">
              {GROUND_ADDRESS_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <nav
              aria-label="Club social channels"
              className="flex flex-col items-start gap-2 lg:items-end lg:text-right"
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex rounded-sm font-body text-sm font-medium text-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${styles.footerLinkUnderline}`}
                >
                  <FlipText text={social.label} />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Band 4: Tonal Legal Floor */}
      <div className="w-full bg-surface py-5 sm:py-6">
        <div className={styles.container}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1.05fr_0.7fr] lg:items-center lg:gap-6">
            <p className="font-body text-xs text-text">
              &copy; 2026{" "}
              <Link
                href={FC_TECH_URL}
                className={`group inline-flex rounded-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${styles.footerLinkUnderline}`}
              >
                <FlipText text="FC Technologies" accentOnHover={false} />
              </Link>{" "}
              &mdash; All rights reserved.
            </p>
            {LEGAL_LINKS.map((item, index) => (
              <div
                key={item.href}
                className={index === LEGAL_LINKS.length - 1 ? "lg:text-right" : undefined}
              >
                <Link
                  href={item.href}
                  className={`group inline-flex rounded-sm font-body text-xs font-medium text-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${styles.footerLinkUnderline}`}
                >
                  <FlipText text={item.label} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
