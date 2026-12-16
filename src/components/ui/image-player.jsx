"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Sequential image frame player that cycles cleanly through an array of image URLs.
 */
export function ImagePlayer({
  images = [],
  interval = 500,
  loop = true,
  onComplete,
  renderImage,
  className = "",
  alt = "",
  ...props
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (images.length <= 1) return undefined;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        if (nextIndex >= images.length) {
          if (loop) return 0;
          onCompleteRef.current?.();
          return prevIndex;
        }
        return nextIndex;
      });
    }, interval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [images.length, interval, loop]);

  const safeIndex = images.length > 0 ? currentIndex % images.length : 0;
  const currentImage = useMemo(() => images[safeIndex], [images, safeIndex]);

  if (!images || images.length === 0) {
    return <div className="text-accent">No images available</div>;
  }

  if (renderImage) {
    return renderImage(currentImage, safeIndex);
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={currentImage} alt={alt} className={className} {...props} />
  );
}
