import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageLinks } from "@/components/portfolio/PageLinks";
import {
  ContentHeader,
  Overview,
  PortfolioFrame,
  ProjectMedia,
  SidebarHeading,
  SidebarNav,
  SidebarPanel,
} from "@/components/portfolio/Portfolio";
import { PortfolioTransition } from "@/components/portfolio/PortfolioTransition";
import { workExperience } from "@/components/portfolio/profile";
import {
  disciplines,
  filterProjects,
  filterQuery,
  projects,
  readFilter,
} from "@/components/portfolio/projects";
import { Icon } from "@/components/ui/icon";
import { pageMetadata } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ filter?: string | string[] }>;
};

const projectLinks = [
  { href: "#overview", label: "Overview" },
  { href: "#project-link", label: "Project link" },
];

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project
    ? pageMetadata({
        title: `${project.name} — Sahil Rana`,
        description: project.description,
        path: `/work/${slug}`,
        image: project.image.src,
      })
    : {};
}

export default async function ProjectPage({
  params,
  searchParams,
}: ProjectPageProps) {
  const [{ slug }, { filter: value }] = await Promise.all([
    params,
    searchParams,
  ]);
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const filter = readFilter(value);
  const query = filterQuery(filter);
  const collection = filterProjects(filter);
  const next =
    collection[(collection.indexOf(project) + 1) % collection.length];
  const discipline = disciplines[project.discipline];
  const status = workExperience.find(
    ({ href }) => href === `/work/${project.slug}`,
  )?.status;
  const facts = [
    { label: "Role", value: project.role ?? discipline },
    { label: "Project type", value: project.kind },
    ...(status ? [{ label: "Status", value: status }] : []),
    { label: "Deliverables", value: project.deliverables },
  ];

  return (
    <PortfolioFrame
      layout="project"
      sidebar={
        <>
          <SidebarNav
            backHref={`/${query}`}
            backLabel={
              filter === "all"
                ? "All projects"
                : `${disciplines[filter]} projects`
            }
            next={{ href: `/work/${next.slug}${query}`, label: "Next project" }}
          />
          <SidebarHeading
            title={project.name}
            discipline={project.discipline}
          />
          <SidebarPanel>
            <dl className="grid w-full grid-cols-2 gap-x-5 gap-y-5">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-portfolio-quiet">{label}</dt>
                  <dd className="mt-1 leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
            <PageLinks links={projectLinks} discipline={project.discipline} />
          </SidebarPanel>
        </>
      }
    >
      <ContentHeader title={project.name} note={project.kind} />
      <PortfolioTransition
        name="portfolio-detail-slot"
        share="portfolio-detail"
      >
        <div>
          <ProjectMedia project={project} placement="detail" />
        </div>
      </PortfolioTransition>
      <div className="grid gap-8 px-[0.6rem] pt-6 pb-[0.6rem]">
        <Overview id="overview" title="Overview" lede={project.description}>
          <p>{project.overview}</p>
        </Overview>
        <section
          id="project-link"
          className="border-t border-portfolio-line pt-[1.1rem]"
        >
          <h2 className="font-[550] text-portfolio-engineering">
            Project link
          </h2>
          <a
            className="mt-[0.7rem] inline-flex min-h-11 items-center gap-3 rounded-full border border-portfolio-line bg-portfolio-raised px-[0.85rem] py-[0.55rem] hover:border-portfolio-design hover:text-portfolio-design"
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            {project.slug === "hydra-launcher"
              ? "View on GitHub"
              : "Visit project"}
            <Icon name="external" size={17} />
          </a>
        </section>
      </div>
    </PortfolioFrame>
  );
}
