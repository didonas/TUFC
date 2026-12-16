"use client";

import * as React from "react";
import { MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

function splitText(text) {
  const words = text.split(" ").map((word) => word.concat(" "));
  const characters = words.map((word) => word.split("")).flat(1);

  return {
    words,
    characters,
  };
}

const HoverSliderContext = React.createContext(undefined);

export function useHoverSliderContext() {
  const context = React.useContext(HoverSliderContext);
  if (context === undefined) {
    throw new Error("useHoverSliderContext must be used within a HoverSlider");
  }
  return context;
}

export const HoverSlider = React.forwardRef(
  ({ children, className, slideCount = 0, autoplayMs = 0, ...props }, ref) => {
    const [activeSlide, setActiveSlide] = React.useState(0);
    const [prevSlide, setPrevSlide] = React.useState(0);
    const [paused, setPaused] = React.useState(false);

    const changeSlide = React.useCallback((index) => {
      setActiveSlide((current) => {
        if (current === index) {
          return current;
        }
        setPrevSlide(current);
        return index;
      });
    }, []);

    React.useEffect(() => {
      if (!autoplayMs || slideCount <= 1 || paused) {
        return undefined;
      }

      const timer = window.setInterval(() => {
        setActiveSlide((current) => {
          setPrevSlide(current);
          return (current + 1) % slideCount;
        });
      }, autoplayMs);

      return () => window.clearInterval(timer);
    }, [autoplayMs, slideCount, paused]);

    return (
      <HoverSliderContext.Provider value={{ activeSlide, prevSlide, changeSlide }}>
        <div
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className={className}
          {...props}
        >
          {children}
        </div>
      </HoverSliderContext.Provider>
    );
  },
);
HoverSlider.displayName = "HoverSlider";

export const TextStaggerHover = React.forwardRef(
  ({ text, index, className, onClick, ...props }, ref) => {
    const { activeSlide, changeSlide } = useHoverSliderContext();
    const { characters } = splitText(text);
    const isActive = activeSlide === index;

    const handleActivate = () => changeSlide(index);

    return (
      <span
        className={cn("relative inline-block origin-bottom overflow-hidden", className)}
        {...props}
        ref={ref}
        onMouseEnter={handleActivate}
        onClick={(e) => {
          handleActivate();
          onClick?.(e);
        }}
      >
        {characters.map((char, charIndex) => (
          <span key={`${char}-${charIndex}`} className="relative inline-block overflow-hidden">
            <MotionConfig
              transition={{
                delay: charIndex * 0.025,
                duration: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <motion.span
                className="inline-block opacity-35"
                initial={{ y: "0%" }}
                animate={isActive ? { y: "-110%" } : { y: "0%" }}
              >
                {char}
                {char === " " && charIndex < characters.length - 1 && <>&nbsp;</>}
              </motion.span>

              <motion.span
                className="absolute left-0 top-0 inline-block text-primary opacity-100"
                initial={{ y: "110%" }}
                animate={isActive ? { y: "0%" } : { y: "110%" }}
              >
                {char === " " && charIndex < characters.length - 1 ? <>&nbsp;</> : char}
              </motion.span>
            </MotionConfig>
          </span>
        ))}
      </span>
    );
  },
);
TextStaggerHover.displayName = "TextStaggerHover";

export const clipPathVariants = {
  visible: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  },
  hidden: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0px)",
  },
};

export const HoverSliderImageWrap = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "grid overflow-hidden [&>*]:col-start-1 [&>*]:col-end-1 [&>*]:row-start-1 [&>*]:row-end-1 [&>*]:size-full",
        className,
      )}
      {...props}
    />
  );
});
HoverSliderImageWrap.displayName = "HoverSliderImageWrap";

export const HoverSliderImage = React.forwardRef(
  ({ index, imageUrl, className, alt = "", ...props }, ref) => {
    const { activeSlide, prevSlide } = useHoverSliderContext();
    const isActive = activeSlide === index;
    const isPrev = prevSlide === index && prevSlide !== activeSlide;

    return (
      <motion.img
        src={imageUrl}
        alt={alt}
        className={cn("inline-block size-full object-cover align-middle", className)}
        style={{ zIndex: isActive ? 20 : isPrev ? 10 : 0 }}
        transition={{ ease: [0.33, 1, 0.68, 1], duration: isActive ? 0.8 : 0 }}
        variants={clipPathVariants}
        initial={index === 0 ? "visible" : "hidden"}
        animate={isActive || isPrev ? "visible" : "hidden"}
        ref={ref}
        {...props}
      />
    );
  },
);
HoverSliderImage.displayName = "HoverSliderImage";
