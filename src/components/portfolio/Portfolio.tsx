import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import type { PostMetadata } from "@/lib/posts";
import { cn } from "@/lib/utils";
import { Mascots } from "./Mascots";
import { PortfolioTransition } from "./PortfolioTransition";
import { portfolioEmail } from "./profile";
import type { Discipline, FeaturedProject, Project } from "./projects";

const navPill =
  "inline-flex min-h-10 items-center gap-1.5 rounded-full bg-portfolio-panel px-2.5 py-1.5 font-mono text-[0.67rem] font-medium whitespace-nowrap uppercase hover:bg-portfolio-raised motion-safe:transition-colors";
const menuBlur =
  "portfolio-menu-open:blur-[3px] portfolio-mobile:motion-safe:transition-[filter] portfolio-mobile:motion-safe:duration-180 portfolio-mobile:motion-safe:ease-portfolio";

const contactLinks = [
  {
    name: "Email",
    href: `mailto:${portfolioEmail}`,
    icon: "email",
  },
  { name: "GitHub", href: "https://github.com/ctrlcat0x", icon: "github" },
  { name: "X", href: "https://x.com/ctrlcat0x", icon: "x" },
  { name: "Résumé", href: "/Sahil Rana Resume.pdf", icon: "document" },
] as const;

export function ContactLinks({
  variant = "icons",
}: {
  variant?: "icons" | "menu" | "footer";
}) {
  const labels = variant === "menu";
  const footer = variant === "footer";

  return (
    <nav
      aria-label="Contact links"
      className={
        labels
          ? "mt-[0.6rem] grid border-t border-portfolio-line pt-[0.55rem]"
          : cn("flex flex-wrap items-center", !footer && "gap-[0.35rem]")
      }
    >
      {contactLinks.map(({ name, href, icon }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          className={
            footer
              ? "grid size-10 place-items-center rounded-md hover:bg-white/10 hover:text-portfolio-design-soft focus-visible:outline-portfolio-design-soft!"
              : cn(
                  "hover:text-portfolio-design",
                  labels
                    ? "flex min-h-11 items-center gap-[0.7rem] px-[0.65rem]"
                    : "grid size-9 place-items-center rounded-full border border-portfolio-line text-portfolio-quiet hover:border-current",
                )
          }
          title={name}
          target={name === "Email" ? undefined : "_blank"}
          rel={name === "Email" ? undefined : "noreferrer"}
        >
          <Icon name={icon} size={17} />
          {labels && <span>{name}</span>}
        </a>
      ))}
    </nav>
  );
}

export function SidebarFooter() {
  return (
    <footer className="flex w-full flex-wrap items-center justify-between">
      <small className="py-1 text-[0.7rem] whitespace-nowrap">
        © {new Date().getUTCFullYear()} Sahil Rana
      </small>
      <ContactLinks variant="footer" />
    </footer>
  );
}

