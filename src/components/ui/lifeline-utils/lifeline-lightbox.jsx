"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

const OPEN_MS = 520;
const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";
const FIT = 0.85;

function LightboxMedia({ photo, playing, mediaTime }) {
  const videoRef = useRef(null);
  const seeded = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      if (!seeded.current) {
        seeded.current = true;
        if (mediaTime !== undefined) video.currentTime = mediaTime;
      }
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing, mediaTime]);

  if (!photo.video) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={photo.src} alt={photo.alt} className="block h-full w-full object-cover" />
    );
  }

  return (
    <video
      ref={videoRef}
      src={photo.video}
      poster={photo.src}
      muted
      loop
      playsInline
      preload="auto"
      aria-label={photo.alt}
      className="block h-full w-full object-cover"
    />
  );
}

function computeTarget(start) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const aspect = start.h / start.w;
  const width = Math.min(vw * FIT, (vh * FIT) / aspect);
  const height = width * aspect;
  return { left: (vw - width) / 2, top: (vh - height) / 2, width, height };
}

export function LifelineLightbox({ photo, rotate, start, getHome, onClosed }) {
  const [target] = useState(() => computeTarget(start));
  const { left, top, width, height } = target;

  const figureRef = useRef(null);
  const [reduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const toTransform = useCallback(
    (home) =>
      `translate(${home.cx - (left + width / 2)}px, ${
        home.cy - (top + height / 2)
      }px) scale(${home.w / width}) rotate(${rotate}deg)`,
    [left, top, width, height, rotate],
  );

  const [entered, setEntered] = useState(reduceMotion);
  const [transform, setTransform] = useState(() => (reduceMotion ? "none" : toTransform(start)));
  const closing = useRef(false);
  const [settled, setSettled] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) return;
    const timeout = window.setTimeout(() => {
      if (!closing.current) setSettled(true);
    }, OPEN_MS + 80);
    return () => window.clearTimeout(timeout);
  }, [reduceMotion]);

  useLayoutEffect(() => {
    if (reduceMotion) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => {
        setEntered(true);
        setTransform("translate(0px, 0px) scale(1) rotate(0deg)");
      });
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [reduceMotion]);

  const rootRef = useRef(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const block = (event) => event.preventDefault();
    root.addEventListener("touchmove", block, { passive: false });
    return () => root.removeEventListener("touchmove", block);
  }, []);

  useEffect(() => {
    const swallow = (event) => {
      event.stopPropagation();
      event.preventDefault();
    };
    window.addEventListener("click", swallow, { capture: true, once: true });
    const timeout = window.setTimeout(() => {
      window.removeEventListener("click", swallow, { capture: true });
    }, 500);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("click", swallow, { capture: true });
    };
  }, []);

  const dismiss = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    if (reduceMotion) {
      onClosed();
      return;
    }
    setSettled(false);
    setEntered(false);
    setTransform(toTransform(getHome() ?? start));
    window.setTimeout(onClosed, OPEN_MS + 120);
  }, [reduceMotion, onClosed, toTransform, getHome, start]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dismiss]);

  return createPortal(
    <div
      ref={rootRef}
      className="fixed inset-0 z-[999] touch-none overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      onPointerDown={(event) => event.stopPropagation()}
      onPointerMove={(event) => event.stopPropagation()}
      onPointerUp={(event) => event.stopPropagation()}
      onClick={(event) => event.stopPropagation()}
    >
      <div
        className={cn(
          "absolute inset-0 cursor-zoom-out bg-background/85 transition-opacity",
          entered ? "opacity-100" : "opacity-0",
        )}
        style={{ transitionDuration: `${OPEN_MS}ms` }}
        onClick={dismiss}
      />
      <figure
        ref={figureRef}
        className="absolute cursor-zoom-out overflow-hidden rounded-xl shadow-2xl"
        style={{
          left,
          top,
          width,
          height,
          transform,
          transformOrigin: "center",
          transition: reduceMotion ? undefined : `transform ${OPEN_MS}ms ${EASE}`,
          willChange: "transform",
        }}
        onClick={dismiss}
        onTransitionEnd={(event) => {
          if (event.propertyName !== "transform") return;
          if (closing.current) onClosed();
          else setSettled(true);
        }}
      >
        <LightboxMedia photo={photo} playing={settled} mediaTime={start.mediaTime} />
      </figure>
    </div>,
    document.body,
  );
}
