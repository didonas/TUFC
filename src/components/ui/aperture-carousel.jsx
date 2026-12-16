"use client";

import Link from "next/link";
import * as React from "react";

/*
 * Aperture Carousel — full-bleed image carousel where the next slide opens
 * through a circular iris that grows from wherever you click, with a hairline
 * ring riding its edge. Titles rise out of a mask, a hairline fills toward the
 * next slide, and optional bottom-right navigation links cleanly to another route.
 */

export function coverRadius(x, y, w, h) {
  return Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
}

export function wrap(i, n) {
  return n ? ((i % n) + n) % n : 0;
}

export function sideOf(x, w) {
  return x >= w / 2 ? 1 : -1;
}

export function pad2(n) {
  return n < 10 ? "0" + n : String(n);
}

const PALETTES = {
  dawn: {
    top: "#ccae9b",
    bottom: "#fbf7f6",
    sun: "#fbf7f6",
    far: "#66142a",
    near: "#221e1e",
    mist: "251,247,246",
  },
  alpine: {
    top: "#66142a",
    bottom: "#ccae9b",
    sun: "#fbf7f6",
    far: "#66142a",
    near: "#221e1e",
    mist: "251,247,246",
  },
  dusk: {
    top: "#221e1e",
    bottom: "#66142a",
    sun: "#ccae9b",
    far: "#66142a",
    near: "#221e1e",
    mist: "204,174,155",
  },
  mist: {
    top: "#ccae9b",
    bottom: "#fbf7f6",
    sun: "#fbf7f6",
    far: "#66142a",
    near: "#221e1e",
    mist: "251,247,246",
  },
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexRgb(h) {
  const v = parseInt(h.replace("#", ""), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

function mixRgb(a, b, t) {
  const A = hexRgb(a);
  const B = hexRgb(b);
  return "rgb(" + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",") + ")";
}

function paintLandscape(seed, palette, w = 1600, h = 1000) {
  if (typeof document === "undefined") return "";
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  if (!g) return "";
  const P = PALETTES[palette] ?? PALETTES.dawn;
  const r = mulberry32(seed * 104729 + 7);

  const sky = g.createLinearGradient(0, 0, 0, h * 0.72);
  sky.addColorStop(0, P.top);
  sky.addColorStop(1, P.bottom);
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);

  const sx = w * (0.22 + r() * 0.56);
  const sy = h * (0.26 + r() * 0.16);
  const halo = g.createRadialGradient(sx, sy, 0, sx, sy, w * 0.45);
  halo.addColorStop(0, "rgba(" + hexRgb(P.sun).join(",") + ",.85)");
  halo.addColorStop(0.08, "rgba(" + hexRgb(P.sun).join(",") + ",.55)");
  halo.addColorStop(1, "rgba(" + hexRgb(P.sun).join(",") + ",0)");
  g.fillStyle = halo;
  g.fillRect(0, 0, w, h);
  g.fillStyle = P.sun;
  g.beginPath();
  g.arc(sx, sy, h * 0.045, 0, Math.PI * 2);
  g.fill();

  const layers = 5;
  for (let L = 0; L < layers; L++) {
    const k = L / (layers - 1);
    const base = h * (0.42 + k * 0.4);
    const amp = h * (0.07 + k * 0.1);
    const ph = [r(), r(), r(), r()].map((v) => v * Math.PI * 2);
    const fr = [1.3 + r(), 3.1 + r() * 2, 7 + r() * 4, 17 + r() * 8];
    const ridge = (x) => {
      const u = x / w;
      return (
        base -
        amp *
          (0.55 * Math.sin(u * fr[0] + ph[0]) +
            0.28 * Math.sin(u * fr[1] + ph[1]) +
            0.12 * Math.abs(Math.sin(u * fr[2] + ph[2])) +
            0.05 * Math.sin(u * fr[3] + ph[3]))
      );
    };
    const mist = g.createLinearGradient(0, base - amp * 1.4, 0, base + amp * 0.4);
    mist.addColorStop(0, "rgba(" + P.mist + ",0)");
    mist.addColorStop(1, "rgba(" + P.mist + "," + (0.55 - k * 0.35).toFixed(2) + ")");
    g.fillStyle = mist;
    g.fillRect(0, base - amp * 1.4, w, amp * 1.8);
    const body = g.createLinearGradient(0, base - amp, 0, h);
    body.addColorStop(0, mixRgb(P.far, P.near, Math.pow(k, 1.3)));
    body.addColorStop(1, mixRgb(P.far, P.near, Math.min(1, Math.pow(k, 1.3) + 0.18)));
    g.fillStyle = body;
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) g.lineTo(x, ridge(x));
    g.lineTo(w, h);
    g.closePath();
    g.fill();
  }

  return c.toDataURL("image/jpeg", 0.88);
}

