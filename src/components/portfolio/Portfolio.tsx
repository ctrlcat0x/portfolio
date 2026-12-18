import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import type { PostMetadata } from "@/lib/posts";
import { cn } from "@/lib/utils";
import { Mascots } from "./Mascots";
import { PortfolioTransition } from "./PortfolioTransition";
import { portfolioEmail } from "./profile";
import {
  type Discipline,
  disciplines,
  type FeaturedProject,
  type Project,
  projectTones,
} from "./projects";

const navPill =
  "inline-flex min-h-10 items-center gap-1.5 rounded-full bg-portfolio-panel px-2.5 py-1.5 font-mono text-[0.67rem] font-semibold tracking-[0.04em] whitespace-nowrap uppercase hover:bg-portfolio-raised motion-safe:transition-colors";
const menuBlur =
  "portfolio-menu-open:blur-[3px] portfolio-mobile:motion-safe:transition-[filter] portfolio-mobile:motion-safe:duration-180 portfolio-mobile:motion-safe:ease-portfolio";

const contactLinks = [
  {
    name: "X",
    handle: "@ctrlcat0x",
    href: "https://x.com/ctrlcat0x",
    icon: "x",
  },
  {
    name: "GitHub",
    handle: "ctrlcat0x",
    href: "https://github.com/ctrlcat0x",
    icon: "github",
  },
  {
    name: "Email",
    handle: portfolioEmail,
    href: `mailto:${portfolioEmail}`,
    icon: "email",
  },
  {
    name: "Resume",
    handle: ".pdf",
    href: "/Sahil Rana Resume.pdf",
    icon: "document",
  },
] as const;

export function ContactLinks({
  variant = "rows",
}: {
  variant?: "rows" | "menu";
}) {
  const menu = variant === "menu";

  return (
    <nav
      aria-label="Contact links"
      className={
        menu
          ? "mt-[0.6rem] grid border-t border-portfolio-line pt-[0.55rem]"
          : "grid w-full grid-cols-[minmax(0,1fr)]"
      }
    >
      {contactLinks.map(({ name, handle, href, icon }) => (
        <a
          key={name}
          href={href}
          aria-label={menu ? name : undefined}
          className={
            menu
              ? "flex min-h-11 items-center gap-[0.7rem] px-[0.65rem] hover:text-portfolio-design"
              : "-mx-2 flex min-h-9 min-w-0 items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-portfolio-raised motion-safe:transition-colors"
          }
          title={menu ? name : handle}
          target={name === "Email" ? undefined : "_blank"}
          rel={name === "Email" ? undefined : "noreferrer"}
        >
          {menu ? (
            <>
              <Icon name={icon} size={17} />
              <span>{name}</span>
            </>
          ) : (
            <>
              <span className="shrink-0 font-medium">{name}</span>
              <span className="min-w-0 truncate text-[0.8125rem] text-portfolio-quiet">
                {handle}
              </span>
            </>
          )}
        </a>
      ))}
    </nav>
  );
}

