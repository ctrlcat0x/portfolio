"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { type ReactNode, useId, useRef } from "react";
import { cn } from "@/lib/utils";

type DiscreteTabItem = {
  value: string;
  label: string;
  icon: ReactNode;
  accessibleLabel?: string;
};

const spring = {
  type: "spring",
  damping: 20,
  stiffness: 230,
  mass: 1.2,
} as const;

export function DiscreteTabList({
  items,
  value,
  label,
  className,
}: {
  items: readonly DiscreteTabItem[];
  value: string;
  label: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const layoutGroupId = useId();
  const hasInteracted = useRef(false);

  return (
    <LayoutGroup id={layoutGroupId}>
      <TabsPrimitive.List
        aria-label={label}
        className={cn("flex w-fit max-w-full items-center gap-1.5", className)}
        onPointerDownCapture={() => {
          hasInteracted.current = true;
        }}
        onKeyDownCapture={() => {
          hasInteracted.current = true;
        }}
      >
        {items.map((item) => {
          const active = item.value === value;
          return (
            <TabsPrimitive.Trigger key={item.value} value={item.value} asChild>
              <motion.button
                layout={!reduceMotion}
                type="button"
                aria-label={item.accessibleLabel ?? item.label}
                title={item.label}
                className={cn(
                  "relative inline-flex h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-full font-mono text-xs font-semibold tracking-[0.035em] whitespace-nowrap uppercase focus-visible:-outline-offset-3! focus-visible:outline-portfolio-engineering! motion-safe:transition-colors",
                  active
                    ? "bg-portfolio-panel px-3 text-portfolio-text"
                    : "w-11 bg-portfolio-raised text-portfolio-quiet hover:bg-portfolio-panel hover:text-portfolio-text",
                )}
                transition={{ layout: spring }}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              >
                <motion.span
                  layout={reduceMotion ? false : "position"}
                  transition={{ layout: spring }}
                  className="flex shrink-0"
                >
                  {item.icon}
                </motion.span>
                {active && (
                  <motion.span
                    key={item.value}
                    initial={
                      reduceMotion || !hasInteracted.current
                        ? false
                        : { opacity: 0, filter: "blur(4px)" }
                    }
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.2,
                      ease: [0.86, 0, 0.07, 1],
                    }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </motion.button>
            </TabsPrimitive.Trigger>
          );
        })}
      </TabsPrimitive.List>
    </LayoutGroup>
  );
}

export const DiscreteTabs = TabsPrimitive.Root;
export const DiscreteTabPanel = TabsPrimitive.Content;