const DEFAULT_SLIDES = [
  { title: "First Light", caption: "Matchday preparations underway.", palette: "dawn", seed: 3 },
  { title: "High Pass", caption: "Tactical rhythm from kick-off.", palette: "alpine", seed: 8 },
];

function useSlideImages(slides) {
  const key = slides.map((s) => s.image || (s.palette || "dawn") + ":" + (s.seed ?? 1)).join("|");
  const [painted, setPainted] = React.useState(() => slides.map(() => ""));

  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setPainted(
        slides.map((s, i) => (s.image ? "" : paintLandscape(s.seed ?? i + 1, s.palette || "dawn"))),
      );
    });
    return () => window.cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return slides.map((s, i) => s.image || painted[i] || "");
}

const AP_CSS = [
  ".ap-root{position:relative;width:100%;overflow:hidden;background:var(--color-primary);color:var(--ap-ink);user-select:none;-webkit-user-select:none;touch-action:pan-y;outline:none;cursor:pointer}",
  ".ap-root:focus-visible{box-shadow:inset 0 0 0 2px var(--ap-ink)}",
  ".ap-layer{position:absolute;inset:0;overflow:hidden}",
  ".ap-img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;pointer-events:none}",
  ".ap-ring{position:absolute;left:0;top:0;border-radius:50%;box-shadow:inset 0 0 0 1px var(--ap-ink);pointer-events:none;opacity:0}",
  ".ap-shade{position:absolute;inset:auto 0 0 0;height:56%;background:linear-gradient(to top,rgba(34,30,30,.82),rgba(34,30,30,.36) 58%,rgba(34,30,30,0));pointer-events:none}",
  ".ap-text{position:absolute;left:clamp(20px,4vw,56px);bottom:clamp(54px,8vh,86px);right:clamp(20px,28vw,340px);pointer-events:none}",
  ".ap-line{display:block;overflow:hidden}",
  ".ap-line>span{display:block;animation:ap-rise .9s cubic-bezier(.2,.8,.2,1) both}",
  ".ap-title{font-family:var(--font-heading),sans-serif;font-weight:800;font-size:clamp(28px,4.2vw,60px);line-height:1.04;letter-spacing:-.02em}",
  ".ap-cap{margin-top:12px;font-family:var(--font-body),sans-serif;font-weight:400;font-size:clamp(14px,1.15vw,17px);line-height:1.45;opacity:.92;max-width:52ch}",
  ".ap-cap>span{animation-delay:.08s}",
  ".ap-bottom-right{position:absolute;right:clamp(20px,4vw,56px);bottom:clamp(54px,8vh,86px);display:flex;flex-direction:column;align-items:flex-end;gap:12px;z-index:10}",
  ".ap-controls{display:flex;align-items:center;gap:8px}",
  ".ap-nav-btn{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:999px;background:rgba(251,247,246,.16);color:#fbf7f6;backdrop-filter:blur(6px);cursor:pointer;transition:background .2s ease}",
  ".ap-nav-btn:hover,.ap-nav-btn:focus-visible{background:var(--color-primary);outline:2px solid var(--color-accent);outline-offset:2px}",
  ".ap-dots{display:flex;align-items:center;gap:6px}",
  ".ap-dot-btn{height:6px;width:14px;border-radius:999px;background:rgba(251,247,246,.35);cursor:pointer;transition:width .25s ease,background .2s ease}",
  ".ap-dot-btn[aria-current='true']{width:28px;background:var(--color-accent)}",
  ".ap-dot-btn:focus-visible{outline:2px solid var(--color-accent);outline-offset:2px}",
  ".ap-count{font-family:var(--font-subheading),monospace;font-weight:600;font-size:12px;line-height:1;letter-spacing:.14em;pointer-events:none;opacity:.9}",
  ".ap-news-link{font-family:var(--font-subheading),sans-serif;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--color-accent);text-decoration:none;transition:opacity .2s ease;cursor:pointer}",
  ".ap-news-link:hover,.ap-news-link:focus-visible{opacity:.85;outline:2px solid var(--color-accent);outline-offset:4px;border-radius:4px}",
  ".ap-track{position:absolute;left:clamp(20px,4vw,56px);right:clamp(20px,4vw,56px);bottom:clamp(20px,3.5vh,36px);height:1px;background:color-mix(in srgb,var(--ap-ink) 28%,transparent);pointer-events:none}",
  ".ap-fill{height:100%;background:var(--ap-ink);transform-origin:left;transform:scaleX(0)}",
  ".ap-fill[data-run='1']{animation:ap-fill var(--ap-dur) linear forwards}",
  ".ap-root[data-paused='1'] .ap-fill{animation-play-state:paused}",
  ".ap-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
  "@keyframes ap-rise{from{transform:translateY(105%)}to{transform:none}}",
  "@keyframes ap-fill{to{transform:scaleX(1)}}",
  "@media (prefers-reduced-motion:reduce){.ap-line>span{animation:none}}",
].join("\n");

