"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import {
  type KeyboardEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  enableSectionSound,
  playBounceSound,
  playHoverSound,
} from "@/lib/sound";
import { cn } from "@/lib/utils";
import type { Discipline } from "./projects";

const dotSize = 6;
const duration = 0.45;
const ease = [0.22, 1, 0.36, 1] as const;

export function PageLinks({
  links,
  discipline,
  className,
}: {
  links: readonly { href: string; label: string }[];
  discipline?: Discipline;
  className?: string;
}) {
  const first = links[0]?.href;
  const [active, setActive] = useState(first);
  const rows = useRef(new Map<string, HTMLLIElement>());
  const previous = useRef<string | null>(null);
  const dotX = useMotionValue(0);
  const dotY = useMotionValue(0);
  const opacity = useMotionValue(0);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const row = rows.current.get(active);
    if (!row) return;

    function targetY(element: HTMLLIElement) {
      const ratio = window.devicePixelRatio || 1;
      return (
        Math.round(
          (element.offsetTop + (element.offsetHeight - dotSize) / 2) * ratio,
        ) / ratio
      );
    }

    const target = targetY(row);
    const distance = Math.abs(target - dotY.get());
    const changed = previous.current !== null && previous.current !== active;
    const animateChange = changed && distance > 0 && !reduceMotion;
    previous.current = active;
    opacity.set(1);

    const vertical = animateChange
      ? animate(dotY, target, { duration, ease })
      : null;
    const arc = animateChange
      ? animate(dotX, [0, -Math.min(20, distance * 0.6), 0], {
          duration,
          ease,
          times: [0, 0.4, 1],
        })
      : null;
    if (changed) playBounceSound();
    if (!animateChange) {
      dotY.set(target);
      dotX.set(0);
    }

    let measured = target;
    const resize = new ResizeObserver(() => {
      const current = targetY(row);
      if (current === measured) return;
      measured = current;
      vertical?.stop();
      arc?.stop();
      dotY.set(current);
      dotX.set(0);
    });
    for (const item of rows.current.values()) resize.observe(item);

    return () => {
      resize.disconnect();
      vertical?.stop();
      arc?.stop();
    };
  }, [active, dotX, dotY, opacity, reduceMotion]);

  useEffect(() => {
    const main = document.getElementById("main-content");
    if (!main) return;

    const sections = links.flatMap(({ href }) => {
      const section = document.getElementById(href.slice(1));
      return section ? [{ href, section }] : [];
    });

    let frame = 0;
    const updateFromScroll = () => {
      frame = 0;
      const top = Math.max(0, main.getBoundingClientRect().top) + 80;
      const visible = sections.findLast(
        ({ section }) => section.getBoundingClientRect().top <= top,
      );
      const scroller =
        getComputedStyle(main).overflowY === "auto"
          ? main
          : document.scrollingElement;
      const atEnd =
        scroller &&
        scroller.scrollTop > 0 &&
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
      setActive((atEnd ? sections.at(-1) : visible)?.href ?? first);
    };

    function queueScrollUpdate() {
      if (!frame) frame = requestAnimationFrame(updateFromScroll);
    }

    function updateFromLocation() {
      const hash = window.location.hash;
      if (links.some(({ href }) => href === hash)) setActive(hash);
      else updateFromScroll();
    }

    updateFromLocation();
    main.addEventListener("scroll", queueScrollUpdate, { passive: true });
    window.addEventListener("scroll", queueScrollUpdate, { passive: true });
    window.addEventListener("hashchange", updateFromLocation);
    window.addEventListener("pointerup", enableSectionSound, {
      capture: true,
      once: true,
    });
    window.addEventListener("keydown", enableSectionSound, {
      capture: true,
      once: true,
    });
    return () => {
      cancelAnimationFrame(frame);
      main.removeEventListener("scroll", queueScrollUpdate);
      window.removeEventListener("scroll", queueScrollUpdate);
      window.removeEventListener("hashchange", updateFromLocation);
      window.removeEventListener("pointerup", enableSectionSound, true);
      window.removeEventListener("keydown", enableSectionSound, true);
    };
  }, [first, links]);

  function navigateWithKeys(
    event: KeyboardEvent<HTMLAnchorElement>,
    index: number,
  ) {
    const count = links.length;
    let next: number;
    switch (event.key) {
      case "ArrowDown":
        next = (index + 1) % count;
        break;
      case "ArrowUp":
        next = (index + count - 1) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const link = rows.current.get(links[next].href)?.querySelector("a");
    link?.focus({ preventScroll: true });
    link?.click();
  }

  return (
    <nav aria-label="On this page" className={cn("grid w-full", className)}>
      <span className="mb-1.5 font-semibold tracking-[-0.005em]">
        On this page
      </span>
      <div className="relative">
        <motion.span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-0 left-0.75 size-1.5 rounded-full",
            discipline === "design"
              ? "bg-portfolio-design"
              : "bg-portfolio-engineering",
          )}
          style={{ x: dotX, y: dotY, opacity }}
        />
        <ul className="grid gap-1 pl-4">
          {links.map(({ href, label }, index) => (
            <li
              key={href}
              ref={(row) => {
                if (row) rows.current.set(href, row);
                else rows.current.delete(href);
              }}
            >
              <a
                aria-current={href === active ? "location" : undefined}
                className="block w-fit rounded-sm py-0.5 text-portfolio-quiet tracking-[-0.003em] hover:text-portfolio-text aria-[current=location]:font-medium aria-[current=location]:text-portfolio-text motion-safe:transition-colors"
                href={href}
                onClick={() => setActive(href)}
                onKeyDown={(event) => navigateWithKeys(event, index)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") playHoverSound();
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