export function PortfolioFrame({
  sidebar,
  children,
  layout = "portfolio",
}: {
  sidebar: ReactNode;
  children: ReactNode;
  layout?: "portfolio" | "project" | "playground" | "about";
}) {
  return (
    <div
      className={cn(
        "portfolio-shell relative grid h-dvh bg-portfolio-canvas text-sm/normal text-portfolio-text scheme-light selection:bg-portfolio-design-soft selection:text-portfolio-text portfolio-mobile:flex portfolio-mobile:h-auto portfolio-mobile:min-h-dvh portfolio-mobile:flex-col **:focus-visible:outline-2 **:focus-visible:outline-offset-3 **:focus-visible:outline-portfolio-design",
        layout === "about"
          ? "grid-cols-[minmax(0,26fr)_minmax(0,74fr)] gap-6 px-[max(1.5rem,calc((100%-100rem)/2))] py-6 [--color-portfolio-canvas:#e8e9f0] [--color-portfolio-panel:#f5f6f8] portfolio-mobile:gap-portfolio-shell portfolio-mobile:p-portfolio-shell"
          : "gap-portfolio-shell p-portfolio-shell",
        layout === "project" && "grid-cols-[minmax(18rem,1fr)_minmax(0,3fr)]",
        (layout === "portfolio" || layout === "playground") &&
          "grid-cols-[minmax(0,1fr)_minmax(0,3fr)]",
      )}
    >
      <a
        className="absolute top-3 left-3 z-3 translate-y-[-200%] rounded-lg bg-portfolio-raised px-4 py-3 focus:translate-y-0"
        href="#main-content"
      >
        Skip to content
      </a>
      <PortfolioTransition
        name="portfolio-sidebar"
        enter="portfolio-sidebar"
        exit="portfolio-sidebar"
        share="portfolio-sidebar"
      >
        <aside className="min-h-0 min-w-0 overflow-auto portfolio-mobile:overflow-visible">
          <div className="flex min-h-full flex-col">{sidebar}</div>
        </aside>
      </PortfolioTransition>
      <PortfolioTransition
        name="portfolio-page"
        share="portfolio-page"
        enter="portfolio-page"
        exit="portfolio-page"
      >
        <main
          className={cn(
            "min-h-0 min-w-0 overflow-auto overscroll-contain scroll-p-portfolio-inset rounded-2xl bg-portfolio-panel portfolio-mobile:scroll-mt-17 portfolio-mobile:overflow-visible",
            layout === "about"
              ? "p-6 portfolio-mobile:p-portfolio-inset"
              : "p-portfolio-inset",
            layout === "playground" &&
              "flex flex-col overflow-hidden p-0! portfolio-mobile:overflow-hidden",
            menuBlur,
          )}
          id="main-content"
          data-portfolio-reveal="main"
          aria-labelledby="portfolio-content-heading"
          tabIndex={-1}
        >
          {children}
        </main>
      </PortfolioTransition>
    </div>
  );
}

export function SidebarHeading({
  title,
  subtitle,
  discipline,
  mobileMenu = false,
}: {
  title: string;
  subtitle?: ReactNode;
  discipline?: Discipline;
  mobileMenu?: boolean;
}) {
  return (
    <header
      className={cn(
        "flex-none pt-[clamp(2rem,5.5dvh,4.4rem)] text-center [--bot-size:clamp(6.1rem,10.1vw,10.5rem)] portfolio-mobile:[--bot-size:clamp(5.9rem,29vw,9.5rem)]",
        mobileMenu ? "portfolio-mobile:pt-15" : "portfolio-mobile:pt-8",
        menuBlur,
      )}
    >
      <h1
        data-portfolio-reveal="heading"
        className="text-[clamp(2rem,3.05vw,2.85rem)] leading-[1.02] font-[625] tracking-[-0.065em] text-balance portfolio-mobile:text-[clamp(2.65rem,8vw,3.6rem)]"
      >
        {title}
      </h1>
      {subtitle && (
        <p
          data-portfolio-reveal="subtitle"
          className="mt-2 text-portfolio-quiet"
        >
          {subtitle}
        </p>
      )}
      <Mascots discipline={discipline} />
    </header>
  );
}

export function SidebarPanel({ children }: { children: ReactNode }) {
  return (
    <div
      data-portfolio-reveal="panel"
      className={cn(
        "relative z-1 flex min-h-min flex-1 flex-col items-start gap-5 rounded-2xl bg-portfolio-panel p-portfolio-inset portfolio-mobile:gap-4",
        menuBlur,
      )}
    >
      {children}
    </div>
  );
}

export function BackLink({
  href = "/",
  label,
}: {
  href?: string;
  label: string;
}) {
  return (
    <Link
      className={navPill}
      href={href}
      prefetch
      transitionTypes={["portfolio-back"]}
    >
      <Icon name="back" size={16} className="shrink-0" />
      {label}
    </Link>
  );
}

