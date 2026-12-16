"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";
import { clamp, snapToDevicePixel } from "./lifeline-utils";

const FOLLOW_EASE = 0.16;
const TILT_FACTOR = 0.14;
const TILT_MAX_DEG = 7;
const TILT_EASE = 0.1;
const CURSOR_OFFSET_X = 24;
const CURSOR_OFFSET_Y = 96;

const LifelineHoverImageContext = createContext(null);

export function useLifelineHoverImage() {
  return useContext(LifelineHoverImageContext);
}

/**
 * Cursor-following hover media preview rendered outside the transformed timeline track.
 */
export function LifelineHoverImageProvider({ children, preload }) {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const videoRef = useRef(null);
  const state = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    tilt: 0,
    visible: false,
    hoverCapable: false,
    frame: 0,
  });

  useEffect(() => {
    const currentState = state.current;
    currentState.hoverCapable = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const onMouseMove = (event) => {
      currentState.targetX = event.clientX;
      currentState.targetY = event.clientY;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(currentState.frame);
    };
  }, []);

  useEffect(() => {
    if (!preload?.length || !state.current.hoverCapable) return;

    const warm = () => {
      preload.forEach(({ src }) => {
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
  }, [preload]);

  const step = useCallback(function stepFrame() {
    const s = state.current;
    const container = containerRef.current;
    if (!container) return;

    const dx = s.targetX - s.x;
    s.x += dx * FOLLOW_EASE;
    s.y += (s.targetY - s.y) * FOLLOW_EASE;

    const targetTilt = clamp(dx * TILT_FACTOR, -TILT_MAX_DEG, TILT_MAX_DEG);
    s.tilt += (targetTilt - s.tilt) * TILT_EASE;

    if (
      Math.abs(s.targetX - s.x) < 0.1 &&
      Math.abs(s.targetY - s.y) < 0.1 &&
      Math.abs(s.tilt) < 0.05
    ) {
      s.x = s.targetX;
      s.y = s.targetY;
      s.tilt = 0;
    }

    const rotate = s.tilt === 0 ? "" : ` rotate(${s.tilt}deg)`;
    container.style.transform = `translate3d(${snapToDevicePixel(
      s.x + CURSOR_OFFSET_X,
    )}px, ${snapToDevicePixel(s.y - CURSOR_OFFSET_Y)}px, 0)${rotate}`;

    if (s.visible) {
      s.frame = requestAnimationFrame(stepFrame);
    }
  }, []);

  const api = useMemo(
    () => ({
      show(image) {
        const s = state.current;
        const container = containerRef.current;
        const img = imageRef.current;
        const video = videoRef.current;
        if (!s.hoverCapable || !container || !img) return;

        if (image.video && video) {
          img.style.display = "none";
          video.style.display = "block";

          const targetVideo = new URL(image.video, window.location.origin).href;
          if (video.src !== targetVideo) {
            video.src = targetVideo;
            video.poster = image.src;
          }
          video.play().catch(() => {});

          if (!s.visible) {
            s.x = s.targetX;
            s.y = s.targetY;
            s.tilt = 0;
          }

          s.visible = true;
          container.style.opacity = "1";
          video.style.transform = "scale(1)";

          cancelAnimationFrame(s.frame);
          s.frame = requestAnimationFrame(step);
          return;
        }

        if (video) {
          video.pause();
          video.style.display = "none";
        }
        img.style.display = "block";

        const targetSrc = new URL(image.src, window.location.origin).href;

        if (img.src !== targetSrc) {
          img.style.visibility = "hidden";
          img.src = targetSrc;
          img.alt = image.alt;

          const reveal = () => {
            if (img.src === targetSrc) {
              img.style.visibility = "visible";
            }
          };

          if (img.complete) {
            reveal();
          } else {
            img.decode().then(reveal, reveal);
          }
        } else {
          img.style.visibility = "visible";
        }

        if (!s.visible) {
          s.x = s.targetX;
          s.y = s.targetY;
          s.tilt = 0;
        }

        s.visible = true;
        container.style.opacity = "1";
        img.style.transform = "scale(1)";

        cancelAnimationFrame(s.frame);
        s.frame = requestAnimationFrame(step);
      },
      hide() {
        const s = state.current;
        const container = containerRef.current;
        const img = imageRef.current;
        const video = videoRef.current;
        if (!container || !img) return;

        s.visible = false;
        container.style.opacity = "0";
        img.style.transform = "scale(0.94)";
        if (video) {
          video.pause();
          video.style.transform = "scale(0.94)";
        }
      },
    }),
    [step],
  );

  return (
    <LifelineHoverImageContext.Provider value={api}>
      {children}
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] opacity-0 transition-opacity duration-200 ease-out will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imageRef}
          alt=""
          className="w-[280px] scale-95 rounded-xl shadow-2xl transition-[transform,box-shadow] duration-200 ease-out"
          decoding="async"
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          className="max-h-[320px] w-auto max-w-[280px] scale-95 rounded-xl shadow-2xl transition-[transform,box-shadow] duration-200 ease-out"
          style={{ display: "none" }}
        />
      </div>
    </LifelineHoverImageContext.Provider>
  );
}
