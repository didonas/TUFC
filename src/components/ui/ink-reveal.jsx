"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * InkReveal — renders a full-bleed canvas mask in `maskColor` that erodes
 * organically with wobbling ink stamps as the pointer moves, revealing whatever
 * sits underneath, then slowly heals back over `lifetime` ms.
 */
export default function InkReveal({
  maskColor = [251, 247, 246],
  brushSize = 128,
  lifetime = 1600,
  rStart = 10,
  rVary = 0.45,
  stampStep = 10,
  maxStamps = 200,
  segments = 36,
  wobble = [0.14, 0.08, 0.05],
  gradientInnerRadius = 0.2,
  gradientStops = [0.95, 0.88, 0],
  className = "",
  style,
}) {
  const canvasRef = useRef(null);
  const stampsRef = useRef([]);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const lastPosRef = useRef(null);
  const dimsRef = useRef({ w: 0, h: 0, dpr: 1 });
  const drawRef = useRef(null);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      runningRef.current = false;
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      runningRef.current = false;
      return;
    }

    const { w, h, dpr } = dimsRef.current;
    if (!w || !h) {
      runningRef.current = false;
      return;
    }

    const now = performance.now();
    const active = stampsRef.current.filter((s) => now - s.born < lifetime);
    stampsRef.current = active;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Paint solid mask layer
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = `rgb(${maskColor[0]}, ${maskColor[1]}, ${maskColor[2]})`;
    ctx.fillRect(0, 0, w, h);

    // Carve ink stamps using destination-out
    if (active.length > 0) {
      ctx.globalCompositeOperation = "destination-out";

      for (let i = 0; i < active.length; i += 1) {
        const stamp = active[i];
        const age = now - stamp.born;
        const progress = Math.min(1, Math.max(0, age / lifetime));
        // Fast expand at start, slow smooth fade-out toward end of lifetime
        const expand = 1 - Math.pow(1 - Math.min(1, progress * 4.5), 3);
        const fade = Math.pow(1 - progress, 1.45);
        const radius = rStart + (stamp.rmax - rStart) * expand;

        if (radius <= 0 || fade <= 0.005) continue;

        ctx.beginPath();
        for (let seg = 0; seg <= segments; seg += 1) {
          const theta = (seg / segments) * Math.PI * 2;
          const wave =
            1 +
            wobble[0] * Math.sin(theta * 3 + stamp.seed) +
            wobble[1] * Math.cos(theta * 5 - stamp.seed * 1.7) +
            wobble[2] * Math.sin(theta * 7 + stamp.seed * 2.3);
          const rr = radius * wave;
          const px = stamp.x + Math.cos(theta) * rr;
          const py = stamp.y + Math.sin(theta) * rr;
          if (seg === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();

        const grad = ctx.createRadialGradient(
          stamp.x,
          stamp.y,
          radius * gradientInnerRadius,
          stamp.x,
          stamp.y,
          radius * 1.2,
        );
        grad.addColorStop(0, `rgba(0,0,0,${gradientStops[0] * fade})`);
        grad.addColorStop(0.6, `rgba(0,0,0,${gradientStops[1] * fade})`);
        grad.addColorStop(1, `rgba(0,0,0,${gradientStops[2]})`);

        ctx.fillStyle = grad;
        ctx.fill();
      }
    }

    ctx.restore();

    if (active.length > 0) {
      rafRef.current = window.requestAnimationFrame(() => drawRef.current?.());
    } else {
      runningRef.current = false;
    }
  }, [gradientInnerRadius, gradientStops, lifetime, maskColor, rStart, segments, wobble]);

  useEffect(() => {
    drawRef.current = drawFrame;
  }, [drawFrame]);

  const startLoop = useCallback(() => {
    if (!runningRef.current) {
      runningRef.current = true;
      rafRef.current = window.requestAnimationFrame(() => drawRef.current?.());
    }
  }, []);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = parent.getBoundingClientRect();
    dimsRef.current = { w: rect.width, h: rect.height, dpr };

    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    drawFrame();
  }, [drawFrame]);

  useEffect(() => {
    resize();
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!parent) return undefined;

    const observer = new ResizeObserver(() => resize());
    observer.observe(parent);

    return () => {
      observer.disconnect();
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [resize]);

  const addStamp = useCallback(
    (x, y) => {
      const now = performance.now();
      const vary = 1 + (Math.random() * 2 - 1) * rVary;
      stampsRef.current.push({
        x,
        y,
        born: now,
        seed: Math.random() * Math.PI * 2,
        rmax: brushSize * vary,
      });
      if (stampsRef.current.length > maxStamps) {
        stampsRef.current.splice(0, stampsRef.current.length - maxStamps);
      }
      startLoop();
    },
    [brushSize, maxStamps, rVary, startLoop],
  );

  const handlePointerMove = useCallback(
    (e) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const prev = lastPosRef.current;
      if (!prev) {
        lastPosRef.current = { x, y };
        addStamp(x, y);
        return;
      }

      const dx = x - prev.x;
      const dy = y - prev.y;
      const dist = Math.hypot(dx, dy);
      if (dist < stampStep) return;

      const steps = Math.max(1, Math.floor(dist / stampStep));
      for (let i = 1; i <= steps; i += 1) {
        const t = i / steps;
        addStamp(prev.x + dx * t, prev.y + dy * t);
      }
      lastPosRef.current = { x, y };
    },
    [addStamp, stampStep],
  );

  const handlePointerLeave = useCallback(() => {
    lastPosRef.current = null;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className={`block h-full w-full touch-none ${className}`}
      style={style}
    />
  );
}
