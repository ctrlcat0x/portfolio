import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageLinks } from "@/components/portfolio/PageLinks";
import {
  PortfolioFrame,
  ProjectMedia,
  SidebarHeading,
  SidebarNav,
  SidebarPanel,
} from "@/components/portfolio/Portfolio";
import { PortfolioTransition } from "@/components/portfolio/PortfolioTransition";
import {
  ProjectIntro,
  ProjectStory,
} from "@/components/portfolio/ProjectDetail";
import { projectStatuses } from "@/components/portfolio/profile";
import {
  disciplines,
  filterProjects,
  filterQuery,
  projects,
  readFilter,
} from "@/components/portfolio/projects";
import { pageMetadata } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ filter?: string | string[] }>;
};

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
    collection[
      (collection.findIndex(({ slug }) => slug === project.slug) + 1) %
        collection.length
    ];
  const discipline = disciplines[project.discipline];
  const status = projectStatuses[project.slug];
  const facts = [
    { label: "Role", value: project.role ?? discipline },
    { label: "Project type", value: project.kind },
    ...(status ? [{ label: "Status", value: status }] : []),
    { label: "Deliverables", value: project.deliverables },
  ];
  const projectLinks = [
    { href: "#about", label: "About" },
    ...(project.detail.highlights
      ? [{ href: "#highlights", label: "Highlights" }]
      : []),
    { href: "#status", label: "Status" },
    { href: "#links", label: "Links" },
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
      <div className="grid gap-7">
        <ProjectIntro project={project} />
        <PortfolioTransition
          name="portfolio-detail-slot"
          share="portfolio-detail"
        >
          <ProjectMedia project={project} />
        </PortfolioTransition>
        <ProjectStory project={project} />
      </div>
    </PortfolioFrame>
  );
}
