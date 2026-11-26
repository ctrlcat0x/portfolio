import Image from "next/image";
import Link from "next/link";
import { PageLinks } from "@/components/portfolio/PageLinks";
import {
  ContentHeader,
  Overview,
  PortfolioFrame,
  SidebarFooter,
  SidebarHeading,
  SidebarNav,
  SidebarPanel,
} from "@/components/portfolio/Portfolio";
import { workExperience } from "@/components/portfolio/profile";
import { pageMetadata } from "@/lib/site";
import aboutIllustration from "../../../public/abc.webp";

export const metadata = pageMetadata({
  title: "About Sahil Rana — Design Engineer",
  description:
    "Meet Sahil Rana, a design engineer in Chandigarh, India working across product design, frontend development, and animated interface components.",
  path: "/about",
});

const services = [
  "Product design",
  "Web design",
  "App design",
  "Brand identity",
  "Web development",
  "Content design",
];

const aboutLinks = [
  { href: "#about", label: "Overview" },
  { href: "#work-experience", label: "Work experience" },
  { href: "#services", label: "Services" },
];

export default function AboutPage() {
  return (
    <PortfolioFrame
      sidebar={
        <>
          <SidebarNav next={{ href: "/playground", label: "Playground" }} />
          <SidebarHeading title="About me" subtitle="Design engineer" />
          <SidebarPanel>
            <p className="text-portfolio-quiet">Based in Chandigarh, India.</p>
            <PageLinks
              links={aboutLinks}
              className="border-t border-portfolio-line pt-4"
            />
            <div className="mt-auto w-full border-t border-portfolio-line pt-2">
              <SidebarFooter />
            </div>
          </SidebarPanel>
        </>
      }
    >
      <ContentHeader title="Design and engineering" />
      <section
        id="about"
        className="grid min-h-80 grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-portfolio-gap portfolio-narrow:grid-cols-1"
      >
        <Overview lede="I’m Sahil Rana. I design products and build them too.">
          <p>
            I work where product design and engineering meet. I care about
            thoughtful systems, expressive interaction, and software that feels
            good to use.
          </p>
          <p>
            I’m currently creating animated components at Spider UI. On the
            side, I build tools for designers and developers and write about
            what I learn.
          </p>
        </Overview>
        <div className="grid min-h-56 place-items-center rounded-[0.8rem] p-[clamp(1rem,3vw,2.75rem)] pt-0">
          <Image
            className="h-auto w-full max-w-64"
            src={aboutIllustration}
            alt="Illustration of three overlapping circles"
            placeholder="blur"
            loading="eager"
            sizes="256px"
          />
        </div>
      </section>
      <section id="work-experience" className="mt-8">
        <h2 className="font-[550]">Work experience</h2>
        <ul className="mt-3 border-t border-portfolio-line [&>li]:grid [&>li]:grid-cols-[1fr_1fr_auto] [&>li]:items-baseline [&>li]:gap-3 [&>li]:border-b [&>li]:border-portfolio-line [&>li]:py-[0.85rem]">
          {workExperience.map(({ name, href, role, status, discipline }) => (
            <li key={href}>
              <Link className="hover:text-portfolio-design" href={href}>
                {name}
              </Link>
              <span
                className={
                  discipline === "design"
                    ? "text-portfolio-design"
                    : "text-portfolio-engineering"
                }
              >
                {role}
              </span>
              <span className="text-portfolio-quiet">{status}</span>
            </li>
          ))}
        </ul>
      </section>
      <section id="services" className="mt-8">
        <h2 className="font-[550]">Services</h2>
        <ul className="mt-3 grid grid-cols-3 gap-[0.55rem] portfolio-narrow:grid-cols-2">
          {services.map((service) => (
            <li
              className="rounded-[0.55rem] bg-portfolio-raised p-[0.85rem]"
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
