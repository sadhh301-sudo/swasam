"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * Native scroll-snap helpers shared by every SWASAM carousel.
 *
 * Swiping is handled by the browser (overflow-x + scroll-snap), which gives
 * real momentum on Android and iPhone and leaves vertical page scrolling alone.
 * React only observes the scroll position (to update the active dot) and
 * scrolls the track when an arrow or dot is pressed.
 */
export function useSnapTrack(count: number) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef(0);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    if (slides.length === 0) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    let next = 0;

    if (maxScroll <= 1) {
      next = 0; // track is not scrollable (e.g. desktop grid)
    } else if (track.scrollLeft <= 2) {
      next = 0;
    } else if (track.scrollLeft >= maxScroll - 2) {
      next = slides.length - 1;
    } else {
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let bestDistance = Infinity;
      slides.forEach((slide, index) => {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const distance = Math.abs(slideCenter - trackCenter);
        if (distance < bestDistance) {
          bestDistance = distance;
          next = index;
        }
      });
    }

    setActive(next);
  }, []);

  // Attach to the track's onScroll. Throttled to one measurement per frame.
  const onScroll = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(measure);
  }, [measure]);

  useEffect(() => {
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frameRef.current);
    };
  }, [onScroll]);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(index, count - 1));
      const slide = track.children[clamped] as HTMLElement | undefined;
      if (!slide) return;
      const left =
        slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      track.scrollTo({
        left: Math.max(0, left),
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [count]
  );

  return { trackRef, active, goTo, onScroll };
}

export function SwasamCarouselDots({
  count,
  active,
  onSelect,
  label,
}: {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-center">
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`${label} ${index + 1} of ${count}`}
          aria-current={index === active ? "true" : undefined}
          onClick={() => onSelect(index)}
          className="flex h-8 items-center justify-center px-1"
        >
          <span
            className={`block h-2 rounded-full transition-all duration-300 ${
              index === active ? "w-6 bg-cyan-400" : "w-2 bg-slate-700"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

const arrowButtonClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-sm font-bold text-slate-200 transition hover:border-cyan-500/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-800 disabled:hover:text-slate-200";

/**
 * Drop-in wrapper: on phones and small tablets (below `md`) the children become
 * a swipeable one-card-per-view carousel with arrows and dots. From `md` up the
 * children render in the original grid, so desktop is unchanged.
 *
 * `desktopClassName` carries the original md+ grid classes, for example
 * "md:grid-cols-2 lg:grid-cols-3 lg:gap-8".
 */
export function SwasamMobileCarousel({
  label,
  desktopClassName = "",
  children,
}: {
  label: string;
  desktopClassName?: string;
  children: ReactNode;
}) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const { trackRef, active, goTo, onScroll } = useSnapTrack(count);

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={trackRef}
        onScroll={onScroll}
        className={`relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:snap-none md:gap-6 md:overflow-visible md:pb-0 ${desktopClassName}`}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
            className="w-full min-w-0 shrink-0 snap-center snap-always md:w-auto md:shrink [&>*]:h-full"
          >
            {slide}
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="mt-5 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous card"
            className={arrowButtonClass}
          >
            ←
          </button>
          <SwasamCarouselDots
            count={count}
            active={active}
            onSelect={goTo}
            label={`${label}: go to card`}
          />
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === count - 1}
            aria-label="Next card"
            className={arrowButtonClass}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
