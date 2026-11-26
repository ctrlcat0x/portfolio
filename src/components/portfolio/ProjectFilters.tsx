"use client";

import Link from "next/link";
import { useRef } from "react";
import { DiscreteTabList } from "@/components/ui/discrete-tabs";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { HiringTicket } from "./HiringTicket";
import { FabricMascot } from "./Mascots";
import { ContactLinks } from "./Portfolio";
import { disciplines, type Filter, filterProjects } from "./projects";

export const filters = ["all", "design", "engineering"] as const;
export const filterNames = { all: "All", ...disciplines };

function FilterMark({
  filter,
  className,
}: {
  filter: Filter;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "pointer-events-none inline-flex flex-none items-center",
        className,
      )}
      aria-hidden="true"
    >
      {filter !== "engineering" && (
        <span className="grid size-3.5 place-items-center">
          <FabricMascot discipline="design" size={14} paused />
        </span>
      )}
      {filter !== "design" && (
        <span className="grid size-3.5 place-items-center not-first:-ml-0.5">
          <FabricMascot discipline="engineering" size={14} paused />
        </span>
      )}
    </span>
  );
}

export function PortfolioLinks({ onNavigate }: { onNavigate?: () => void }) {
  const inMenu = Boolean(onNavigate);
  const link = cn(
    "inline-flex items-center gap-1 hover:text-portfolio-design",
    inMenu
      ? "min-h-11 justify-between px-[0.65rem]"
      : "font-mono text-[0.92em] uppercase underline decoration-portfolio-underline underline-offset-[0.2em]",
  );
  return (
    <nav
      aria-label="More portfolio pages"
      className={
        inMenu
          ? "mt-[0.6rem] grid border-t border-portfolio-line pt-[0.55rem]"
          : "grid justify-items-start gap-1 portfolio-mobile:hidden"
      }
    >
      <div className={inMenu ? "contents" : undefined}>
        {!inMenu && "Check out my "}
        <Link
          className={link}
          href="/playground"
          onNavigate={onNavigate}
          transitionTypes={["portfolio-forward"]}
        >
          Playground {inMenu && <Icon name="external" size={13} />}
        </Link>
      </div>
      <div className={inMenu ? "contents" : undefined}>
        {!inMenu && "Learn more "}
        <Link
          className={link}
          href="/about"
          onNavigate={onNavigate}
          transitionTypes={["portfolio-forward"]}
        >
          About me {inMenu && <Icon name="external" size={13} />}
        </Link>
      </div>
    </nav>
  );
}

const counts = Object.fromEntries(
  filters.map((item) => [item, filterProjects(item).length]),
);
const desktopTabs = filters.map((item) => ({
  value: item,
  label: filterNames[item],
  accessibleLabel: `${filterNames[item]}, ${counts[item]} projects`,
  icon: <FilterMark filter={item} />,
}));

function MobileFilterButtons({
  filter,
  onSelect,
}: {
  filter: Filter;
  onSelect: (next: Filter) => void;
}) {
  return filters.map((item) => (
    <button
      key={item}
      className="group/filter flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-[0.55rem] px-[0.65rem] text-portfolio-quiet aria-pressed:bg-portfolio-text aria-pressed:text-portfolio-panel hover:bg-portfolio-raised hover:text-portfolio-text aria-pressed:hover:bg-portfolio-text aria-pressed:hover:text-portfolio-panel"
      type="button"
      aria-pressed={item === filter}
      data-selected={item === filter}
      onClick={() => onSelect(item)}
    >
      <FilterMark filter={item} className="w-7 justify-center" />
      <span>{filterNames[item]}</span>
      <span className="ml-auto grid size-4 place-items-center rounded-full bg-portfolio-line text-[0.65rem] text-portfolio-text group-aria-pressed/filter:bg-portfolio-panel">
        {counts[item]}
      </span>
    </button>
  ));
}

export function ProjectFilters({
  filter,
  onSelect,
}: {
  filter: Filter;
  onSelect: (next: Filter, menuWasOpen: boolean) => void;
}) {
  const menu = useRef<HTMLDivElement>(null);

  function selectFilter(next: Filter) {
    const menuWasOpen = menu.current?.matches(":popover-open") ?? false;
    if (menuWasOpen) menu.current?.hidePopover();
    onSelect(next, menuWasOpen);
  }

  return (
    <div
      data-portfolio-reveal="controls"
      className="flex min-h-11 flex-none flex-wrap items-center justify-between gap-2 portfolio-mobile:fixed portfolio-mobile:inset-x-portfolio-shell portfolio-mobile:top-[max(0.9rem,env(safe-area-inset-top))] portfolio-mobile:z-2 portfolio-mobile:flex-nowrap"
    >
      <div className="min-w-0 flex-[1_0_14rem] portfolio-mobile:hidden">
        <DiscreteTabList
          label="Filter projects"
          items={desktopTabs}
          value={filter}
        />
      </div>
      <div className="hidden portfolio-mobile:block">
        <button
          className="inline-flex min-h-11 cursor-pointer items-center gap-[0.6rem] rounded-full bg-portfolio-panel px-[0.9rem] py-[0.38rem] text-[0.78rem] font-medium whitespace-nowrap shadow-[0_0.25rem_0.9rem_rgb(0_0_0_/_25%)] hover:bg-portfolio-raised"
          type="button"
          popoverTarget="portfolio-menu"
          aria-label={`Project filters and links, ${filterNames[filter]}`}
        >
          <FilterMark filter={filter} />
          {filterNames[filter]}
          <Icon
            className="portfolio-menu-open:rotate-180 motion-safe:transition-transform motion-safe:duration-180 motion-safe:ease-portfolio"
            name="down"
          />
        </button>
        <div
          className={cn(
            "fixed inset-x-0 top-[max(4.3rem,calc(env(safe-area-inset-top)+3.15rem))] mx-auto max-h-[calc(100dvh-5.5rem)] w-[min(100%-2.5rem,24rem)] origin-top overflow-auto rounded-2xl border border-portfolio-line bg-portfolio-panel p-[0.8rem] text-portfolio-text shadow-[0_1.25rem_3rem_rgb(0_0_0_/_40%)] backdrop:bg-[#0e0e10]/40",
            "motion-safe:-translate-y-[0.35rem] motion-safe:scale-[0.985] motion-safe:opacity-0 motion-safe:[transition:opacity_165ms_var(--ease-portfolio),translate_210ms_var(--ease-portfolio),scale_210ms_var(--ease-portfolio),display_210ms_allow-discrete,overlay_210ms_allow-discrete]",
            "motion-safe:[&:popover-open]:translate-y-0 motion-safe:[&:popover-open]:scale-100 motion-safe:[&:popover-open]:opacity-100",
            "motion-safe:starting:[&:popover-open]:-translate-y-[0.35rem] motion-safe:starting:[&:popover-open]:scale-[0.985] motion-safe:starting:[&:popover-open]:opacity-0",
          )}
          id="portfolio-menu"
          popover="auto"
          ref={menu}
        >
          <nav aria-label="Filter projects">
            <MobileFilterButtons filter={filter} onSelect={selectFilter} />
          </nav>
          <PortfolioLinks onNavigate={() => menu.current?.hidePopover()} />
          <ContactLinks variant="menu" />
        </div>
      </div>
      <HiringTicket />
    </div>
  );
}