export function SidebarNav({
  backHref = "/",
  backLabel = "All projects",
  next,
}: {
  backHref?: string;
  backLabel?: string;
  next: { href?: string; label: string };
}) {
  return (
    <nav
      aria-label="Portfolio navigation"
      data-portfolio-reveal="controls"
      className="flex min-h-11 flex-none flex-wrap items-center justify-between gap-2"
    >
      <BackLink href={backHref} label={`Back to ${backLabel}`} />
      {next.href ? (
        <Link
          className={navPill}
          href={next.href}
          prefetch
          transitionTypes={["portfolio-forward"]}
        >
          {next.label}
          <Icon name="next" size={16} className="shrink-0" />
        </Link>
      ) : (
        <div className="group relative">
          <button
            type="button"
            aria-disabled="true"
            aria-describedby="portfolio-coming-soon"
            className={cn(navPill, "cursor-not-allowed text-portfolio-quiet")}
          >
            {next.label}
          </button>
          <span
            id="portfolio-coming-soon"
            role="tooltip"
            className="invisible absolute top-full right-0 z-10 mt-1.5 w-max rounded-md bg-portfolio-text px-2.5 py-1.5 text-xs text-portfolio-panel group-hover:visible group-focus-within:visible"
          >
            Coming soon
          </span>
        </div>
      )}
    </nav>
  );
}

export function ContentHeader({
  title,
  note,
}: {
  title: string;
  note?: string;
}) {
  return (
    <header
      data-portfolio-reveal="heading"
      className="mb-[1.35rem] flex min-h-6 items-baseline justify-between gap-4"
    >
      <h2 className="font-[550]" id="portfolio-content-heading">
        {title}
      </h2>
      {note && (
        <span
          aria-live="polite"
          className="whitespace-nowrap text-portfolio-quiet"
        >
          {note}
        </span>
      )}
    </header>
  );
}

export function Overview({
  id,
  title,
  lede,
  children,
}: {
  id?: string;
  title?: string;
  lede: string;
  children: ReactNode;
}) {
  const Container = title ? "section" : "div";
  return (
    <Container
      className="grid content-start gap-[0.8rem] text-portfolio-quiet"
      id={id}
    >
      {title && (
        <h2 className="font-[550] text-portfolio-engineering">{title}</h2>
      )}
      <p className="max-w-[33ch] text-[clamp(1.35rem,2.4vw,2.45rem)] leading-[1.18] font-[520] tracking-[-0.04em] text-balance text-portfolio-text">
        {lede}
      </p>
      <div className="grid max-w-[68ch] gap-[0.8rem]">{children}</div>
    </Container>
  );
}

const projectMats = {
  rose: "bg-[#ed7aad]",
  peach: "bg-[#dc9d76]",
  mint: "bg-[#4db48f]",
  sky: "bg-[#7ca6e7]",
  lilac: "bg-[#a496dd]",
} satisfies Record<Project["tone"], string>;

export function ProjectMedia({ project }: { project: Project }) {
  return (
    <PortfolioTransition
      name={`project-${project.slug}`}
      share="portfolio-media"
    >
      <div
        className={cn(
          "grid aspect-[2.3] grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center overflow-hidden rounded-[0.8rem] p-[clamp(0.8rem,2.5vw,3rem)] portfolio-narrow:aspect-[1.45]",
          projectMats[project.tone],
        )}
      >
        <div
          className="relative h-full w-auto max-w-full overflow-hidden rounded-[0.3rem] bg-[#111] shadow-[0_0.45rem_1.15rem_rgb(28_15_27/24%)]"
          style={{
            aspectRatio: `${project.image.width} / ${project.image.height}`,
          }}
        >
          <Image
            className="object-contain"
            src={project.image}
            alt={project.imageAlt ?? `${project.name} interface preview`}
            fill
            placeholder="blur"
            fetchPriority="high"
            loading="eager"
            sizes="(max-width: 580px) 78vw, (max-width: 960px) 74vw, 56vw"
          />
        </div>
      </div>
    </PortfolioTransition>
  );
}

const galleryColors = {
  rose: "bg-[#f4a8c0]",
  peach: "bg-[#f4c682]",
  mint: "bg-[#b8e4d1]",
  sky: "bg-[#a8c7f4]",
  lilac: "bg-[#d9d2fb]",
} satisfies Record<Project["tone"], string>;

