"use client";

import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Film, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getLifelineEventEffect,
  getLifelineEventImage,
  getLifelineEventKey,
  LifelineEventText,
} from "./lifeline-event";
import { useLifelineFireworks } from "./lifeline-fireworks";
import { LifelineLightbox } from "./lifeline-lightbox";
import { aggregateLifelinePeople, LifelinePeople } from "./lifeline-people";
import { LifelinePhotoCard } from "./lifeline-photos";
import { getMarkerHeight, hasMarkerContent } from "./lifeline-utils";
import { useLifelineIntro } from "./use-lifeline-intro";
import { useLifelineVerticalScroll } from "./use-lifeline-vertical-scroll";

const GRID_CLASS = "grid grid-cols-[2.5rem_1rem_1fr] gap-x-3";
const RAIL_LEFT = "calc(2.5rem + 0.75rem + 0.5rem)";
const MAX_ARMED_ENTRIES = 80;

function deterministicVerticalTilt(index, total) {
  const sign = total > 1 ? (index % 2 === 0 ? -1 : 1) : index % 2 === 0 ? 1 : -1;
  return sign * (2.4 + ((index * 1.37) % 3));
}

function RailTick() {
  return (
    <span
      aria-hidden="true"
      className="block h-px w-[10px] bg-divider transition-colors duration-300"
    />
  );
}

function LifelineVerticalEvent({ event }) {
  const fireworks = useLifelineFireworks();
  const image = getLifelineEventImage(event);
  const effect = getLifelineEventEffect(event);
  const textRef = useRef(null);
  const aspectRef = useRef(3 / 4);
  const [lightboxStart, setLightboxStart] = useState(null);

  const measureText = useCallback(() => {
    const el = textRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const w = 96;
    return {
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      w,
      h: w * aspectRef.current,
    };
  }, []);

  const openMedia = () => {
    if (!image || lightboxStart) return;
    const probe = new window.Image();
    probe.src = image.src;
    const open = () => {
      if (probe.naturalWidth > 0) {
        aspectRef.current = probe.naturalHeight / probe.naturalWidth;
      }
      setLightboxStart(measureText());
    };
    if (probe.complete) {
      open();
    } else {
      probe.onload = open;
      probe.onerror = open;
    }
  };

  return (
    <>
      <p
        ref={textRef}
        className={cn(
          "max-w-[18rem] text-left text-[14px] leading-[1.55] tracking-[-0.01em] text-text",
          (image || effect) && "cursor-pointer",
        )}
        onClick={
          image ? openMedia : effect && fireworks ? () => fireworks.launch(effect) : undefined
        }
      >
        <LifelineEventText event={event} />
        {image && (
          <span className="whitespace-nowrap">
            {" "}
            {image.video ? (
              <Film
                className="ml-0.5 inline-block h-3 w-3 -translate-y-px text-primary/75 transition-colors duration-300"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            ) : (
              <ImageIcon
                className="ml-0.5 inline-block h-3 w-3 -translate-y-px text-primary/75 transition-colors duration-300"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            )}
          </span>
        )}
      </p>
      {lightboxStart && image && (
        <LifelineLightbox
          photo={image}
          rotate={0}
          start={lightboxStart}
          getHome={measureText}
          onClosed={() => setLightboxStart(null)}
        />
      )}
    </>
  );
}

