"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

/*
 * DishOrbitCarousel (adapted for UnitedFC Official Merch):
 * Plated/featured product sits on the left; switching product swings it out
 * over the top on a wide orbit while the next kit swings in from the opposite
 * side. The two-weight title wipes out and back in, the studio card and its
 * accent rating badge cross-fade, and a soft pastel arc turns behind the scene.
 */

export function wrapIndex(i, n) {
  if (n <= 0) return 0;
  return ((Math.round(i) % n) + n) % n;
}

export function stepDirection(from, to, n) {
  if (n <= 0) return 1;
  const fwd = (((to - from) % n) + n) % n;
  return fwd <= n - fwd ? 1 : -1;
}

export function scrollSteps(n, loop) {
  return Math.max(0, loop ? n : n - 1);
}

export function segmentFor(i, current, n, loop) {
  return loop && i === 0 && current > n / 2 ? n : i;
}

export function stripStart(index, n, visible) {
  if (n <= visible) return 0;
  return Math.max(0, Math.min(index - 1, n - visible));
}

export function fitSize(chars, max, width, em) {
  return Math.min(max, width / (Math.max(1, chars) * em));
}

export function arcPath(a0, a1, cx, cy, r, w, steps = 48) {
  const outer = [];
  const inner = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = ((a0 + (a1 - a0) * t) * Math.PI) / 180;
    const h = (w / 2) * Math.pow(Math.sin(Math.PI * t), 0.45);
    const c = Math.cos(a);
    const s = Math.sin(a);
    outer.push((cx + c * (r + h)).toFixed(1) + " " + (cy + s * (r + h)).toFixed(1));
    inner.push((cx + c * (r - h)).toFixed(1) + " " + (cy + s * (r - h)).toFixed(1));
  }
  return "M" + outer.join("L") + "L" + inner.reverse().join("L") + "Z";
}

export const ARC_REST = [
  [50, 98],
  [46, 124],
  [60, 126],
  [40, 100],
];

export function arcRest(index) {
  return ARC_REST[((index % ARC_REST.length) + ARC_REST.length) % ARC_REST.length];
}

export const ARC_SWEEP = [38, 146];

const ORBIT_X = 299;
const ORBIT_Y = -450;
const ORBIT_R = 650;
const SCROLL_PER_DISH = 0.7;
const ITEM = 118;
const VISIBLE = 4;

