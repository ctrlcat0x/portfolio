import { AboutGallery } from "@/components/portfolio/AboutGallery";
import {
  PortfolioFrame,
  SidebarFooter,
  SidebarHeading,
  SidebarNav,
  SidebarPanel,
} from "@/components/portfolio/Portfolio";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Sahil Rana — Design Engineer",
  description:
    "Meet Sahil Rana, a design engineer in Chandigarh, India working across product design, frontend development, and animated interface components.",
  path: "/about",
});

const workExperience = [
  {
    company: "Innovative Application Consultants",
    role: "Frontend Developer & Designer",
    dates: "Feb 2025 – Jul 2026",
    discipline: "engineering",
  },
  {
    company: "Augutsya Techno Projects",
    role: "Frontend Intern",
    dates: "Aug 2024 – Jan 2025",
    discipline: "engineering",
  },
  {
    company: "Saanwara",
    role: "Graphic Designer",
    dates: "Aug 2023 – Jul 2024",
    discipline: "design",
  },
] as const;

const services = [
  "Product design",
  "Web design",
  "App design",
  "Brand identity",
  "Web development",
  "Content design",
];

const skills = [
  { name: "Product and interface design", discipline: "design" },
  { name: "Brand design", discipline: "design" },
  { name: "Figma and visual design", discipline: "design" },
  { name: "Design systems", discipline: "engineering" },
  { name: "React, Next.js, and TypeScript", discipline: "engineering" },
  { name: "Web animation", discipline: "engineering" },
  { name: "API integration and testing", discipline: "engineering" },
] as const;

const disciplineDot =
  "inline-flex items-baseline gap-2 before:size-1.5 before:shrink-0 before:self-center before:rounded-full data-[discipline=design]:before:bg-portfolio-design data-[discipline=engineering]:before:bg-portfolio-engineering";

export default function AboutPage() {
  return (
    <PortfolioFrame
      sidebar={
        <>
          <SidebarNav next={{ label: "Playground" }} />
          <SidebarHeading
            title="About me"
            subtitle={
              <>
                <span className="text-portfolio-design">Product design</span>
                <span aria-hidden="true" className="mx-2 text-portfolio-quiet">
                  |
                </span>
                <span className="text-portfolio-engineering">
                  Frontend engineering
                </span>
              </>
            }
          />
          <SidebarPanel>
            <section aria-labelledby="about-education" className="w-full">
              <h2
                id="about-education"
                className="font-[650] tracking-[-0.01em]"
              >
                Education
              </h2>
              <p className="mt-2">Panjab University</p>
              <ul className="mt-1.5 grid gap-1">
                <li className={disciplineDot} data-discipline="engineering">
                  MSc in Information Technology
                </li>
                <li className={disciplineDot} data-discipline="engineering">
                  Bachelor of Computer Applications
                </li>
              </ul>
            </section>
            <section aria-labelledby="about-skills" className="w-full">
              <h2 id="about-skills" className="font-[650] tracking-[-0.01em]">
                Skills
              </h2>
              <ul className="mt-2 grid gap-1">
                {skills.map(({ name, discipline }) => (
                  <li
                    key={name}
                    className={disciplineDot}
                    data-discipline={discipline}
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </section>
            <div className="mt-auto w-full border-t border-portfolio-line pt-2">
              <SidebarFooter />
            </div>
          </SidebarPanel>
        </>
      }
    >
      <section
        id="about"
        aria-labelledby="portfolio-content-heading"
        className="grid items-stretch gap-8 min-[72rem]:grid-cols-[minmax(0,2.5fr)_minmax(0,1fr)]"
      >
        <div className="flex flex-col justify-between gap-6 text-base/relaxed">
          <h2
            id="portfolio-content-heading"
            className="text-[0.95rem] font-[650] tracking-[-0.015em]"
          >
            Why <span className="text-portfolio-design">product design</span>{" "}
            and{" "}
            <span className="text-portfolio-engineering">
              frontend engineering
            </span>
            ?
          </h2>
          <p>
            <strong className="font-[650]">
              I’m Sahil Rana, a design engineer based in Chandigarh, India.
            </strong>{" "}
            I design products and build them too. Working across both
            disciplines lets me follow an idea from the first sketch through to
            the way it feels in someone’s hands.
          </p>
          <p>
            At Innovative Application Consultants, I built a design system and
            project starter from scratch. That work showed me how much a good
            foundation can do for a team. It helped us ship faster and made a
            shared interface easier to maintain.
          </p>
          <p>
            I’m currently building animated components at Spider UI, where I
            explore how motion can make an interface easier to understand and
            more enjoyable to use.
          </p>
          <p>
            I also build tools for designers and developers, contribute to
            open-source projects, and write about what I learn along the way.
          </p>
        </div>
        <AboutGallery />
      </section>

      <section
        id="work-experience"
        aria-labelledby="about-experience"
        className="mt-11"
      >
        <h2 id="about-experience" className="font-[650] tracking-[-0.01em]">
          Work experience
        </h2>
        <ul className="mt-3 divide-y divide-portfolio-line border-y border-portfolio-line">
          {workExperience.map(({ company, role, dates, discipline }) => (
            <li
              key={company}
              className="grid min-h-11 grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-3 portfolio-narrow:grid-cols-1"
            >
              <span className="font-[600] tracking-[-0.005em]">{company}</span>
              <span className={disciplineDot} data-discipline={discipline}>
                {role}
              </span>
              <span className="text-right text-portfolio-quiet portfolio-narrow:text-left">
                {dates}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" aria-labelledby="about-services" className="mt-11">
        <h2 id="about-services" className="font-[650] tracking-[-0.01em]">
          Services
        </h2>
        <ul className="mt-3 grid grid-cols-3 gap-3 portfolio-narrow:grid-cols-2">
          {services.map((service) => (
            <li
              className="rounded-xl bg-portfolio-canvas p-4 font-[450]"
              key={service}
            >
              {service}
            </li>
          ))}
        </ul>
      </section>
    </PortfolioFrame>
  );
}