const LifelineVerticalEntry = forwardRef(function LifelineVerticalEntry(
  {
    marker,
    birthYear,
    animateIntro = false,
    introDelay = 0,
    introDuration = 420,
    revealPending = false,
  },
  ref,
) {
  const age = marker.age ?? marker.year - birthYear;
  const people = aggregateLifelinePeople(marker);
  const photos = marker.photos ?? [];
  const hasContent = hasMarkerContent(marker) || photos.length > 0;

  return (
    <li
      ref={ref}
      className={hasContent ? "pb-10" : "pb-3"}
      aria-label={marker.label ?? `${marker.year}`}
    >
      <div
        className={cn(animateIntro && "lifeline-marker-intro", revealPending && "opacity-0")}
        style={{
          animationDelay: animateIntro ? `${introDelay}ms` : undefined,
          ...(animateIntro
            ? {
                "--lifeline-marker-fade-ms": `${introDuration}ms`,
              }
            : {}),
        }}
      >
        <div className={`${GRID_CLASS} items-center`}>
          <p className="text-right text-[11px] font-medium leading-4 tabular-nums text-primary/80 transition-colors duration-300">
            {age}
          </p>

          <div className="flex items-center justify-center">
            <RailTick />
          </div>

          <p className="whitespace-nowrap text-[15px] font-medium leading-5 tabular-nums text-heading transition-colors duration-300">
            {marker.label ?? marker.year}
          </p>
        </div>

        {hasContent && (
          <div className={`${GRID_CLASS} mt-6`}>
            <div aria-hidden="true" />
            <div aria-hidden="true" />
            <div className="min-w-0 text-text transition-colors duration-300">
              {marker.badges && marker.badges.length > 0 && (
                <div className="mb-3 flex items-center justify-start gap-2">
                  {marker.badges.map((badge) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={badge.src}
                      src={badge.src}
                      alt={badge.alt}
                      className="h-6 w-6 object-contain opacity-80"
                    />
                  ))}
                </div>
              )}

              {marker.events.length > 0 && (
                <div className="space-y-4">
                  {marker.events.map((event, index) => (
                    <LifelineVerticalEvent key={getLifelineEventKey(event, index)} event={event} />
                  ))}
                </div>
              )}

              {photos.length > 0 && (
                <div className="mt-6 flex flex-wrap items-start">
                  {photos.map((photo, index) => (
                    <LifelinePhotoCard
                      key={`${photo.src}-${index}`}
                      photo={photo}
                      rotate={photo.rotate ?? deterministicVerticalTilt(index, photos.length)}
                      width={160}
                      className={cn("relative", index > 0 && "-ml-8 mt-6")}
                    />
                  ))}
                </div>
              )}

              {people.length > 0 && (
                <div className="mt-6 pt-5 transition-colors duration-300">
                  <LifelinePeople people={people} allowWrap />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </li>
  );
});

export function LifelineVertical({ markers, birthYear, title = "Lifeline", mode = "auto" }) {
  const isEmbed = mode === "embed";
  const heights = useMemo(
    () => markers.map((marker, index) => getMarkerHeight(marker, markers[index + 1]?.year)),
    [markers],
  );

  const intro = useLifelineIntro(heights);
  const isIntroAnimating = intro.shouldPlay && intro.isPlaying;

  useEffect(() => {
    const sources = [];
    for (const marker of markers) {
      for (const event of marker.events) {
        const image = getLifelineEventImage(event);
        if (image) sources.push(image.src);
      }
    }
    if (sources.length === 0) return;

    const warm = () => {
      sources.forEach((src) => {
        const image = new window.Image();
        image.src = src;
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(warm);
      return () => window.cancelIdleCallback(handle);
    }
    const timeout = window.setTimeout(warm, 2000);
    return () => window.clearTimeout(timeout);
  }, [markers]);

  const { sectionRef, setEntryRef, isLayoutReady } = useLifelineVerticalScroll(markers.length, {
    isEmbed,
    introLocked: isIntroAnimating,
    introAnimating: isIntroAnimating,
    introSkipped: !intro.shouldPlay || isEmbed,
    introRailMs: intro.railDuration,
    introGetTrackProgress: intro.getTrackProgressAtTime,
    onIntroScrollStart: intro.startIntroTimer,
    onIntroSettleComplete: intro.completeIntro,
  });

  const showIntro = isIntroAnimating && isLayoutReady && !isEmbed;
  const revealOnScroll = markers.length > MAX_ARMED_ENTRIES;
  const animateEntries = showIntro && !revealOnScroll;

  useEffect(() => {
    if (!showIntro || !revealOnScroll) return;
    const section = sectionRef.current;
    const ol = section?.querySelector("ol");
    if (!section || !ol) return;

    const entries = Array.from(ol.children);
    const targets = entries.map((li) => li.firstElementChild);

    const onAnimationEnd = (event) => {
      if (event.animationName !== "lifeline-marker-in") return;
      event.target.classList.remove("lifeline-marker-intro");
    };
    section.addEventListener("animationend", onAnimationEnd);

    let next = 0;
    let frame = 0;
    const tick = () => {
      const progress = parseFloat(
        section.style.getPropertyValue("--lifeline-intro-progress") || "0",
      );
      const tip = progress * ol.offsetHeight;

      while (next < entries.length && entries[next].offsetTop <= tip) {
        const el = targets[next];
        if (el) {
          el.classList.remove("opacity-0");
          el.classList.add("lifeline-marker-intro");
        }
        next++;
      }

      if (next < entries.length) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("animationend", onAnimationEnd);
      targets.forEach((el) => {
        el?.classList.remove("opacity-0", "lifeline-marker-intro");
      });
    };
  }, [showIntro, revealOnScroll, sectionRef]);

  const introStyle = {
    "--lifeline-labels-ms": `${intro.labelsDuration}ms`,
    "--lifeline-rail-ms": `${intro.railDuration}ms`,
  };

  return (
    <article
      ref={sectionRef}
      aria-label={title}
      className={cn(
        "relative select-none px-6 pb-10 pt-4 [&_a]:cursor-pointer",
        !isLayoutReady && "invisible",
      )}
      style={showIntro ? introStyle : undefined}
    >
      <div className={cn(`${GRID_CLASS} mb-6 items-end`, showIntro && "lifeline-labels-intro")}>
        <p className="text-right text-[11px] font-medium uppercase leading-4 tracking-[0.08em] text-primary/80 transition-colors duration-300">
          Age
        </p>
        <div aria-hidden="true" />
        <p className="text-[11px] font-medium uppercase leading-5 tracking-[0.08em] text-primary/80 transition-colors duration-300">
          Years
        </p>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 top-0 -translate-x-1/2 overflow-hidden"
          style={{ left: RAIL_LEFT, width: 1 }}
        >
          <div
            className={cn(
              "h-full w-px border-l border-dashed border-divider transition-colors duration-300",
              showIntro && "lifeline-rail-intro-vertical",
            )}
          />
        </div>

        <ol className="relative">
          {markers.map((marker, index) => (
            <LifelineVerticalEntry
              key={marker.id}
              ref={(node) => setEntryRef(index, node)}
              marker={marker}
              birthYear={birthYear}
              animateIntro={animateEntries}
              revealPending={showIntro && revealOnScroll}
              introDelay={intro.getMarkerDelay(index)}
              introDuration={intro.getMarkerFadeDuration(index)}
            />
          ))}
        </ol>
      </div>
    </article>
  );
}
