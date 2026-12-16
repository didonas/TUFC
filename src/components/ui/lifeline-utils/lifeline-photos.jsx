"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { LifelineEventMedia } from "./lifeline-event";
import { LifelineLightbox } from "./lifeline-lightbox";

const CARD_WIDTH = 180;
const EVENT_TOP = 24;
const STACK_OVERLAP = 0.6;
const CASCADE_Y = 170;
const TEXT_ZONE = 288 + 24;
const CLICK_SLOP = 4;
const TOUCH_CLICK_SLOP = 10;

function deterministicTilt(index, total) {
  const sign = total > 1 ? (index % 2 === 0 ? -1 : 1) : index % 2 === 0 ? 1 : -1;
  return sign * (2.6 + ((index * 1.47) % 3.2));
}

export function LifelinePhotoCard({
  photo,
  rotate,
  width,
  className,
  style,
  animateIntro = false,
  introDelay = 0,
  introDuration = 420,
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const [lightboxStart, setLightboxStart] = useState(null);
  const cardRef = useRef(null);
  const drag = useRef({
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
    moved: false,
    slop: CLICK_SLOP,
  });

  const onPointerDown = (event) => {
    event.stopPropagation();
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      baseX: offset.x,
      baseY: offset.y,
      moved: false,
      slop: event.pointerType === "touch" ? TOUCH_CLICK_SLOP : CLICK_SLOP,
    };
    setActive(true);
  };

  const onPointerMove = (event) => {
    if (!active) return;
    const dx = event.clientX - drag.current.startX;
    const dy = event.clientY - drag.current.startY;
    if (Math.hypot(dx, dy) > drag.current.slop) drag.current.moved = true;
    setOffset({ x: drag.current.baseX + dx, y: drag.current.baseY + dy });
  };

  const measureCard = () => {
    const el = cardRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const w0 = el.offsetWidth;
    const h0 = el.offsetHeight;
    const rad = Math.abs((rotate * Math.PI) / 180);
    const hull = w0 * Math.cos(rad) + h0 * Math.sin(rad);
    const scale = hull > 0 ? rect.width / hull : 1;
    return {
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      w: w0 * scale,
      h: h0 * scale,
      mediaTime: el.querySelector("video")?.currentTime,
    };
  };

  const onPointerUp = (event) => {
    event.currentTarget.releasePointerCapture(event.pointerId);
    setActive(false);
    if (!drag.current.moved && !lightboxStart) {
      setLightboxStart(measureCard());
    }
  };

  const onPointerCancel = (event) => {
    event.currentTarget.releasePointerCapture(event.pointerId);
    setActive(false);
    setOffset({ x: drag.current.baseX, y: drag.current.baseY });
  };

  return (
    <>
      <div
        ref={cardRef}
        data-lifeline-interactive=""
        className={cn(
          "group/photo pointer-events-auto cursor-grab touch-pan-y",
          active ? "z-50 cursor-grabbing" : "z-20 hover:z-40",
          lightboxStart && "invisible",
          className,
        )}
        style={{
          ...style,
          width,
          transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotate}deg)`,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        <div
          className={cn(
            "overflow-hidden rounded-xl shadow-xl transition-[transform,box-shadow] duration-200 ease-out",
            animateIntro && "lifeline-marker-intro",
            active
              ? "scale-[1.05] shadow-2xl"
              : "group-hover/photo:scale-[1.03] group-hover/photo:shadow-2xl",
          )}
          style={
            animateIntro
              ? {
                  animationDelay: `${introDelay}ms`,
                  "--lifeline-marker-fade-ms": `${introDuration}ms`,
                }
              : undefined
          }
        >
          <LifelineEventMedia media={photo} className="pointer-events-none block w-full" />
        </div>
      </div>
      {lightboxStart && (
        <LifelineLightbox
          photo={photo}
          rotate={rotate}
          start={lightboxStart}
          getHome={measureCard}
          onClosed={() => setLightboxStart(null)}
        />
      )}
    </>
  );
}

function FloatingCard({
  photo,
  stackIndex,
  stackCount,
  x,
  defaultY,
  width,
  animateIntro,
  introDelay,
  introDuration,
}) {
  const y = photo.y ?? defaultY;
  const fallbackTilt = deterministicTilt(stackIndex, stackCount);

  return (
    <LifelinePhotoCard
      photo={photo}
      rotate={photo.rotate ?? fallbackTilt}
      width={width}
      className="absolute"
      style={{ left: x, top: `calc(var(--lifeline-rail) + ${y}px)` }}
      animateIntro={animateIntro}
      introDelay={introDelay}
      introDuration={introDuration}
    />
  );
}

export function LifelineFloatingPhotos({
  markers,
  offsets,
  widths,
  animateIntro = false,
  getIntroDelay,
  getIntroDuration,
}) {
  const trackEnd = offsets.length > 0 ? offsets[offsets.length - 1] + widths[widths.length - 1] : 0;

  const markerIndexAt = (x) => {
    for (let index = offsets.length - 1; index >= 0; index--) {
      if (offsets[index] <= x) return index;
    }
    return 0;
  };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {markers.map((marker, index) => {
        if (!marker.photos?.length) return null;

        const zoneStart = offsets[index] + (marker.events.length > 0 ? TEXT_ZONE : 0);
        const nextTextIndex = markers.findIndex(
          (candidate, candidateIndex) => candidateIndex > index && candidate.events.length > 0,
        );
        const zoneEnd = nextTextIndex === -1 ? trackEnd : offsets[nextTextIndex];

        const steps = [];
        let fan = 0;
        for (const stacked of marker.photos) {
          steps.push(fan);
          fan += (stacked.width ?? CARD_WIDTH) * STACK_OVERLAP;
        }
        const photoCount = marker.photos.length;
        const lastPhoto = marker.photos[photoCount - 1];
        const groupWidth = steps[steps.length - 1] + (lastPhoto.width ?? CARD_WIDTH);

        return marker.photos.map((photo, photoIndex) => {
          const width = photo.width ?? CARD_WIDTH;
          const x =
            photo.x !== undefined
              ? offsets[index] + photo.x * widths[index]
              : Math.max(
                  zoneStart,
                  zoneStart + (zoneEnd - zoneStart - groupWidth) / 2 + steps[photoIndex],
                );
          const introIndex = markerIndexAt(x + width / 2);
          const defaultY = EVENT_TOP + (photoCount - 1 - photoIndex) * CASCADE_Y;

          return (
            <FloatingCard
              key={`${marker.id}-${photoIndex}`}
              photo={photo}
              stackIndex={photoIndex}
              stackCount={photoCount}
              x={x}
              defaultY={defaultY}
              width={width}
              animateIntro={animateIntro}
              introDelay={getIntroDelay?.(introIndex) ?? 0}
              introDuration={getIntroDuration?.(introIndex) ?? 420}
            />
          );
        });
      })}
    </div>
  );
}