export function ProjectCard({
  project,
  query,
  featured,
}: {
  project: FeaturedProject;
  query: string;
  featured: boolean;
}) {
  const { name, slug, kind, description, image, href, tone, tile } = project;

  return (
    <article className="portfolio-project-card relative isolate h-full">
      <Link
        className="absolute inset-0 rounded-[0.8rem]"
        href={`/work/${slug}${query}`}
        aria-label={`${name}. ${description}`}
        prefetch
        transitionTypes={["portfolio-forward"]}
      >
        <PortfolioTransition name={`project-${slug}`} share="portfolio-media">
          <div
            className={cn(
              "portfolio-project-art absolute inset-0 overflow-hidden",
              galleryColors[tone],
            )}
            style={{ backgroundColor: tile.background }}
          >
            {tile.wordmark ? (
              <Image
                src={tile.wordmark}
                alt=""
                loading={featured ? "eager" : "lazy"}
                sizes="(max-width: 639px) 80vw, 312px"
                className="absolute top-1/2 left-1/2 h-auto w-[90%] max-w-[19.5rem] -translate-1/2"
              />
            ) : tile.logo || tile.imagePosition === "center" ? (
              <div
                className={cn(
                  "absolute left-1/2 -translate-x-1/2",
                  tile.logo
                    ? "top-4 bottom-[calc(var(--project-label-height)+1rem)] w-[68%] max-w-80"
                    : "top-3 bottom-[calc(var(--project-label-height)+0.75rem)] w-[58%] max-w-44",
                )}
              >
                <Image
                  src={tile.logo ?? tile.image ?? image}
                  alt=""
                  fill
                  unoptimized
                  loading={featured ? "eager" : "lazy"}
                  className="object-contain"
                />
              </div>
            ) : (
              <Image
                src={tile.image ?? image}
                alt=""
                placeholder="blur"
                loading={featured ? "eager" : "lazy"}
                sizes="(max-width: 639px) 88vw, (max-width: 960px) 42vw, (max-width: 1179px) 33vw, 23vw"
                className={cn(
                  "absolute left-1/2 -translate-x-1/2 rounded-[0.45rem]",
                  tile.imagePosition === "bottom"
                    ? "bottom-[-8%] h-auto w-[94%]"
                    : "top-[24%] h-[84%] w-[88%] object-cover object-top shadow-[0_0.75rem_2rem_rgb(15_15_28/18%)]",
                )}
              />
            )}
          </div>
        </PortfolioTransition>
        <div className="portfolio-project-info absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-1.5">
          <div className="min-w-0 leading-tight">
            <h3 className="font-semibold">{name}</h3>
            <p className="mt-0.5 text-xs text-portfolio-quiet">{kind}</p>
          </div>
          <time
            dateTime={String(tile.year)}
            className="shrink-0 text-sm tabular-nums text-portfolio-quiet"
          >
            {tile.year}
          </time>
        </div>
      </Link>
      <a
        className="portfolio-project-visit absolute top-3 right-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-3 text-xs font-medium text-portfolio-text shadow-sm hover:bg-portfolio-raised"
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Visit ${name} (opens in a new tab)`}
      >
        Visit project <Icon name="external" size={13} />
      </a>
    </article>
  );
}

export function WritingList({ posts }: { posts: PostMetadata[] }) {
  return (
    <section aria-labelledby="writing-heading" className="mt-8">
      <h2
        className="scroll-mt-20 font-[550] min-[961px]:scroll-mt-0"
        id="writing-heading"
        tabIndex={-1}
      >
        Writing
      </h2>
      <ul className="mt-3 border-t border-portfolio-line">
        {posts.map((post) => (
          <li className="border-b border-portfolio-line" key={post.slug}>
            <Link
              className="group/writing flex items-center justify-between gap-4 px-[0.1rem] py-[0.85rem]"
              href={`/blog/${post.slug}`}
              transitionTypes={["portfolio-forward"]}
            >
              <div>
                <h3 className="mb-[0.12rem] font-semibold group-hover/writing:text-portfolio-design">
                  {post.title}
                </h3>
                <p className="text-[0.82rem] text-portfolio-quiet">
                  {post.description}
                </p>
              </div>
              <Icon
                className="flex-none text-portfolio-quiet group-hover/writing:text-portfolio-design"
                name="external"
                size={19}
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
