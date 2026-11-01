import { useCallback, useEffect, useRef, useState } from "react";

import type { ReactNode } from "react";

interface SliderProps {
  slides: ReactNode[];
  className?: string;
  /** Milliseconds between automatic advances; 0 disables autoplay. */
  autoplayDelay?: number;
  /** Slide transition duration in milliseconds. */
  duration?: number;
}

/**
 * Replaces the legacy slider widget: sliding transition, arrows, dot nav,
 * autoplay and wrap-around, matching the attributes the export carried
 * (data-animation="slide", data-autoplay, data-delay, data-infinite).
 *
 * Autoplay pauses on hover and respects prefers-reduced-motion.
 */
export default function Slider({
  slides,
  className = "",
  autoplayDelay = 4000,
  duration = 500,
}: SliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const timer = useRef<number | undefined>(undefined);

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (!autoplayDelay || paused || count < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    timer.current = window.setTimeout(() => go(index + 1), autoplayDelay);
    return () => window.clearTimeout(timer.current);
  }, [index, paused, autoplayDelay, count, go]);

  return (
    <div
      className={`${className} w-slider`.trim()}
      role="region"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="w-slider-mask" style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            width: `${count * 100}%`,
            transform: `translateX(-${(index * 100) / count}%)`,
            transition: `transform ${duration}ms ease`,
          }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              className="w-slide"
              style={{ width: `${100 / count}%`, flex: "0 0 auto" }}
              aria-hidden={i !== index}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <div
        className="w-slider-arrow-left"
        role="button"
        tabIndex={0}
        aria-label="Previous slide"
        onClick={() => go(index - 1)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && go(index - 1)}
      >
        <div className="w-icon-slider-left"></div>
      </div>
      <div
        className="w-slider-arrow-right"
        role="button"
        tabIndex={0}
        aria-label="Next slide"
        onClick={() => go(index + 1)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && go(index + 1)}
      >
        <div className="w-icon-slider-right"></div>
      </div>

      {/* Screen-reader announcement of the current slide, as the legacy runtime wrote it. */}
      <div className="w-slider-aria-label" aria-live="polite">
        Slide {index + 1} of {count}
      </div>

      <div className="slide-nav w-slider-nav w-round">
        {slides.map((_, i) => (
          <div
            key={i}
            role="button"
            tabIndex={0}
            aria-label={`Slide ${i + 1}`}
            className={`w-slider-dot${i === index ? " w-active" : ""}`}
            onClick={() => go(i)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && go(i)}
          />
        ))}
      </div>
    </div>
  );
}
