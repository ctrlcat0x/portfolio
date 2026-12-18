import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { type Project, projectTones } from "./projects";

function Dot({
  tone,
  shape = "round",
  className,
}: {
  tone: Project["tone"];
  shape?: "round" | "square";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "size-2 shrink-0",
        shape === "square" ? "rounded-[2px]" : "rounded-full",
        className,
      )}
      style={{ backgroundColor: projectTones[tone] }}
    />
  );
}

function Section({
  id,
  title,
  tone,
  children,
}: {
  id: string;
  title: string;
  tone: Project["tone"];
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-6">
      <h2
        id={`${id}-heading`}
        className="flex items-center gap-3 text-[1.5rem] font-[700] tracking-[-0.025em]"
      >
        <Dot tone={tone} shape="square" className="size-2.5" />
        {title}
      </h2>
      <div className="mt-4 grid gap-5 pl-[1.375rem]">{children}</div>
    </section>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return (
    <p className="text-[1.05rem] leading-[1.8] tracking-[0.001em] text-portfolio-quiet">
      {children}
    </p>
  );
}

export function ProjectIntro({ project }: { project: Project }) {
  const { name, kind, tone, detail } = project;

  return (
    <section
      aria-label={`${name} introduction`}
      className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-2xl p-[clamp(1.25rem,2.7vw,1.9rem)] text-white"
      style={{ backgroundColor: projectTones[tone] }}
    >
      <div className="flex items-center justify-between gap-2.5">
        <span
          className="shrink-0 rounded-full bg-white px-2.5 py-1.5 text-[0.72rem] leading-none font-[640] tracking-[0.005em] whitespace-nowrap"
          style={{ color: projectTones[tone] }}
        >
          {detail.badge}
        </span>
        <span className="min-w-0 truncate text-right text-[0.72rem] leading-none font-[560] tracking-[0.002em] whitespace-nowrap text-white/95">
          {detail.year} · {kind}
        </span>
      </div>
      <h2
        id="portfolio-content-heading"
        className="mt-[clamp(1.1rem,3vw,1.9rem)] text-[clamp(2.05rem,4.2vw,3.2rem)] leading-[0.96] font-[750] tracking-[-0.032em] text-balance"
      >
        {name}
      </h2>
      <p className="mt-[clamp(0.45rem,0.9vw,0.7rem)] max-w-[42ch] text-[clamp(0.95rem,1.5vw,1.15rem)] leading-[1.24] font-[460] tracking-[-0.012em] text-white/90">
        {detail.tagline}
      </p>
    </section>
  );
}

export function ProjectStory({ project }: { project: Project }) {
  const { detail, tone } = project;

  return (
    <div className="mx-auto grid w-full max-w-2xl gap-14 pb-[0.6rem]">
      <Section id="about" title="About" tone={tone}>
        {detail.about.map((paragraph) => (
          <Prose key={paragraph}>{paragraph}</Prose>
        ))}
        {detail.code && (
          <figure className="overflow-hidden rounded-xl border border-portfolio-line bg-[#17161b] text-[#e8e6ef]">
            {detail.code.filename && (
              <figcaption className="border-b border-white/10 px-4 py-2 font-mono text-[0.7rem] font-medium tracking-[0.015em] text-white/45">
                {detail.code.filename}
              </figcaption>
            )}
            <pre className="overflow-x-auto p-5 font-mono text-[0.85rem] leading-[1.7] tracking-[0]">
              <code>{detail.code.value}</code>
            </pre>
          </figure>
        )}
      </Section>

      {detail.highlights && (
        <Section id="highlights" title={detail.highlights.title} tone={tone}>
          <ul className="grid gap-4">
            {detail.highlights.items.map(({ lead, body }) => (
              <li
                key={lead}
                className="grid grid-cols-[0.5rem_minmax(0,1fr)] items-start gap-x-3"
              >
                <Dot tone={tone} className="mt-[0.62em]" />
                <p className="text-[1.05rem] leading-[1.8] tracking-[0.001em] text-portfolio-quiet">
                  <strong className="font-[650] text-portfolio-text">
                    {lead}
                  </strong>{" "}
                  — {body}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="status" title="Current status" tone={tone}>
        {detail.status.map((paragraph) => (
          <Prose key={paragraph}>{paragraph}</Prose>
        ))}
      </Section>

      <Section id="links" title="Links" tone={tone}>
        <ul className="grid gap-2.5">
          {detail.links.map(({ label, href }) => (
            <li key={href} className="flex items-center gap-2.5">
              <Dot tone={tone} />
              <a
                className="inline-flex items-center gap-1.5 text-[1.05rem] font-[450] underline decoration-portfolio-underline underline-offset-4 hover:text-portfolio-design"
                href={href}
                target="_blank"
                rel="noreferrer"
              >
                {label}
                <Icon name="external" size={14} />
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
