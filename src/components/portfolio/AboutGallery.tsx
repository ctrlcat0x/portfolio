"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import illustration from "../../../public/abc.webp";
import beanie from "../../../public/about/gallery-beanie.png";
import comic from "../../../public/about/gallery-comic.png";
import portrait from "../../../public/about/gallery-portrait.png";

const slides = [
  {
    image: portrait,
    alt: "Portrait beside a staircase and a wall of framed photographs",
  },
  {
    image: illustration,
    alt: "Illustration of three overlapping circles labeled a, b, and c",
  },
  {
    image: beanie,
    alt: "Portrait wearing glasses, a blue beanie, and an Oswald shirt",
  },
  {
    image: comic,
    alt: "Red Spider-Man comic illustration with a thought bubble",
  },
];

const positions = slides.map((_, index) => index);

export function AboutGallery() {
  const rail = useRef<HTMLElement>(null);
  const target = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [loopReady, setLoopReady] = useState(false);

  useLayoutEffect(() => {
    setLoopReady(true);
  }, []);

  useLayoutEffect(() => {
    if (loopReady && rail.current) {
      rail.current.scrollTo({
        left: rail.current.clientWidth,
        behavior: "instant",
      });
    }
  }, [loopReady]);

  function move(direction: number) {
    const track = rail.current;
    if (!track || !loopReady) return;
    const position =
      target.current ?? Math.round(track.scrollLeft / track.clientWidth);
    const next = Math.max(0, Math.min(slides.length + 1, position + direction));
    target.current = next;
    // Update the counter with the click; the scroll end event would lag behind
    // the smooth scroll and leave the badge showing the previous slide.
    setIndex((next - 1 + slides.length) % slides.length);
    track.scrollTo({ left: next * track.clientWidth, behavior: "auto" });
  }

  function settle(track: HTMLElement) {
    const width = track.clientWidth;
    if (!width || !loopReady) return;
    const position = Math.round(track.scrollLeft / width);
    const next = (position - 1 + slides.length) % slides.length;
    target.current = null;
    setIndex(next);

    // The two end slides mirror the opposite end, so this jump is invisible.
    if (position === 0 || position === slides.length + 1) {
      track.scrollTo({ left: (next + 1) * width, behavior: "instant" });
    }
  }

  const buttonClass =
    "absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-portfolio-panel text-portfolio-text shadow-sm hover:bg-portfolio-raised";
  const frames = loopReady ? [slides.length - 1, ...positions, 0] : positions;

  return (
    <section
      aria-label="About gallery"
      aria-roledescription="carousel"
      className="relative aspect-[6/7] w-full max-w-lg justify-self-center overflow-hidden rounded-2xl bg-[#e4e5e9] min-[72rem]:max-w-none"
    >
      <section
        ref={rail}
        aria-label="Gallery slides"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: Users can navigate the scrollable track with arrow keys.
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }}
        onScrollEnd={(event) => settle(event.currentTarget)}
        className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:-outline-offset-4! motion-safe:scroll-smooth"
      >
        {frames.map((slideIndex, position) => {
          const slide = slides[slideIndex];
          const clone =
            loopReady && (position === 0 || position === frames.length - 1);
          return (
            <div
              key={clone ? `clone-${slideIndex}` : slide.alt}
              aria-hidden={clone || index !== slideIndex || undefined}
              className="relative h-full w-full shrink-0 snap-start snap-always"
            >
              <Image
                src={slide.image}
                alt={clone ? "" : slide.alt}
                fill
                draggable={false}
                placeholder="blur"
                loading={slideIndex === 0 && !clone ? "eager" : "lazy"}
                sizes="(min-width: 72rem) 30vw, (min-width: 34rem) 512px, 95vw"
                className={
                  slide.image === illustration
                    ? "pointer-events-none object-contain p-[16%]"
                    : "pointer-events-none select-none object-cover"
                }
              />
            </div>
          );
        })}
      </section>
      <p
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none absolute top-3 right-3 rounded-md bg-portfolio-text px-2 py-1 text-xs font-medium tabular-nums text-portfolio-panel"
      >
        {index + 1}/{slides.length}
        <span className="sr-only"> {slides[index].alt}</span>
      </p>
      <button
        type="button"
        aria-label="Previous image"
        onClick={() => move(-1)}
        className={`${buttonClass} left-3`}
      >
        <Icon name="down" className="rotate-90" />
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={() => move(1)}
        className={`${buttonClass} right-3`}
      >
        <Icon name="down" className="-rotate-90" />
      </button>
    </section>
  );
}
