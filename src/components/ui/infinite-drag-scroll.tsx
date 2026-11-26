"use client";

import {
  animate,
  cubicBezier,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  wrap,
} from "motion/react";
import {
  Children,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

const ease = cubicBezier(0.18, 0.71, 0.11, 1);
const arrowOffsets = new Map<string, [number, number]>([
  ["ArrowLeft", [64, 0]],
  ["ArrowRight", [-64, 0]],
  ["ArrowUp", [0, 64]],
  ["ArrowDown", [0, -64]],
]);

export function DraggableContainer({ children }: { children: ReactNode }) {
  const viewport = useRef<HTMLElement>(null);
  const pattern = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const wheelTarget = useRef({ x: 0, y: 0 });
  const wheelTime = useRef(0);
  const [copies, setCopies] = useState({ columns: 2, rows: 2 });
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const width = useMotionValue(0);
  const height = useMotionValue(0);
  // Wrap only the painted position so drag and inertia always see continuous coordinates.
  const wrappedX = useTransform(() => {
    const period = width.get();
    const offset = x.get();
    return period ? wrap(-period, 0, offset - period / 14) : 0;
  });
  const wrappedY = useTransform(() => {
    const period = height.get();
    const offset = y.get();
    return period ? wrap(-period, 0, offset - period / 13) : 0;
  });

  useEffect(() => {
    const surface = viewport.current;
    const tile = pattern.current;
    if (!surface || !tile) return;

    const measure = () => {
      const { offsetWidth, offsetHeight } = tile;
      if (!offsetWidth || !offsetHeight) return;
      width.set(offsetWidth);
      height.set(offsetHeight);
      const columns = Math.ceil(surface.clientWidth / offsetWidth) + 1;
      const rows = Math.ceil(surface.clientHeight / offsetHeight) + 1;
      setCopies((previous) =>
        previous.columns === columns && previous.rows === rows
          ? previous
          : { columns, rows },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(surface);
    observer.observe(tile);

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || dragging.current) return;
      const { deltaX, deltaY, deltaMode } = event;
      if (!deltaX && !deltaY) return;
      event.preventDefault();
      const now = performance.now();
      const unit =
        deltaMode === 1 ? 16 : deltaMode === 2 ? surface.clientHeight : 1;
      const start =
        now - wheelTime.current < 100
          ? wheelTarget.current
          : { x: x.get(), y: y.get() };
      const next = { x: start.x - deltaX * unit, y: start.y - deltaY * unit };
      wheelTime.current = now;
      wheelTarget.current = next;
      if (reduced) {
        x.jump(next.x);
        y.jump(next.y);
      } else {
        animate(x, next.x, { duration: 0.28, ease });
        animate(y, next.y, { duration: 0.28, ease });
      }
    };
    surface.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      observer.disconnect();
      surface.removeEventListener("wheel", handleWheel);
      x.stop();
      y.stop();
    };
  }, [height, reduced, width, x, y]);

  function reset() {
    wheelTime.current = 0;
    x.jump(0);
    y.jump(0);
  }

  function handleKey(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || dragging.current)
      return;
    if (event.key === "Home") {
      reset();
    } else {
      const offset = arrowOffsets.get(event.key);
      if (!offset) return;
      wheelTime.current = 0;
      x.jump(x.get() + offset[0]);
      y.jump(y.get() + offset[1]);
    }
    event.preventDefault();
  }

  return (
    <section
      ref={viewport}
      aria-label="Playground canvas"
      aria-describedby="playground-controls"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: The canvas supports keyboard panning.
      tabIndex={0}
      onKeyDown={handleKey}
      className="relative min-h-0 flex-1 overflow-clip focus-visible:-outline-offset-3! focus-visible:outline-white! portfolio-mobile:h-[min(68svh,38rem)] portfolio-mobile:min-h-0 portfolio-mobile:flex-none"
    >
      <motion.div
        className="absolute inset-0 touch-none cursor-grab select-none active:cursor-grabbing"
        drag
        dragMomentum={!reduced}
        dragTransition={{ timeConstant: 200, power: 0.28, restDelta: 0.5 }}
        onDragStart={() => {
          dragging.current = true;
          wheelTime.current = 0;
        }}
        onDragEnd={() => {
          dragging.current = false;
        }}
        style={{ x, y }}
        transformTemplate={() => "none"}
      >
        <motion.div
          className="pointer-events-none absolute top-0 left-0 grid w-max will-change-transform"
          style={{
            x: wrappedX,
            y: wrappedY,
            gridTemplateColumns: `repeat(${copies.columns}, max-content)`,
          }}
        >
          {Array.from({ length: copies.rows }, (_, row) =>
            Array.from({ length: copies.columns }, (_, column) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: The row and column identify fixed repeat positions.
                key={`${row}:${column}`}
                ref={row === 0 && column === 0 ? pattern : undefined}
                aria-hidden={row !== 0 || column !== 0 || undefined}
              >
                {children}
              </div>
            )),
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}

export function GridBody({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-max grid-cols-[repeat(6,var(--tile-width))] gap-x-[var(--column-gap)] gap-y-[var(--stagger)] px-[calc(var(--column-gap)/2)] pb-[var(--stagger)] [--column-gap:3.5rem] [--stagger:5.4rem] [--tile-width:9rem] md:[--column-gap:7rem] md:[--stagger:9.6rem] md:[--tile-width:16rem]">
      {Children.map(children, (child) => (
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md bg-[#242424] even:translate-y-[var(--stagger)]">
          {child}
        </div>
      ))}
    </div>
  );
}
