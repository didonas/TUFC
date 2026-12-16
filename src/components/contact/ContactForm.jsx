"use client";

import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CONTACT_DATA } from "@/data/contact";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ContactForm({ defaultTrack = CONTACT_DATA.tracks[0] }) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState(defaultTrack);
  const [selectedMembership, setSelectedMembership] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const nameInputRef = useRef(null);

  const activeDesk =
    CONTACT_DATA.desks.items.find((item) => item.routeValue === track) ??
    CONTACT_DATA.desks.items[0];

  useEffect(() => {
    const handleTrackSelect = (event) => {
      const nextTrack = event.detail?.track;
      if (!nextTrack) {
        return;
      }
      setSubmitted(false);
      setTrack(nextTrack);
    };

    const handleMembershipSelect = (event) => {
      const detail = event.detail;
      if (!detail?.name) {
        return;
      }

      setSubmitted(false);
      setTrack("Membership");
      window.dispatchEvent(
        new CustomEvent("unitedfc:track-changed", {
          detail: { track: "Membership" },
        }),
      );
      setSelectedMembership({
        name: detail.name,
        priceLabel: detail.priceLabel,
      });
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `I would like to register provisional interest for the ${detail.name} tier (${detail.priceLabel}).`,
      );

      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
    };

    window.addEventListener("unitedfc:select-track", handleTrackSelect);
    window.addEventListener("unitedfc:select-membership", handleMembershipSelect);
    return () => {
      window.removeEventListener("unitedfc:select-track", handleTrackSelect);
      window.removeEventListener("unitedfc:select-membership", handleMembershipSelect);
    };
  }, []);

  useEffect(() => {
    if (!dropdownOpen) {
      return undefined;
    }

    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        event.target instanceof Node &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setError("Drop at least a quick 10-character message so we know what you need.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[6px] bg-background p-6 sm:p-8">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary">
          <Check size={18} aria-hidden="true" />
        </div>
        <p className="mt-5 font-subheading text-xs font-bold uppercase tracking-[0.2em] text-primary">
          DISPATCH LOGGED
        </p>
        <h3 className="mt-2 font-subheading text-2xl font-bold text-heading sm:text-3xl">
          Received, {name.trim()}. Respect.
        </h3>
        <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-text sm:text-base">
          Your <span className="font-semibold text-heading">{track}</span>
          {selectedMembership && track === "Membership" ? (
            <span className="font-semibold text-primary"> ({selectedMembership.name})</span>
          ) : null}{" "}
          note has been queued for our role-based {track.toLowerCase()} desk ({activeDesk?.email})
          with reply contact {email.trim()}.
        </p>

        {activeDesk ? (
          <div className="mt-5 rounded-[6px] bg-section px-4 py-3">
            <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
              Desk Target &amp; SLA
            </p>
            <p className="mt-1 font-body text-xs font-semibold text-heading">
              {activeDesk.deskName} &bull; {activeDesk.sla}
            </p>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setMessage("");
            setSelectedMembership(null);
            setError("");
          }}
          className="mt-7 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Send Another Note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-[6px] bg-background p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-6">
        <div>
          <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-heading">
            Direct Dispatch Form
          </p>
          {activeDesk ? (
            <p className="mt-1 font-body text-xs font-medium text-primary">{activeDesk.email}</p>
          ) : null}
        </div>
        <p className="rounded-[6px] bg-section px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
          SLA &bull; {activeDesk?.sla ?? "24–48 HRS"}
        </p>
      </div>

      <div className="space-y-5">
        {/* Custom Dedicated UI-Flowing Track Selector */}
        <div ref={dropdownRef} className="relative">
          <label
            id="contact-track-label"
            className="block font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
          >
            Inquiry Track
          </label>
          <button
            type="button"
            id="contact-track"
            aria-labelledby="contact-track-label contact-track-value"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((prev) => !prev)}
            onKeyDown={(event) => {
              const tracks = CONTACT_DATA.tracks;
              const currentIdx = tracks.indexOf(track);
              if (event.key === "ArrowDown") {
                event.preventDefault();
                const next = tracks[(currentIdx + 1) % tracks.length];
                setTrack(next);
                window.dispatchEvent(new CustomEvent("unitedfc:track-changed", { detail: { track: next } }));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                const next = tracks[(currentIdx - 1 + tracks.length) % tracks.length];
                setTrack(next);
                window.dispatchEvent(new CustomEvent("unitedfc:track-changed", { detail: { track: next } }));
              }
            }}
            className={`mt-2 flex w-full cursor-pointer items-center justify-between rounded-[6px] px-4 py-3 text-left font-body text-sm text-heading transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              dropdownOpen ? "bg-surface/75" : "bg-section hover:bg-surface/60"
            }`}
          >
            <span id="contact-track-value">{track}</span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`shrink-0 text-primary transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {dropdownOpen ? (
              <motion.ul
                role="listbox"
                aria-labelledby="contact-track-label"
                initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 top-full z-30 mt-1.5 rounded-[6px] bg-background py-1 shadow-[0_20px_50px_rgba(34,30,30,0.16)]"
              >
                {CONTACT_DATA.tracks.map((option) => {
                  const selected = option === track;
                  return (
                    <li key={option} role="option" aria-selected={selected}>
                      <button
                        type="button"
                        onClick={() => {
                          setTrack(option);
                          setDropdownOpen(false);
                          window.dispatchEvent(
                            new CustomEvent("unitedfc:track-changed", {
                              detail: { track: option },
                            }),
                          );
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left font-body text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
                          selected
                            ? "bg-surface font-semibold text-primary"
                            : "text-heading hover:bg-section hover:text-heading"
                        }`}
                      >
                        <span>{option}</span>
                        {selected ? (
                          <Check size={14} className="shrink-0 text-primary" aria-hidden="true" />
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
            >
              Your Name
            </label>
            <input
              ref={nameInputRef}
              id="contact-name"
              type="text"
              value={name}
              aria-invalid={Boolean(error && name.trim().length < 2)}
              onChange={(event) => setName(event.target.value)}
              placeholder="Full Name"
              className="mt-2 w-full rounded-[6px] bg-section px-4 py-3 font-body text-sm text-heading placeholder:text-text/80 transition-colors focus:bg-surface/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              aria-invalid={Boolean(error && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@domain.com"
              className="mt-2 w-full rounded-[6px] bg-section px-4 py-3 font-body text-sm text-heading placeholder:text-text/80 transition-colors focus:bg-surface/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
          </div>
        </div>

        {selectedMembership && track === "Membership" ? (
          <div className="flex items-center justify-between gap-4 rounded-[6px] bg-section px-4 py-3">
            <div>
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Selected Membership Tier
              </p>
              <p className="mt-0.5 font-body text-sm font-semibold text-heading">
                {selectedMembership.name} &mdash; {selectedMembership.priceLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedMembership(null)}
              className="cursor-pointer rounded-sm font-subheading text-xs font-semibold uppercase tracking-[0.14em] text-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Clear
            </button>
          </div>
        ) : null}

        <div>
          <label
            htmlFor="contact-message"
            className="block font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
          >
            Details
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            aria-invalid={Boolean(error && message.trim().length < 10)}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Tell us your position, volunteer track, fixture dates, or partnership brief..."
            className="mt-2 w-full resize-none rounded-[6px] bg-section px-4 py-3 font-body text-sm text-heading placeholder:text-text/80 transition-colors focus:bg-surface/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </div>

        {error ? (
          <p role="alert" className="font-body text-xs font-semibold text-primary">
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-primary px-8 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm"
          >
            <span>Submit</span>
            <ArrowRight size={15} className="text-accent" aria-hidden="true" />
          </button>

          <p className="font-body text-xs text-text">
            {activeDesk?.routingNote ?? "Routed directly to club front-office operations."}
          </p>
        </div>
      </div>
    </form>
  );
}
