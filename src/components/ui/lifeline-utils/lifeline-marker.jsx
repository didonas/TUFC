import { forwardRef } from "react";
import { Film, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getLifelineEventEffect,
  getLifelineEventImage,
  getLifelineEventKey,
  LifelineEventText,
} from "./lifeline-event";
import { useLifelineFireworks } from "./lifeline-fireworks";
import { useLifelineHoverImage } from "./lifeline-hover-image";
import { aggregateLifelinePeople, LifelinePeople } from "./lifeline-people";

export const LifelineMarkerColumn = forwardRef(function LifelineMarkerColumn(
  { marker, birthYear, minWidth, animateIntro = false, introDelay = 0, introDuration = 420 },
  ref,
) {
  const age = marker.age ?? marker.year - birthYear;
  const people = aggregateLifelinePeople(marker);
  const hoverImage = useLifelineHoverImage();
  const fireworks = useLifelineFireworks();

  return (
    <div
      ref={ref}
      className="group relative shrink-0 pr-8 transition-opacity duration-300 ease-out will-change-opacity"
      style={{ width: minWidth }}
      aria-label={marker.label ?? `${marker.year}`}
    >
      <div
        className={cn("relative", animateIntro && "lifeline-marker-intro")}
        style={{
          animationDelay: animateIntro ? `${introDelay}ms` : undefined,
          ...(animateIntro
            ? {
                "--lifeline-marker-fade-ms": `${introDuration}ms`,
              }
            : {}),
        }}
      >
        <span
          className="absolute left-0 top-[var(--lifeline-rail)] z-10 h-[10px] w-px -translate-y-1/2 bg-divider transition-colors duration-300 group-hover:bg-primary"
          aria-hidden="true"
        />

        <div className="flex w-full flex-col items-start text-left">
          <p className="mb-5 h-4 text-[11px] font-medium leading-4 tabular-nums text-text/70 transition-colors duration-300 group-hover:text-primary">
            {age}
          </p>

          <p className="mb-6 h-5 whitespace-nowrap text-[15px] font-medium leading-5 tabular-nums text-text transition-colors duration-300 group-hover:text-heading">
            {marker.label ?? marker.year}
          </p>

          <div className="relative w-full pb-10 text-text transition-colors duration-300 group-hover:text-heading/90">
            <div
              className={cn(
                "flex w-full flex-col items-start pt-6",
                people.length > 0 && "min-h-[var(--lifeline-people-top)] pb-6",
              )}
            >
              {marker.badges && marker.badges.length > 0 && (
                <div className="mb-3 flex items-center justify-start gap-2">
                  {marker.badges.map((badge) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={badge.src}
                      src={badge.src}
                      alt={badge.alt}
                      className="h-6 w-6 object-contain opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  ))}
                </div>
              )}

              <div className="min-h-[3.25rem] space-y-4">
                {marker.events.map((event, index) => {
                  const image = getLifelineEventImage(event);
                  const effect = getLifelineEventEffect(event);

                  return (
                    <p
                      key={getLifelineEventKey(event, index)}
                      className={cn(
                        "max-w-[18rem] text-left text-[14px] leading-[1.55] tracking-[-0.01em]",
                        effect && "cursor-pointer",
                      )}
                      data-lifeline-interactive={effect ? "" : undefined}
                      onMouseEnter={image && hoverImage ? () => hoverImage.show(image) : undefined}
                      onMouseLeave={image && hoverImage ? hoverImage.hide : undefined}
                      onClick={effect && fireworks ? () => fireworks.launch(effect) : undefined}
                    >
                      <LifelineEventText event={event} />
                      {image && (
                        <span className="whitespace-nowrap">
                          {"\u00A0"}
                          {image.video ? (
                            <Film
                              className="ml-0.5 inline-block h-3 w-3 -translate-y-px text-primary/70 transition-colors duration-300 group-hover:text-primary"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          ) : (
                            <ImageIcon
                              className="ml-0.5 inline-block h-3 w-3 -translate-y-px text-primary/70 transition-colors duration-300 group-hover:text-primary"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      )}
                    </p>
                  );
                })}
              </div>
            </div>

            {people.length > 0 && (
              <div className="w-full">
                <LifelinePeople people={people} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});