export function SidebarFooter() {
  return (
    <footer className="flex w-full flex-col gap-1">
      <ContactLinks />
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
  layout?: "portfolio" | "project" | "playground";
}) {
  return (
    <div
      className={cn(
        "portfolio-shell relative grid h-dvh bg-portfolio-canvas text-sm/normal text-portfolio-text scheme-light selection:bg-portfolio-design-soft selection:text-portfolio-text portfolio-mobile:flex portfolio-mobile:h-auto portfolio-mobile:min-h-dvh portfolio-mobile:flex-col **:focus-visible:outline-2 **:focus-visible:outline-offset-3 **:focus-visible:outline-portfolio-design gap-portfolio-shell px-portfolio-shell py-portfolio-shell min-[961px]:px-[4vw] min-[1280px]:px-[10vw]",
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
            "min-h-0 min-w-0 overflow-auto overscroll-contain scroll-p-portfolio-inset rounded-2xl bg-portfolio-panel portfolio-mobile:scroll-mt-17 portfolio-mobile:overflow-visible p-portfolio-inset",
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
        className="text-[clamp(2rem,3.05vw,2.85rem)] leading-[1.03] font-[650] tracking-[-0.04em] text-balance portfolio-mobile:text-[clamp(2.65rem,8vw,3.6rem)]"
      >
        {title}
      </h1>
      {subtitle && (
        <p
          data-portfolio-reveal="subtitle"
          className="mt-2 text-[0.9rem] font-[450] tracking-[-0.005em] text-portfolio-quiet"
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
        "relative pb-4 z-1 flex min-h-min flex-1 flex-col items-start gap-5 rounded-2xl bg-portfolio-panel p-portfolio-inset portfolio-mobile:gap-4",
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
      <h2
        className="font-mono text-[0.68rem] font-semibold tracking-[0.11em] text-portfolio-quiet uppercase"
        id="portfolio-content-heading"
      >
        {title}
      </h2>
      {note && (
        <span
          aria-live="polite"
          className="font-mono text-[0.62rem] font-medium tracking-[0.08em] whitespace-nowrap text-portfolio-quiet uppercase"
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
        <h2 className="font-semibold tracking-[-0.01em] text-portfolio-engineering">
          {title}
        </h2>
      )}
      <p className="max-w-[33ch] text-[clamp(1.35rem,2.4vw,2.45rem)] leading-[1.2] font-[500] tracking-[-0.025em] text-balance text-portfolio-text">
        {lede}
      </p>
      <div className="grid max-w-[68ch] gap-[0.8rem]">{children}</div>
    </Container>
  );
}

export function ProjectMedia({ project }: { project: Project }) {
  const url = new URL(project.href);
  const address =
    url.host.replace(/^www\./, "") +
    (url.pathname === "/" ? "" : url.pathname.replace(/\/$/, ""));

  return (
    <PortfolioTransition
      name={`project-${project.slug}`}
      share="portfolio-media"
    >
      <figure className="overflow-hidden rounded-2xl bg-[#1b1b1e] p-1.5 pt-0 sm:pt-0 ring-1 ring-white/5 sm:p-2">
        <div className="flex h-9 items-center gap-2 px-1 sm:h-10 sm:gap-3">
          <span
            aria-hidden="true"
            className="flex shrink-0 items-center gap-1.5 pl-0.5"
          >
            <span className="size-2.5 rounded-full bg-white/25" />
            <span className="size-2.5 rounded-full bg-white/25" />
            <span className="size-2.5 rounded-full bg-white/25" />
          </span>
          <span className="mx-auto flex h-7 min-w-0 max-w-[min(58%,26rem)] flex-1 items-center justify-center gap-1.5 rounded-md bg-white/10 px-3 text-[0.7rem] font-[500] tracking-[0.005em] text-white/55 sm:text-[0.75rem]">
            <Icon name="lock" size={11} className="shrink-0" />
            <span className="truncate">{address}</span>
          </span>
          <a
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md px-2 text-[0.7rem] font-[560] tracking-[0.005em] text-white/55 hover:bg-white/10 hover:text-white motion-safe:transition-colors sm:text-[0.75rem]"
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            Visit
            <Icon name="external" size={11} className="shrink-0" />
          </a>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#101012] portfolio-narrow:aspect-[4/3]">
          <Image
            className="object-cover object-top"
            src={project.image}
            alt={project.imageAlt ?? `${project.name} interface preview`}
            fill
            placeholder="blur"
            fetchPriority="high"
            loading="eager"
            sizes="(max-width: 960px) 92vw, 60vw"
          />
        </div>
      </figure>
    </PortfolioTransition>
  );
}

export function ProjectCard({
  project,
  query,
  featured,
  wide,
}: {
  project: FeaturedProject;
  query: string;
  featured: boolean;
  wide: boolean;
}) {
  const {
    name,
    slug,
    description,
    discipline,
    role,
    detail,
    image,
    tone,
    tile,
  } = project;
  const artwork = tile.wordmark ? (
    <Image
      src={tile.wordmark}
      alt=""
      loading={featured ? "eager" : "lazy"}
      sizes="(max-width: 639px) 70vw, 360px"
      className="absolute top-1/2 left-1/2 h-auto w-[62%] max-w-72 -translate-1/2"
    />
  ) : tile.logo ? (
    <Image
      src={tile.logo}
      alt=""
      fill
      unoptimized
      loading={featured ? "eager" : "lazy"}
      sizes="(max-width: 639px) 50vw, 220px"
      className="object-contain p-[20%]"
    />
  ) : (
    <Image
      src={tile.image ?? image}
      alt=""
      fill
      placeholder="blur"
      loading={featured ? "eager" : "lazy"}
      sizes={
        wide ? "(max-width: 639px) 92vw, 56vw" : "(max-width: 639px) 92vw, 28vw"
      }
      className={cn(
        "object-cover",
        tile.imagePosition === "bottom" ? "object-bottom" : "object-top",
      )}
    />
  );

  return (
    <article
      className={cn(
        "group/card relative isolate flex h-full flex-col overflow-hidden rounded-[1.4rem] p-[clamp(1.1rem,2.6cqw,1.85rem)] pb-0 text-white portfolio-mobile:rounded-[1.25rem]",
        wide
          ? "min-h-[26rem] portfolio-mobile:min-h-[23rem]"
          : "min-h-[21rem] portfolio-mobile:min-h-[20rem]",
      )}
      style={{ backgroundColor: projectTones[tone] }}
    >
      <div className="flex items-center justify-between gap-2.5">
        <span
          className="shrink-0 rounded-full bg-white px-[clamp(0.6rem,1.5cqw,0.92rem)] py-[clamp(0.3rem,0.74cqw,0.48rem)] text-[clamp(0.64rem,1.28cqw,0.84rem)] leading-none font-[640] tracking-[0.005em] whitespace-nowrap"
          style={{ color: projectTones[tone] }}
        >
          {detail.badge}
        </span>
        <span className="min-w-0 truncate text-right text-[clamp(0.64rem,1.24cqw,0.86rem)] leading-none font-[560] tracking-[0.002em] whitespace-nowrap text-white/95">
          {tile.year} · {role ?? disciplines[discipline]}
        </span>
      </div>
      <div className="pt-[clamp(1rem,2.5cqw,2rem)]">
        <h3
          className={cn(
            "leading-[0.96] font-[750] tracking-[-0.032em] text-balance",
            wide
              ? "text-[clamp(2.25rem,7.2cqw,4.5rem)]"
              : "text-[clamp(1.85rem,5.2cqw,3rem)]",
          )}
        >
          {name}
        </h3>
        <p
          className={cn(
            "mt-[clamp(0.4rem,0.9cqw,0.75rem)] max-w-[46ch] leading-[1.24] font-[460] tracking-[-0.012em] text-white/90",
            wide
              ? "text-[clamp(0.98rem,2.65cqw,1.7rem)]"
              : "text-[clamp(0.92rem,2.25cqw,1.4rem)]",
          )}
        >
          {detail.tagline}
        </p>
      </div>
      <PortfolioTransition name={`project-${slug}`} share="portfolio-media">
        <div
          className={cn(
            "relative mt-[clamp(1rem,3cqw,2.2rem)] min-h-[clamp(8.5rem,20cqw,12.5rem)] flex-1 overflow-hidden rounded-t-[clamp(0.6rem,1.3cqw,0.95rem)]",
            !tile.bare && "shadow-[0_-10px_30px_rgba(0,0,0,0.12)]",
          )}
          style={{
            backgroundColor: tile.bare
              ? "transparent"
              : (tile.background ?? "rgba(12, 12, 18, 0.32)"),
          }}
        >
          {artwork}
        </div>
      </PortfolioTransition>
      <Link
        className="absolute inset-0 rounded-[1.4rem]"
        href={`/work/${slug}${query}`}
        aria-label={`${name}. ${description}`}
        prefetch
        transitionTypes={["portfolio-forward"]}
      />
    </article>
  );
}

export function WritingList({ posts }: { posts: PostMetadata[] }) {
  const [latest, ...rest] = posts;

  return (
    <section aria-labelledby="writing-heading" className="mt-9">
      <h2
        className="mb-3 scroll-mt-20 font-mono text-[0.68rem] font-semibold tracking-[0.11em] text-portfolio-quiet uppercase min-[961px]:scroll-mt-0"
        id="writing-heading"
        tabIndex={-1}
      >
        Writing
      </h2>
      {latest && (
        <Link
          className="group/latest block rounded-2xl bg-portfolio-text p-[clamp(1rem,2.2vw,1.5rem)] text-white hover:bg-[#302d3a] motion-safe:transition-colors"
          href={`/blog/${latest.slug}`}
          transitionTypes={["portfolio-forward"]}
        >
          <span className="flex items-center justify-between gap-4 font-mono text-[0.62rem] font-semibold tracking-[0.11em] text-white/45 uppercase">
            Latest · {latest.date}
            <Icon
              className="flex-none motion-safe:transition-transform group-hover/latest:-translate-y-0.5 group-hover/latest:translate-x-0.5"
              name="external"
              size={15}
            />
          </span>
          <h3 className="mt-2.5 max-w-[52ch] text-[clamp(1.3rem,2.6vw,1.7rem)] leading-[1.12] font-[700] tracking-[-0.025em] text-balance">
            {latest.title}
          </h3>
          <p className="mt-1.5 max-w-[56ch] text-[0.9rem] leading-[1.5] text-white/55">
            {latest.description}
          </p>
        </Link>
      )}
      {rest.length > 0 && (
        <ul className="mt-3 grid grid-cols-[minmax(0,1fr)]">
          {rest.map((post) => (
            <li key={post.slug}>
              <Link
                className="-mx-2 flex min-h-9 min-w-0 items-center justify-between gap-3 rounded-lg px-2 py-1.5 hover:bg-portfolio-raised motion-safe:transition-colors"
                href={`/blog/${post.slug}`}
                transitionTypes={["portfolio-forward"]}
              >
                <span className="min-w-0 truncate font-medium">
                  {post.title}
                </span>
                <span className="shrink-0 text-[0.8125rem] text-portfolio-quiet">
                  {post.date}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
