"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  addTransitionType,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { DiscreteTabPanel, DiscreteTabs } from "@/components/ui/discrete-tabs";
import type { PostMetadata } from "@/lib/posts";
import { cn } from "@/lib/utils";
import {
  ContentHeader,
  PortfolioFrame,
  ProjectCard,
  SidebarFooter,
  SidebarHeading,
  SidebarPanel,
  WritingList,
} from "./Portfolio";
import { PortfolioTransition } from "./PortfolioTransition";
import {
  filterNames,
  filters,
  PortfolioLinks,
  ProjectFilters,
} from "./ProjectFilters";
import {
  type Filter,
  filterProjects,
  filterQuery,
  readFilter,
} from "./projects";

export function HomePortfolio({ posts }: { posts: PostMetadata[] }) {
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState(() =>
    readFilter(searchParams.get("filter") ?? undefined),
  );
  const [pending, startTransition] = useTransition();
  const gallery = useRef<HTMLUListElement>(null);
  const visibleProjects = filterProjects(filter);
  const query = filterQuery(filter);

  useEffect(() => {
    function restoreFilter() {
      if (window.location.pathname !== "/") return;
      const params = new URLSearchParams(window.location.search);
      setFilter(readFilter(params.get("filter") ?? undefined));
    }

    window.addEventListener("popstate", restoreFilter);
    return () => window.removeEventListener("popstate", restoreFilter);
  }, []);

  // Sync the URL after React commits the gallery transition.
  useEffect(() => {
    if (window.location.pathname !== "/") return;
    const params = new URLSearchParams(window.location.search);
    if (readFilter(params.get("filter") ?? undefined) !== filter) {
      window.history.replaceState(null, "", `/${query}`);
    }
  }, [filter, query]);

  function selectFilter(next: Filter, menuWasOpen: boolean) {
    if (next === filter && !pending) return;

    const panel = gallery.current?.closest("main");
    if (panel) {
      panel.scrollTop = 0;
      if (menuWasOpen && panel.getBoundingClientRect().top < 68) {
        panel.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }
    startTransition(() => {
      addTransitionType("portfolio-filter");
      setFilter(next);
    });
  }

  return (
    <DiscreteTabs
      className="contents"
      value={filter}
      onValueChange={(value) => selectFilter(readFilter(value), false)}
    >
      <PortfolioFrame
        sidebar={
          <>
            <ProjectFilters filter={filter} onSelect={selectFilter} />
            <SidebarHeading
              mobileMenu
              title="Sahil Rana"
              subtitle="Design engineer"
            />
            <SidebarPanel>
              <div className="grid max-w-[38ch] gap-5 portfolio-mobile:gap-4">
                <p>
                  I{" "}
                  <span className="text-portfolio-design">design products</span>{" "}
                  and{" "}
                  <span className="text-portfolio-engineering">build them</span>{" "}
                  too. Currently creating animated components at{" "}
                  <Link
                    className="underline decoration-portfolio-underline underline-offset-[0.2em] hover:text-portfolio-design"
                    href={`/work/spider-ui${query}`}
                  >
                    Spider UI
                  </Link>
                  .
                </p>
                <p>
                  Based in Chandigarh, India. I care about thoughtful systems,
                  expressive interaction, and software that feels good to use.
                </p>
              </div>
              <PortfolioLinks />
              <div className="mt-auto w-full">
                <SidebarFooter />
              </div>
            </SidebarPanel>
          </>
        }
      >
        <DiscreteTabPanel value={filter} aria-busy={pending}>
          <PortfolioTransition
            update={{
              "portfolio-filter": "portfolio-filter-title",
              default: "none",
            }}
          >
            <ContentHeader
              title={
                filter === "all"
                  ? "All projects"
                  : `${filterNames[filter]} projects`
              }
              note={`${visibleProjects.length} projects`}
            />
          </PortfolioTransition>
          <ul
            className="columns-2 gap-portfolio-gap portfolio-narrow:columns-auto"
            ref={gallery}
          >
            {visibleProjects.map((project, index) => (
              <PortfolioTransition
                key={project.slug}
                enter={{
                  "portfolio-filter": "portfolio-card-in",
                  default: "none",
                }}
                exit={{
                  "portfolio-filter": "portfolio-card-out",
                  default: "none",
                }}
                update={{
                  "portfolio-filter": "portfolio-card-move",
                  default: "none",
                }}
              >
                <li
                  className={cn(
                    "mb-portfolio-gap break-inside-avoid",
                    index === Math.ceil(visibleProjects.length / 2) &&
                      "break-before-column",
                  )}
                  data-portfolio-reveal="card"
                >
                  <ProjectCard
                    project={project}
                    query={query}
                    featured={
                      index === 0 ||
                      index === Math.ceil(visibleProjects.length / 2)
                    }
                  />
                </li>
              </PortfolioTransition>
            ))}
          </ul>
        </DiscreteTabPanel>
        {filters
          .filter((item) => item !== filter)
          .map((item) => (
            <DiscreteTabPanel key={item} value={item} />
          ))}
        <WritingList posts={posts} />
      </PortfolioFrame>
    </DiscreteTabs>
  );
}