export default function ApertureCarousel({
  slides = DEFAULT_SLIDES,
  height = "100svh",
  autoplay = 6000,
  duration = 1100,
  ink = "#fbf7f6",
  actionHref,
  actionLabel = "View Club News →",
  onChange,
  className,
  style,
  ariaLabel = "Image carousel",
}) {
  const n = slides.length;
  const srcs = useSlideImages(slides);
  const [index, setIndex] = React.useState(0);
  const [incoming, setIncoming] = React.useState(null);
  const [paused, setPaused] = React.useState(false);
  const rootRef = React.useRef(null);
  const layerRef = React.useRef(null);
  const ringRef = React.useRef(null);
  const busy = React.useRef(false);
  const down = React.useRef(null);

  const go = React.useCallback(
    (dir, x, y) => {
      const root = rootRef.current;
      if (!root || busy.current || n < 2) return;
      const w = root.clientWidth;
      const h = root.clientHeight;
      busy.current = true;
      setIncoming({
        to: wrap(index + dir, n),
        x: x ?? (dir > 0 ? w * 0.85 : w * 0.15),
        y: y ?? h * 0.5,
        id: Date.now(),
      });
    },
    [index, n],
  );

  React.useLayoutEffect(() => {
    const root = rootRef.current;
    const layer = layerRef.current;
    const ring = ringRef.current;
    if (!incoming || !root || !layer) return undefined;
    const w = root.clientWidth;
    const h = root.clientHeight;
    const R = coverRadius(incoming.x, incoming.y, w, h);
    const at = " at " + incoming.x + "px " + incoming.y + "px)";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = "cubic-bezier(.7,0,.2,1)";
    const anims = [];
    if (reduce) {
      anims.push(layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: "both" }));
    } else {
      anims.push(
        layer.animate([{ clipPath: "circle(0px" + at }, { clipPath: "circle(" + R + "px" + at }], {
          duration,
          easing: ease,
          fill: "both",
        }),
      );
      const img = layer.firstElementChild;
      if (img) {
        anims.push(
          img.animate([{ transform: "scale(1.18)" }, { transform: "scale(1)" }], {
            duration: duration * 1.25,
            easing: "cubic-bezier(.2,.7,.2,1)",
            fill: "both",
          }),
        );
      }
      if (ring) {
        ring.style.width = ring.style.height = R * 2 + "px";
        anims.push(
          ring.animate(
            [
              {
                transform:
                  "translate(" + (incoming.x - R) + "px," + (incoming.y - R) + "px) scale(0)",
                opacity: 1,
              },
              { opacity: 1, offset: 0.7 },
              {
                transform:
                  "translate(" + (incoming.x - R) + "px," + (incoming.y - R) + "px) scale(1)",
                opacity: 0,
              },
            ],
            { duration, easing: ease, fill: "both" },
          ),
        );
      }
    }
    let done = false;
    anims[0].onfinish = () => {
      done = true;
      setIndex(incoming.to);
      setIncoming(null);
      busy.current = false;
    };
    return () => {
      if (!done) busy.current = false;
      anims.forEach((a) => a.cancel());
    };
  }, [incoming, duration]);

  React.useEffect(() => {
    onChange?.(index);
  }, [index, onChange]);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    let seen = true;
    const sync = () => setPaused(!seen || document.hidden);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const local = (e) => {
    const r = rootRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width };
  };

  const onDown = (e) => {
    down.current = { x: e.clientX, y: e.clientY };
  };

  const onUp = (e) => {
    const start = down.current;
    down.current = null;
    if (!start) return;
    const p = local(e);
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - start.y)) {
      go(dx < 0 ? 1 : -1, p.x, p.y);
    } else if (Math.abs(dx) < 8) {
      go(sideOf(p.x, p.w), p.x, p.y);
    }
  };

  const onKey = (e) => {
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else return;
    e.preventDefault();
  };

  const shown = incoming ? incoming.to : index;
  const s = slides[shown] || {};
  const runFill = autoplay > 0 && n > 1 && !incoming;

  return (
    <div
      ref={rootRef}
      className={["ap-root", className].filter(Boolean).join(" ")}
      style={{ height, "--ap-ink": ink, "--ap-dur": autoplay + "ms", ...style }}
      data-paused={paused ? "1" : "0"}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKey}
      onPointerDown={onDown}
      onPointerUp={onUp}
    >
      <style>{AP_CSS}</style>
      <div className="ap-layer">
        {srcs[index] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="ap-img"
            src={srcs[index]}
            alt={slides[index]?.alt || slides[index]?.title || ""}
            draggable={false}
          />
        ) : null}
      </div>
      {incoming ? (
        <div
          ref={layerRef}
          className="ap-layer"
          key={incoming.id}
          style={{ clipPath: "circle(0px at 0 0)" }}
        >
          {srcs[incoming.to] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="ap-img" src={srcs[incoming.to]} alt="" draggable={false} />
          ) : null}
        </div>
      ) : null}
      <div ref={ringRef} className="ap-ring" aria-hidden="true" />
      <div className="ap-shade" aria-hidden="true" />
      <div className="ap-text" key={"t" + shown} aria-hidden="true">
        {s.title ? (
          <span className="ap-line ap-title">
            <span>{s.title}</span>
          </span>
        ) : null}
        {s.caption ? (
          <span className="ap-line ap-cap">
            <span>{s.caption}</span>
          </span>
        ) : null}
      </div>

      <div className="ap-bottom-right">
        {s.actionHref || actionHref ? (
          <Link
            href={s.actionHref || actionHref}
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            className="ap-news-link"
          >
            {s.actionLabel ? `${s.actionLabel} →` : actionLabel}
          </Link>
        ) : null}

        {n > 1 ? (
          <div
            className="ap-controls"
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
          >
            <div className="ap-dots" role="tablist" aria-label="Choose news slide">
              {slides.map((slideItem, slideIdx) => (
                <button
                  key={slideItem.title || slideIdx}
                  type="button"
                  role="tab"
                  aria-selected={shown === slideIdx}
                  aria-current={shown === slideIdx ? "true" : undefined}
                  aria-label={`Show slide ${slideIdx + 1}`}
                  onClick={() => {
                    if (slideIdx !== index && !busy.current) {
                      const dir = slideIdx > index ? 1 : -1;
                      const root = rootRef.current;
                      busy.current = true;
                      setIncoming({
                        to: slideIdx,
                        x: root ? root.clientWidth * (dir > 0 ? 0.85 : 0.15) : 400,
                        y: root ? root.clientHeight * 0.5 : 300,
                        id: Date.now(),
                      });
                    }
                  }}
                  className="ap-dot-btn"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous news slide"
              className="ap-nav-btn"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next news slide"
              className="ap-nav-btn"
            >
              &rarr;
            </button>
          </div>
        ) : null}

        <div className="ap-count" aria-hidden="true">
          {pad2(shown + 1)} — {pad2(n)}
        </div>
      </div>

      <div className="ap-track" aria-hidden="true">
        <div
          key={"f" + index}
          className="ap-fill"
          data-run={runFill ? "1" : "0"}
          onAnimationEnd={() => go(1)}
        />
      </div>
      <div className="ap-sr" aria-live="polite">
        {"Slide " + (shown + 1) + " of " + n + (s.title ? ": " + s.title : "")}
      </div>
    </div>
  );
}
