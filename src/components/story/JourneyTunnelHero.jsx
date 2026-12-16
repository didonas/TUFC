"use client";

import { ChevronDown } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./JourneyTunnelHero.module.css";

const FOOTBALL_IMAGES = ["/images/football-classic.png", "/images/football-heritage.png"];

const FOOTBALL_COUNT = 9;

const TUNNEL_FOOTBALLS = Array.from({ length: FOOTBALL_COUNT }, (_, i) => {
  const goldenAngle = i * 137.5 * (Math.PI / 180);
  const radiusFactorX = 0.34 + (i % 3) * 0.06;
  const radiusFactorY = 0.3 + (i % 2) * 0.08;

  return {
    src: FOOTBALL_IMAGES[i % FOOTBALL_IMAGES.length],
    angleCos: Math.cos(goldenAngle),
    angleSin: Math.sin(goldenAngle),
    radiusFactorX,
    radiusFactorY,
    baseRotationZ: (i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 8),
    spinDirection: i % 2 === 0 ? 1 : -1,
    sizeFactor: 0.85 + (i % 3) * 0.16,
    index: i,
  };
});

const SPRING_CONFIG = { stiffness: 60, damping: 25, mass: 0.5 };

function useCameraParallax(enabled) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return undefined;

    const onMove = (event) => {
      rawX.set((event.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((event.clientY / window.innerHeight - 0.5) * 2);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);

  return { x, y };
}

function TunnelFootball({ ball, progress, pointer, total, stage, reduceMotion }) {
  const staggerSpan = 0.55;
  const start = (ball.index / total) * (1 - staggerSpan);
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const farZ = stage.isMobile ? -1200 : -1700;
  const nearZ = stage.isMobile ? 350 : 500;
  const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

  const opacity = useTransform(localProgress, [0, 0.18, 0.82, 0.98], [0, 1, 1, 0]);
  const spinDeg = useTransform(
    localProgress,
    [0, 1],
    [ball.baseRotationZ, ball.baseRotationZ + (reduceMotion ? 0 : ball.spinDirection * 220)],
  );

  const baseSize = stage.isMobile
    ? Math.max(96, Math.min(136, stage.width * 0.28))
    : Math.max(132, Math.min(200, stage.width * 0.135));
  const ballSize = Math.round(baseSize * ball.sizeFactor);

  const baseX = ball.angleCos * (stage.width * ball.radiusFactorX);
  const baseY = ball.angleSin * (stage.height * ball.radiusFactorY);
  const panStrength = stage.isMobile ? 20 : 45;

  const transform = useTransform(
    [z, spinDeg, pointer.x, pointer.y],
    ([currZ, currSpin, px, py]) => {
      const offsetX = baseX - px * panStrength;
      const offsetY = baseY - py * panStrength;
      return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${currSpin}deg)`;
    },
  );

  return (
    <motion.div
      style={{
        width: ballSize,
        height: ballSize,
        transform,
        opacity,
        zIndex: ball.index + 1,
      }}
      className={styles.footballNode}
    >
      <Image
        src={ball.src}
        alt=""
        width={ballSize}
        height={ballSize}
        draggable={false}
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}

export function JourneyTunnelHero() {
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const [stage, setStage] = useState({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.0001,
  });

  const tunnelProgress = useTransform(smoothProgress, [0, 0.78], [0.12, 1]);
  const sectionFadeOut = useTransform(smoothProgress, [0.7, 0.98], [1, 0]);
  const titleScale = useTransform(smoothProgress, [0, 0.72], [0.88, 1.15]);
  const titleY = useTransform(smoothProgress, [0.68, 0.98], [0, -48]);
  const promptOpacity = useTransform(smoothProgress, [0, 0.16], [1, 0]);

  const pointer = useCameraParallax(!reduceMotion);

  return (
    <section ref={trackRef} className={styles.scrollTrack} aria-label="How and where we came from">
      <div className={styles.stickyStage}>
        <motion.div
          className={styles.contentFadeLayer}
          style={reduceMotion ? undefined : { opacity: sectionFadeOut }}
        >
          <div
            className={styles.spacePlane}
            style={{
              perspective: stage.isMobile ? "900px" : "1200px",
            }}
          >
            {TUNNEL_FOOTBALLS.map((ball) => (
              <TunnelFootball
                key={ball.index}
                ball={ball}
                progress={tunnelProgress}
                pointer={pointer}
                total={TUNNEL_FOOTBALLS.length}
                stage={stage}
                reduceMotion={Boolean(reduceMotion)}
              />
            ))}
          </div>

          <motion.div
            style={reduceMotion ? undefined : { scale: titleScale, y: titleY }}
            className={styles.centerCopy}
          >
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.28em] text-primary">
              Our Roots &amp; Origins
            </p>
            <h1
              className={`font-heading font-extrabold uppercase tracking-tight text-heading ${styles.heroTitle}`}
            >
              How &amp; Where
              <br />
              We Came From.
            </h1>
            <p className={`mt-5 max-w-md font-body text-text ${styles.subtitle}`}>
              Scroll through the years, pitches, and spirit that shaped United Thamizhagam FC from
              day one.
            </p>
          </motion.div>

          <motion.div style={{ opacity: promptOpacity }} className={styles.scrollPrompt}>
            <span className="font-body text-xs font-semibold uppercase tracking-[0.26em] text-primary">
              Scroll to Explore
            </span>
            <ChevronDown size={16} className="text-primary" aria-hidden="true" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