const CSS =
  ".dsh-trk{position:relative;width:100%}" +
  ".dsh-root{position:sticky;top:0;overflow:hidden;width:100%;background:var(--color-background,#FBF7F6);color:var(--color-text,#221E1E);" +
  "font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif);container-type:inline-size;-webkit-tap-highlight-color:transparent}" +
  ".dsh-root *{box-sizing:border-box}" +
  ".dsh-bd{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;pointer-events:none}" +
  ".dsh-wash{position:absolute;inset:0;background:color-mix(in oklab,var(--color-background,#FBF7F6) 38%,transparent);pointer-events:none}" +
  ".dsh-dim{position:absolute;inset:0;background:var(--color-background,#FBF7F6);mix-blend-mode:multiply;opacity:.72;pointer-events:none}" +
  ".dsh-root:focus-visible{outline:2px solid var(--color-primary,#66142A);outline-offset:-4px}" +
  ".dsh-canvas{position:absolute;left:50%;top:50%;width:960px;height:520px;transform:translate(-50%,-50%) scale(var(--dsh-s,1));transform-origin:50% 50%}" +
  ".dsh-arc{position:absolute;left:0;top:0;width:960px;height:520px;overflow:visible;pointer-events:none}" +
  ".dsh-btn{appearance:none;border:0;background:none;color:inherit;font:inherit;padding:0;margin:0;cursor:pointer}" +
  ".dsh-btn:focus-visible{outline:2px solid var(--color-primary,#66142A);outline-offset:3px;border-radius:6px}" +
  ".dsh-ico{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}" +
  ".dsh-top{position:absolute;left:840px;top:44px;display:flex;gap:12px;z-index:20}" +
  ".dsh-top .dsh-btn{width:40px;height:40px;display:grid;place-items:center;border-radius:99px;background:color-mix(in oklab,var(--color-heading,#221E1E) 8%,transparent);transition:background .2s,color .2s}" +
  ".dsh-top .dsh-btn:hover{background:var(--color-primary,#66142A);color:#FBF7F6}" +
  ".dsh-pager{position:absolute;left:76px;top:172px;display:flex;flex-direction:column;align-items:center;gap:7px}" +
  ".dsh-dot{width:14px;height:10px;display:grid;place-items:center}" +
  ".dsh-dot i{display:block;width:3px;height:3px;border-radius:3px;background:var(--color-heading,#221E1E);opacity:.45;transition:height .45s cubic-bezier(.3,.7,.2,1),opacity .3s}" +
  ".dsh-dot[aria-current] i{height:22px;opacity:.92;background:var(--color-primary,#66142A)}" +
  ".dsh-dot[aria-current]{height:26px}" +
  ".dsh-dot{transition:height .45s cubic-bezier(.3,.7,.2,1)}" +
  ".dsh-plates{position:absolute;left:120px;top:72px;width:255px;height:255px;touch-action:pan-y}" +
  ".dsh-orbit{position:absolute;inset:0;transform-origin:69% -217%;visibility:hidden;will-change:transform}" +
  ".dsh-orbit>img{display:block;width:255px;height:255px;max-width:none;object-fit:contain;user-select:none;-webkit-user-drag:none}" +
  ".dsh-head{position:absolute;left:378px;top:96px;width:348px;height:150px;z-index:6}" +
  ".dsh-hd{position:absolute;inset:0;visibility:hidden}" +
  ".dsh-eye{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--color-primary,#66142A);margin:0 0 4px 2px}" +
  ".dsh-t1,.dsh-t2{display:block;white-space:nowrap;line-height:1;text-transform:uppercase;margin:0}" +
  ".dsh-t1{font-weight:300;letter-spacing:-.015em;margin-top:6px;color:var(--color-text,#221E1E)}" +
  ".dsh-t2{font-weight:800;letter-spacing:-.025em;margin-top:6px;color:var(--color-heading,#221E1E)}" +
  ".dsh-acts{position:absolute;left:396px;top:276px;display:flex;gap:36px;font-size:12.5px;font-weight:600}" +
  ".dsh-acts .dsh-btn{display:flex;align-items:center;gap:9px;padding:4px 0;color:var(--color-heading,#221E1E);transition:color .2s}" +
  ".dsh-acts .dsh-btn:hover{color:var(--color-primary,#66142A)}" +
  ".dsh-acts .dsh-ico{width:14px;height:14px}" +
  ".dsh-acts .dsh-fill{fill:currentColor;stroke:none}" +
  ".dsh-card{position:absolute;left:716px;top:128px;width:236px;padding:18px 20px 20px;border-radius:6px;" +
  "background:var(--color-section,#F3EBE7);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);" +
  "box-shadow:0 20px 44px -24px rgba(34,30,30,.22)}" +
  ".dsh-tabs{display:flex;justify-content:space-between;padding:0 6px 0 20px;font-size:12px;margin-bottom:18px}" +
  ".dsh-tab{color:var(--color-text,#221E1E);opacity:.78;font-weight:600;padding:3px 0}" +
  ".dsh-tab[aria-selected=true]{color:var(--color-primary,#66142A);opacity:1;font-weight:700}" +
  ".dsh-bodies{display:grid}" +
  ".dsh-body{grid-area:1/1;visibility:hidden}" +
  ".dsh-rate{position:relative;height:62px;margin:0 0 14px 6px}" +
  ".dsh-badge{position:absolute;left:0;top:0;width:46px;height:62px;border-radius:6px;background:var(--color-primary,#66142A)}" +
  ".dsh-badge svg{position:absolute;left:17px;bottom:9px;width:12px;height:12px;fill:#FBF7F6}" +
  ".dsh-num{position:absolute;left:10px;top:4px;font-size:36px;font-weight:700;letter-spacing:-.04em;line-height:1;color:var(--color-heading,#221E1E)}" +
  ".dsh-chef{font-size:18px;font-weight:700;letter-spacing:-.01em;margin:0;color:var(--color-heading,#221E1E)}" +
  ".dsh-kit{font-size:10.5px;color:var(--color-primary,#66142A);font-weight:600;margin:3px 0 12px}" +
  ".dsh-desc{font-size:12.5px;line-height:1.42;margin:0;min-height:54px;color:var(--color-text,#221E1E)}" +
  ".dsh-ing{display:flex;flex-wrap:wrap;gap:5px;margin:0;padding:0;list-style:none;min-height:54px}" +
  ".dsh-ing li{font-size:11px;padding:4px 9px;border-radius:6px;background:var(--color-background,#FBF7F6);color:var(--color-heading,#221E1E)}" +
  ".dsh-react{display:flex;gap:12px;margin-top:18px}" +
  ".dsh-like{display:flex;align-items:center;gap:8px;height:34px;padding:0 14px 0 10px;border-radius:99px;font-size:10.5px;font-weight:600;" +
  "background:var(--color-background,#FBF7F6);color:var(--color-heading,#221E1E);transition:background .25s}" +
  ".dsh-meh{width:34px;height:34px;display:grid;place-items:center;border-radius:99px;background:var(--color-background,#FBF7F6);color:var(--color-heading,#221E1E)}" +
  ".dsh-react .dsh-ico{width:16px;height:16px}" +
  ".dsh-react [aria-pressed=true] .dsh-ico{fill:var(--color-primary,#66142A);color:var(--color-primary,#66142A)}" +
  ".dsh-strip{position:absolute;left:130px;top:362px;width:550px;height:122px;display:flex;align-items:center}" +
  ".dsh-arrow{width:36px;height:36px;display:grid;place-items:center;flex:none;color:var(--color-heading,#221E1E)}" +
  ".dsh-arrow svg{width:12px;height:16px;fill:currentColor}" +
  ".dsh-win{position:relative;width:" +
  ITEM * VISIBLE +
  "px;height:122px;overflow:hidden;flex:none;margin:0 2px;" +
  "-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent)}" +
  ".dsh-track{position:absolute;left:0;top:0;display:flex;transition:transform .6s cubic-bezier(.65,0,.35,1)}" +
  ".dsh-th{width:" +
  ITEM +
  "px;height:122px;display:flex;justify-content:center;padding-top:3px}" +
  ".dsh-th .dsh-btn{width:84px;height:116px;border-radius:6px;display:flex;flex-direction:column;align-items:center;gap:7px;padding-top:9px;transition:background .45s}" +
  ".dsh-th .dsh-btn[aria-current]{background:var(--color-section,#F3EBE7);box-shadow:0 10px 24px -16px rgba(34,30,30,.28)}" +
  ".dsh-th img{width:56px;height:56px;max-width:none;object-fit:contain;filter:drop-shadow(0 4px 6px rgba(34,30,30,.18));transition:transform .45s}" +
  ".dsh-th .dsh-btn[aria-current] img{transform:scale(1.06)}" +
  ".dsh-th span{font-size:10px;line-height:1.25;text-align:center;font-weight:600;color:var(--color-heading,#221E1E);max-width:78px}" +
  ".dsh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  "@container (max-width:639px){" +
  ".dsh-canvas{position:relative;left:auto;top:auto;width:100%;height:auto;transform:none;display:flex;flex-direction:column;align-items:center;padding:14px 16px 18px}" +
  ".dsh-arc{width:200%;height:auto;left:-60%;top:-30px}" +
  ".dsh-top{position:relative;left:auto;top:auto;align-self:flex-end}" +
  ".dsh-pager{left:14px;top:150px}" +
  ".dsh-plates{position:relative;left:auto;top:auto;width:min(48vw,28svh);height:min(48vw,28svh);margin-top:0}" +
  ".dsh-orbit>img{width:100%;height:100%}" +
  ".dsh-head{position:relative;left:auto;top:auto;width:100%;height:122px;margin-top:8px}" +
  ".dsh-hd{text-align:center;transform:scale(.76);transform-origin:50% 0}" +
  ".dsh-acts{position:relative;left:auto;top:auto;margin-top:4px}" +
  ".dsh-card{position:relative;left:auto;top:auto;width:100%;max-width:420px;margin-top:12px}" +
  ".dsh-strip{display:none}" +
  "}" +
  "@media (prefers-reduced-motion:reduce){.dsh-track,.dsh-dot,.dsh-dot i,.dsh-th .dsh-btn,.dsh-th img,.dsh-like{transition:none}}";

const HIDE_1 = "inset(0% 0% 0% 100%)";
const HIDE_2 = "inset(0% 100% 0% 0%)";
const SHOW = "inset(0% 0% 0% 0%)";

const Icon = {
  close: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ),
  play: (
    <svg className="dsh-ico dsh-fill" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3.5v17l14-8.5z" />
    </svg>
  ),
  order: (
    <svg className="dsh-ico dsh-fill" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 7h12l1 13H5L6 7Zm3-1a3 3 0 0 1 6 0" />
    </svg>
  ),
  up: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 10v10H3.5V10zM7 10l4-7c1.6 0 2.6 1.2 2.2 2.8L12.6 9H19a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 20H7" />
    </svg>
  ),
  down: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17 14V4h3.5v10zM17 14l-4 7c-1.6 0-2.6-1.2-2.2-2.8l.6-3.2H5a2 2 0 0 1-2-2.3l1.3-7A2 2 0 0 1 6.3 4H17" />
    </svg>
  ),
};

