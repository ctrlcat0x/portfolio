import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import type { PostMetadata } from "@/lib/posts";
import { cn } from "@/lib/utils";
import { Mascots } from "./Mascots";
import { PortfolioTransition } from "./PortfolioTransition";
import { portfolioEmail } from "./profile";
import type { Discipline, Project } from "./projects";

const navPill =
  "inline-flex min-h-10 items-center gap-1.5 rounded-full bg-portfolio-panel px-2.5 py-1.5 font-mono text-[0.67rem] font-medium whitespace-nowrap uppercase hover:bg-portfolio-raised motion-safe:transition-colors";
const menuBlur =
  "portfolio-menu-open:blur-[3px] portfolio-mobile:motion-safe:transition-[filter] portfolio-mobile:motion-safe:duration-180 portfolio-mobile:motion-safe:ease-portfolio";
const disciplineColor =
  "data-[discipline=design]:text-portfolio-design data-[discipline=engineering]:text-portfolio-engineering";

const contactLinks = [
  {
    name: "Email",
    href: `mailto:${portfolioEmail}`,
    icon: "email",
  },
  { name: "GitHub", href: "https://github.com/ctrlcat0x", icon: "github" },
  { name: "X", href: "https://x.com/ctrlcat0x", icon: "x" },
  { name: "RÃ©sumÃ©", href: "/Sahil Rana Resume.pdf", icon: "document" },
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
        Â© {new Date().getUTCFullYear()} Sahil Rana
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
  layout?: "portfolio" | "project" | "career" | "playground";
}) {
  const career = layout === "career";
  return (
    <div
      className={cn(
        "portfolio-shell relative grid h-dvh gap-portfolio-shell bg-portfolio-canvas p-portfolio-shell text-sm/normal text-portfolio-text scheme-light selection:bg-portfolio-design-soft selection:text-portfolio-text portfolio-mobile:flex portfolio-mobile:h-auto portfolio-mobile:min-h-dvh portfolio-mobile:flex-col **:focus-visible:outline-2 **:focus-visible:outline-offset-3 **:focus-visible:outline-portfolio-design",
        career
          ? "grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          : layout === "project"
            ? "grid-cols-[minmax(18rem,1fr)_minmax(0,3fr)]"
            : "grid-cols-[minmax(0,1fr)_minmax(0,3fr)]",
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
            "min-h-0 min-w-0 overflow-auto overscroll-contain scroll-p-portfolio-inset rounded-2xl bg-portfolio-panel p-portfolio-inset portfolio-mobile:scroll-mt-17 portfolio-mobile:overflow-visible",
            (career || layout === "playground") && "flex flex-col",
            layout === "playground" &&
              "overflow-hidden p-0! portfolio-mobile:overflow-hidden",
            menuBlur,
          )}
          id="main-content"
          data-portfolio-reveal={career ? undefined : "main"}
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
  subtitle?: string;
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

export function SidebarPanel({
  children,
  reveal = true,
}: {
  children: ReactNode;
  reveal?: boolean;
}) {
  return (
    <div
      data-portfolio-reveal={reveal ? "panel" : undefined}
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
  instant = false,
}: {
  href?: string;
  label: string;
  instant?: boolean;
}) {
  return (
    <Link
      className={navPill}
      href={href}
      prefetch
      transitionTypes={[instant ? "portfolio-career" : "portfolio-back"]}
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
  next: { href: string; label: string };
}) {
  return (
    <nav
      aria-label="Portfolio navigation"
      data-portfolio-reveal="controls"
      className="flex min-h-11 flex-none flex-wrap items-center justify-between gap-2"
    >
      <BackLink href={backHref} label={`Back to ${backLabel}`} />
      <Link
        className={navPill}
        href={next.href}
        prefetch
        transitionTypes={["portfolio-forward"]}
      >
        {next.label}
        <Icon name="next" size={16} className="shrink-0" />
      </Link>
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

type ProjectPlacement = "gallery" | "detail";

export function ProjectMedia({
  project,
  featured = false,
  placement = "gallery",
}: {
  project: Project;
  featured?: boolean;
  placement?: ProjectPlacement;
}) {
  const detail = placement === "detail";
  const { tone } = project;
  const aspect =
    placement === "gallery" && tone === "rose"
      ? "aspect-[1.3]"
      : placement === "gallery" && (tone === "peach" || tone === "lilac")
        ? "aspect-[1.45]"
        : "aspect-[16/10]";

  return (
    <PortfolioTransition
      name={`project-${project.slug}`}
      share="portfolio-media"
    >
      <div
        className={cn(
          "relative isolate overflow-hidden rounded-[0.8rem]",
          projectMats[tone],
          {
            gallery: "p-[clamp(0.65rem,1.6vw,1.6rem)]",
            detail:
              "grid aspect-[2.3] grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center p-[clamp(0.8rem,2.5vw,3rem)] portfolio-narrow:aspect-[1.45]",
          }[placement],
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-[0.3rem] bg-[#111] shadow-[0_0.45rem_1.15rem_rgb(28_15_27/24%)]",
            aspect,
            detail && "h-full w-auto max-w-full",
            placement === "gallery" && "portfolio-narrow:aspect-[1.45]",
          )}
          style={
            detail
              ? {
                  aspectRatio: `${project.image.width} / ${project.image.height}`,
                }
              : undefined
          }
        >
          <Image
            className={cn(
              detail ? "object-contain" : "object-cover",
              "motion-safe:transition-transform motion-safe:duration-240 motion-safe:ease-out motion-safe:group-hover/card:scale-[1.025]",
            )}
            src={project.image}
            alt={detail ? `${project.name} interface preview` : ""}
            fill
            placeholder="blur"
            fetchPriority={detail ? "high" : undefined}
            loading={featured || detail ? "eager" : "lazy"}
            sizes={
              detail
                ? "(max-width: 580px) 78vw, (max-width: 960px) 74vw, 56vw"
                : "(max-width: 580px) 86vw, (max-width: 960px) 44vw, 34vw"
            }
          />
        </div>
        {!detail && (
          <span
            className={cn(
              "absolute grid size-[2.1rem] place-items-center rounded-full bg-portfolio-panel shadow-[0_2px_5px_rgb(30_15_24/22%)]",
              "bottom-[0.55rem] left-[0.55rem] border border-portfolio-line",
              disciplineColor,
            )}
            data-discipline={project.discipline}
          >
            <Icon name={project.discipline} />
          </span>
        )}
      </div>
    </PortfolioTransition>
  );
}

export function ProjectCard({
  project,
  query = "",
  featured,
}: {
  project: Project;
  query?: string;
  featured?: boolean;
}) {
  return (
    <Link
      className="group/card block rounded-[0.8rem]"
      href={`/work/${project.slug}${query}`}
      prefetch
      transitionTypes={["portfolio-forward"]}
    >
      <ProjectMedia project={project} featured={featured} />
      <div className="flex min-h-[3.6rem] items-start justify-between gap-[0.7rem] px-[0.1rem] pt-[0.65rem] pb-[0.2rem]">
        <div>
          <h3 className="mb-[0.12rem] font-semibold">{project.name}</h3>
          <p className="text-[0.82rem] text-portfolio-quiet">
            {project.description}
          </p>
        </div>
        <Icon
          className="flex-none text-portfolio-quiet group-hover/card:text-portfolio-design"
          name="external"
          size={18}
        />
      </div>
    </Link>
  );
}

export function WritingList({ posts }: { posts: PostMetadata[] }) {
  return (
    <section aria-labelledby="writing-heading" className="mt-8">
      <h2 className="font-[550]" id="writing-heading">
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
