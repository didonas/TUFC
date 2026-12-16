"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { LifelineStickyLabels, LIFELINE_STICKY_SHIELD_WIDTH } from "./lifeline-labels";
import { LifelineMarkerColumn } from "./lifeline-marker";
import { getLifelineEventImage } from "./lifeline-event";
import { LifelineHoverImageProvider } from "./lifeline-hover-image";
import { LifelineFloatingPhotos } from "./lifeline-photos";
import { useLifelineIntro } from "./use-lifeline-intro";
import { useLifelineScroll } from "./use-lifeline-scroll";
import { getMarkerWidth } from "./lifeline-utils";

export function LifelineDesktop({
  markers,
  birthYear,
  className,
  title = "Lifeline",
  mode = "auto",
}) {
  const widths = useMemo(
    () => markers.map((marker, index) => getMarkerWidth(marker, markers[index + 1]?.year)),
    [markers],
  );

  const offsets = useMemo(() => {
    const result = [];
    let sum = 0;
    for (const width of widths) {
      result.push(sum);
      sum += width;
    }
    return result;
  }, [widths]);

  const hoverImages = useMemo(() => {
    const images = [];
    for (const marker of markers) {
      for (const event of marker.events) {
        const image = getLifelineEventImage(event);
        if (image) images.push(image);
      }
    }
    return images;
  }, [markers]);

  const intro = useLifelineIntro(widths);
  const isIntroAnimating = intro.shouldPlay && intro.isPlaying;

  const { sectionRef, trackRef, labelsRef, setMarkerRef, isLayoutReady, isEmbed, introArmed } =
    useLifelineScroll(markers.length, {
      mode,
      introLocked: isIntroAnimating,
      introAnimating: isIntroAnimating,
      introSkipped: !intro.shouldPlay,
      introRailMs: intro.railDuration,
      introGetTrackProgress: intro.getTrackProgressAtTime,
      onIntroScrollStart: intro.startIntroTimer,
      onIntroSettleComplete: intro.completeIntro,
    });

  const introWaitingInView = isEmbed && intro.shouldPlay && !introArmed;
  const showIntro = isIntroAnimating && isLayoutReady && !introWaitingInView;

  const trackWidth = LIFELINE_STICKY_SHIELD_WIDTH + widths.reduce((sum, width) => sum + width, 0);

  const introStyle = {
    "--lifeline-labels-ms": `${intro.labelsDuration}ms`,
    "--lifeline-rail-ms": `${intro.railDuration}ms`,
  };

  return (
    <section
      ref={sectionRef}
      data-lifeline-mode={isEmbed ? "embed" : "page"}
      tabIndex={isEmbed ? 0 : undefined}
      className={cn(
        "relative h-full min-h-0 select-none overflow-hidden focus:outline-none [&_a]:cursor-pointer",
        isEmbed && "touch-pan-y",
        (!isLayoutReady || introWaitingInView) && "invisible",
        className,
      )}
      aria-label={title}
      style={showIntro ? introStyle : undefined}
    >
      <LifelineHoverImageProvider preload={hoverImages}>
        <div
          className="flex h-full items-center overflow-hidden"
          style={isEmbed ? { alignItems: "safe center" } : undefined}
        >
          <div
            ref={trackRef}
            className="relative flex w-max items-start will-change-transform [--lifeline-people-top:calc(14.5rem+40px)] [--lifeline-rail:5rem]"
            style={{ width: trackWidth }}
          >
            <div
              ref={labelsRef}
              className="lifeline-labels shrink-0 bg-background transition-colors duration-300 will-change-transform"
              style={{ width: LIFELINE_STICKY_SHIELD_WIDTH }}
            >
              <div className={cn(showIntro && "lifeline-labels-intro")}>
                <LifelineStickyLabels />
              </div>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[var(--lifeline-rail)] h-px overflow-hidden"
              >
                <div
                  className={cn(
                    "h-px w-full border-t border-dashed border-divider transition-colors duration-300",
                    showIntro && "lifeline-rail-intro",
                  )}
                />
              </div>

              <div className="relative flex items-start">
                {markers.map((marker, index) => (
                  <LifelineMarkerColumn
                    key={marker.id}
                    ref={(node) => setMarkerRef(index, node)}
                    marker={marker}
                    birthYear={birthYear}
                    minWidth={widths[index]}
                    animateIntro={showIntro}
                    introDelay={intro.getMarkerDelay(index)}
                    introDuration={intro.getMarkerFadeDuration(index)}
                  />
                ))}
              </div>

              <LifelineFloatingPhotos
                markers={markers}
                offsets={offsets}
                widths={widths}
                animateIntro={showIntro}
                getIntroDelay={intro.getMarkerDelay}
                getIntroDuration={intro.getMarkerFadeDuration}
              />
            </div>
          </div>
        </div>
      </LifelineHoverImageProvider>
    </section>
  );
}