export function DishOrbitCarousel({
  dishes,
  initialIndex = 0,
  height = "100svh",
  backdrop,
  loop = true,
  enableScroll = false,
  onPlay,
  onOrder,
  onChange,
  onClose,
  className = "",
}) {
  const n = dishes.length;
  const safeInitial = wrapIndex(initialIndex, n);
  const [index, setIndex] = useState(safeInitial);
  const [tab, setTab] = useState("overview");
  const [liked, setLiked] = useState({});
  const [disliked, setDisliked] = useState({});

  const trackRef = useRef(null);
  const rootRef = useRef(null);
  const stRef = useRef(null);
  const segRef = useRef(safeInitial);
  const indexRef = useRef(safeInitial);
  const onChangeRef = useRef(onChange);
  const orbits = useRef([]);
  const heads = useRef([]);
  const bodies = useRef([]);
  const arcRef = useRef(null);
  const arc = useRef({ a0: 0, a1: 0 });
  const shown = useRef(-1);
  const dirRef = useRef(1);
  const tlRef = useRef(null);
  const reducedRef = useRef(false);
  const swipe = useRef(null);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const fit = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      el.style.setProperty("--dsh-s", String(Math.min(w / 960, h / 520, 1.45)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => {
      reducedRef.current = mq.matches;
    };
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useLayoutEffect(() => {
    const from = shown.current;
    const to = index;
    const parts = (i) => {
      const head = heads.current[i];
      return {
        orbit: orbits.current[i],
        head,
        eye: head && head.querySelector(".dsh-eye"),
        t1: head && head.querySelector(".dsh-t1"),
        t2: head && head.querySelector(".dsh-t2"),
        body: bodies.current[i],
      };
    };
    const drawArc = () =>
      arcRef.current?.setAttribute(
        "d",
        arcPath(arc.current.a0, arc.current.a1, ORBIT_X, ORBIT_Y, ORBIT_R, 118),
      );
    const rest = arcRest(to);
    const tint = "#E8DAD2";

    if (tlRef.current) tlRef.current.progress(1).kill();
    const b = parts(to);

    if (from === -1 || from === to || reducedRef.current) {
      for (let i = 0; i < n; i++) {
        if (i !== to) {
          const p = parts(i);
          gsap.set([p.orbit, p.head, p.body], { autoAlpha: 0 });
        }
      }
      gsap.set([b.orbit, b.head, b.body, b.eye], {
        autoAlpha: 1,
        rotation: 0,
        y: 0,
      });
      gsap.set(b.t1, { clipPath: SHOW });
      gsap.set(b.t2, { clipPath: SHOW });
      arc.current.a0 = rest[0];
      arc.current.a1 = rest[1];
      drawArc();
      if (arcRef.current) gsap.set(arcRef.current, { fill: tint });
      shown.current = to;
      return;
    }

    const a = parts(from);
    for (let i = 0; i < n; i++) {
      if (i !== from && i !== to) {
        const p = parts(i);
        gsap.set([p.orbit, p.head, p.body], { autoAlpha: 0, rotation: 0 });
      }
    }
    const d = dirRef.current;
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(a.orbit, { autoAlpha: 0, rotation: 0 });
        tlRef.current = null;
      },
    });
    tlRef.current = tl;

    tl.to(a.orbit, { rotation: 76 * d, duration: 0.56, ease: "power2.in" }, 0)
      .to(a.orbit, { autoAlpha: 0, duration: 0.28, ease: "power1.out" }, 0.28)
      .set(a.orbit, { autoAlpha: 0, rotation: 0 }, 0.56)
      .set(b.orbit, { autoAlpha: 0, rotation: -80 * d }, 0.24)
      .to(b.orbit, { rotation: 0, duration: 0.96, ease: "power3.out" }, 0.24)
      .to(b.orbit, { autoAlpha: 1, duration: 0.34, ease: "power2.out" }, 0.28);

    tl.to(a.t1, { clipPath: HIDE_1, duration: 0.42, ease: "power2.in" }, 0)
      .to(a.t2, { clipPath: HIDE_2, duration: 0.42, ease: "power2.in" }, 0.06)
      .to(a.eye, { autoAlpha: 0, duration: 0.25 }, 0)
      .set(a.head, { autoAlpha: 0 }, 0.5)
      .set(b.head, { autoAlpha: 1 }, 0.5)
      .fromTo(
        b.eye,
        { autoAlpha: 0, y: 6 },
        { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" },
        0.55,
      )
      .fromTo(
        b.t1,
        { clipPath: HIDE_1 },
        { clipPath: SHOW, duration: 0.7, ease: "power3.out" },
        0.55,
      )
      .fromTo(
        b.t2,
        { clipPath: HIDE_2 },
        { clipPath: SHOW, duration: 0.7, ease: "power3.out" },
        0.62,
      );

    tl.to(a.body, { autoAlpha: 0, y: -6, duration: 0.3, ease: "power1.in" }, 0.05).set(
      b.body,
      { autoAlpha: 1, y: 0 },
      0.4,
    );
    if (b.body) {
      tl.fromTo(
        b.body.children,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" },
        0.4,
      );
    }

    tl.to(
      arc.current,
      {
        a0: ARC_SWEEP[0],
        a1: ARC_SWEEP[1],
        duration: 0.6,
        ease: "power2.inOut",
        onUpdate: drawArc,
      },
      0,
    ).to(
      arc.current,
      {
        a0: rest[0],
        a1: rest[1],
        duration: 0.85,
        ease: "power3.out",
        onUpdate: drawArc,
      },
      0.6,
    );
    if (arcRef.current) {
      tl.to(arcRef.current, { fill: tint, duration: 1.1, ease: "power1.inOut" }, 0.1);
    }
    shown.current = to;
  }, [index, n, dishes]);

  useEffect(() => () => tlRef.current?.kill(), []);

  const select = (next, dir) => {
    if (next === indexRef.current) return;
    dirRef.current = dir;
    indexRef.current = next;
    setIndex(next);
    onChangeRef.current?.(next);
  };

  const steps = scrollSteps(n, loop);
  useEffect(() => {
    if (!enableScroll) return undefined;
    const track = trackRef.current;
    if (!track || steps < 1) return undefined;
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      snap: {
        snapTo: 1 / steps,
        duration: { min: 0.3, max: 0.8 },
        delay: 0.08,
        ease: "power2.inOut",
      },
      onUpdate: (self) => {
        if (loop && self.progress >= 1 && self.direction > 0) {
          segRef.current = 0;
          self.scroll(self.start + 1);
          select(0, 1);
          return;
        }
        const seg = Math.round(self.progress * steps);
        if (seg === segRef.current) return;
        const dir = seg > segRef.current ? 1 : -1;
        segRef.current = seg;
        select(wrapIndex(seg, n), dir);
      },
    });

    let raf = 0;
    const onWheel = (e) => {
      const y = trigger.scroll();
      if (!loop || e.deltaY >= 0 || y < trigger.start - 1 || y > trigger.start + 1) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        segRef.current = n - 1;
        trigger.scroll(trigger.start + ((trigger.end - trigger.start) * (n - 1)) / steps);
        select(n - 1, -1);
      });
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    stRef.current = trigger;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      trigger.kill();
      stRef.current = null;
    };
  }, [enableScroll, steps, loop, n]);

  const go = (to, dir) => {
    if (n < 2) return;
    const next = wrapIndex(to, n);
    if (next === index) return;
    const st = stRef.current;
    const y = st ? st.scroll() : 0;
    if (st && y >= st.start - 1 && y <= st.end + 1) {
      const seg = segmentFor(next, segRef.current, n, loop);
      segRef.current = seg;
      st.scroll(st.start + ((st.end - st.start) * seg) / steps);
    }
    select(next, dir ?? stepDirection(index, next, n));
  };

  const step = (d) => go(index + d, d);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Escape" && onClose) {
      e.preventDefault();
      onClose();
    }
  };

  const onPointerDown = (e) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.4) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const start = stripStart(index, n, VISIBLE);
  const dish = dishes[index];

  const outerStyle = enableScroll
    ? { height: "calc(" + height + " * " + (1 + steps * SCROLL_PER_DISH) + ")" }
    : { height };

  return (
    <div
      ref={trackRef}
      className={"dsh-trk" + (className ? " " + className : "")}
      style={outerStyle}
    >
      <div
        ref={rootRef}
        className="dsh-root"
        style={{ height }}
        role="region"
        aria-roledescription="carousel"
        aria-label="United Thamizhagam FC Official Club Merch"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <style>{CSS}</style>
        {backdrop ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="dsh-bd" src={backdrop} alt="" width={1200} height={900} />
        ) : null}
        {backdrop ? <div className="dsh-dim" /> : null}
        {backdrop ? <div className="dsh-wash" /> : null}

        <div className="dsh-canvas">
          <svg className="dsh-arc" viewBox="0 0 960 520" aria-hidden="true">
            <path ref={arcRef} style={{ opacity: 0.28 }} />
          </svg>

          {onClose ? (
            <div className="dsh-top">
              <button
                type="button"
                className="dsh-btn"
                aria-label="Close product card"
                onClick={onClose}
              >
                {Icon.close}
              </button>
            </div>
          ) : null}

          <div className="dsh-pager" role="tablist" aria-label="Choose a product">
            {dishes.map((d, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                className="dsh-btn dsh-dot"
                aria-selected={i === index}
                aria-current={i === index ? "true" : undefined}
                aria-label={d.title + " " + d.subtitle}
                onClick={() => go(i)}
              >
                <i />
              </button>
            ))}
          </div>

          <div
            className="dsh-plates"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              swipe.current = null;
            }}
          >
            {dishes.map((d, i) => (
              <div
                key={i}
                ref={(el) => {
                  orbits.current[i] = el;
                }}
                className="dsh-orbit"
                aria-hidden={i !== index}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.image}
                  alt={d.alt ?? d.title + " " + d.subtitle}
                  width={255}
                  height={255}
                  draggable={false}
                />
              </div>
            ))}
          </div>

          <div className="dsh-head" aria-live="polite">
            {dishes.map((d, i) => (
              <div
                key={i}
                ref={(el) => {
                  heads.current[i] = el;
                }}
                className="dsh-hd"
                aria-hidden={i !== index}
              >
                <p className="dsh-eye">{d.eyebrow ?? "#" + (i + 1) + " Club Edition"}</p>
                <h2 style={{ margin: 0, font: "inherit" }}>
                  <span
                    className="dsh-t1"
                    style={{
                      fontSize: fitSize(d.title.length, 46, 336, 0.72) + "px",
                    }}
                  >
                    {d.title}
                  </span>
                  <span
                    className="dsh-t2"
                    style={{
                      fontSize: fitSize(d.subtitle.length, 50, 336, 0.74) + "px",
                    }}
                  >
                    {d.subtitle}
                  </span>
                </h2>
              </div>
            ))}
          </div>

          <div className="dsh-acts">
            <button type="button" className="dsh-btn" onClick={() => dish && onPlay?.(dish, index)}>
              {Icon.play}Kit Film
            </button>
            <button
              type="button"
              className="dsh-btn"
              onClick={() => dish && onOrder?.(dish, index)}
            >
              {Icon.order}Reserve Kit
            </button>
          </div>

          <div className="dsh-card">
            <div className="dsh-tabs" role="tablist" aria-label="Kit details">
              {["overview", "specs"].map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  className="dsh-btn dsh-tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                >
                  {t === "overview" ? "Overview" : "Specs"}
                </button>
              ))}
            </div>
            <div className="dsh-bodies">
              {dishes.map((d, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    bodies.current[i] = el;
                  }}
                  className="dsh-body"
                  aria-hidden={i !== index}
                >
                  <div className="dsh-rate">
                    <div className="dsh-badge">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                      </svg>
                    </div>
                    <span
                      className="dsh-num"
                      aria-label={"Rated " + d.rating.toFixed(1) + " out of 5"}
                    >
                      {d.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="dsh-chef">{d.studio ?? d.chef}</p>
                  <p className="dsh-kit">
                    {d.collection ?? d.kitchen ?? "United Thamizhagam FC Kit Lab"}
                  </p>
                  {tab === "overview" || !(d.specs?.length || d.ingredients?.length) ? (
                    <p className="dsh-desc">{d.description}</p>
                  ) : (
                    <ul className="dsh-ing">
                      {(d.specs ?? d.ingredients).map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                  <div className="dsh-react">
                    <button
                      type="button"
                      className="dsh-btn dsh-like"
                      aria-pressed={!!liked[i]}
                      tabIndex={i === index ? 0 : -1}
                      onClick={() => {
                        setLiked((s) => ({ ...s, [i]: !s[i] }));
                        setDisliked((s) => ({ ...s, [i]: false }));
                      }}
                    >
                      {Icon.up}
                      {d.likes + (liked[i] ? 1 : 0)} fans
                    </button>
                    <button
                      type="button"
                      className="dsh-btn dsh-meh"
                      aria-pressed={!!disliked[i]}
                      aria-label="Pass"
                      tabIndex={i === index ? 0 : -1}
                      onClick={() => {
                        setDisliked((s) => ({ ...s, [i]: !s[i] }));
                        setLiked((s) => ({ ...s, [i]: false }));
                      }}
                    >
                      {Icon.down}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dsh-strip">
            <button
              type="button"
              className="dsh-btn dsh-arrow"
              aria-label="Previous product"
              onClick={() => step(-1)}
            >
              <svg viewBox="0 0 12 16" aria-hidden="true">
                <path d="M11 0v16L0 8z" />
              </svg>
            </button>
            <div className="dsh-win">
              <div
                className="dsh-track"
                style={{ transform: "translateX(" + -start * ITEM + "px)" }}
              >
                {dishes.map((d, i) => (
                  <div key={i} className="dsh-th">
                    <button
                      type="button"
                      className="dsh-btn"
                      aria-current={i === index ? "true" : undefined}
                      onClick={() => go(i)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={d.image} alt="" width={56} height={56} draggable={false} />
                      <span>{d.label ?? d.title + " " + d.subtitle}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="dsh-btn dsh-arrow"
              aria-label="Next product"
              onClick={() => step(1)}
            >
              <svg viewBox="0 0 12 16" aria-hidden="true">
                <path d="M1 0v16l11-8z" />
              </svg>
            </button>
          </div>
        </div>
        <p className="dsh-sr" aria-live="polite">
          {dish
            ? "Product " + (index + 1) + " of " + n + ": " + dish.title + " " + dish.subtitle
            : ""}
        </p>
      </div>
    </div>
  );
}

export default DishOrbitCarousel;
