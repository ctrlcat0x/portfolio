import Link from "next/link";
import { CopyCareerEmail } from "@/components/portfolio/CopyCareerEmail";
import {
  BackLink,
  PortfolioFrame,
  SidebarPanel,
} from "@/components/portfolio/Portfolio";
import { portfolioEmail, workExperience } from "@/components/portfolio/profile";
import { Icon } from "@/components/ui/icon";
import { LiquidGlassCarousel } from "@/components/ui/liquid-glass-carousel";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Hire Sahil Rana — Freelance Design Engineer",
  description:
    "Hire Sahil Rana for web design, app design, branding, and logo design. See his work experience and contact him about freelance projects.",
  path: "/career",
});

function ContactTicket() {
  return (
    <section
      aria-labelledby="career-heading"
      className="w-full overflow-hidden rounded-2xl bg-portfolio-hire text-white"
    >
      <div className="bg-[radial-gradient(ellipse_at_top_right,#6478ff_0%,transparent_60%)] px-[clamp(1.25rem,2.5vw,2.25rem)] pt-6 pb-8">
        <p className="text-sm font-medium text-white/90">Design engineer</p>
        <h1
          id="career-heading"
          className="mt-2 text-[clamp(3rem,5vw,5.75rem)] leading-none font-semibold tracking-[-0.075em]"
        >
          For hire.
        </h1>
        <p className="mt-8 text-base font-semibold">Sahil Rana</p>
        <p className="mt-0.5 text-sm text-white/90">Chandigarh, India</p>
      </div>
      <div className="relative flex min-h-18 items-stretch justify-between border-t border-dashed border-white/40 before:pointer-events-none before:absolute before:-top-2 before:-left-2 before:size-4 before:rounded-full before:bg-portfolio-panel after:pointer-events-none after:absolute after:-top-2 after:-right-2 after:size-4 after:rounded-full after:bg-portfolio-panel">
        <a
          className="flex min-w-0 flex-1 flex-col justify-center gap-0.5 px-[clamp(1.25rem,2.5vw,2.25rem)] py-3 hover:bg-white/10 focus-visible:-outline-offset-4! focus-visible:outline-white!"
          href={`mailto:${portfolioEmail}`}
        >
          <span className="inline-flex items-center gap-1.5 font-semibold">
            Email <Icon name="email" size={15} />
          </span>
          <span className="text-xs break-all text-white/90">
            {portfolioEmail}
          </span>
        </a>
        <CopyCareerEmail />
      </div>
    </section>
  );
}

export default function CareerPage() {
  return (
    <PortfolioFrame
      layout="career"
      sidebar={
        <SidebarPanel reveal={false}>
          <BackLink label="Back to home" instant />
          <ContactTicket />
          <section aria-labelledby="career-experience" className="mt-3 w-full">
            <h2 id="career-experience" className="mb-3 text-base font-semibold">
              Work experience
            </h2>
            <ul className="border-t border-portfolio-line">
              {workExperience.map(({ name, role, href, status }) => (
                <li key={href} className="border-b border-portfolio-line">
                  <Link
                    href={href}
                    transitionTypes={["portfolio-forward"]}
                    className="group flex items-center justify-between gap-3 py-4"
                  >
                    <span className="grid gap-0.5">
                      <span className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-semibold group-hover:text-portfolio-hire">
                          {name}
                        </span>
                        <span className="text-xs text-portfolio-quiet">
                          {status}
                        </span>
                      </span>
                      <span className="text-portfolio-quiet">{role}</span>
                    </span>
                    <Icon
                      className="shrink-0 text-portfolio-quiet group-hover:text-portfolio-hire"
                      name="external"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="career-services" className="w-full">
            <h2 id="career-services" className="mb-2 text-base font-semibold">
              Services offered
            </h2>
            <p className="text-portfolio-quiet">
              Web design, app design, branding, and logo design.
            </p>
          </section>
        </SidebarPanel>
      }
    >
      <h2
        id="portfolio-content-heading"
        className="mb-3 flex min-h-11 items-center font-[550]"
      >
        Services gallery
      </h2>
      <LiquidGlassCarousel
        entry
        className="-mx-portfolio-inset -mb-portfolio-inset w-auto! flex-1 focus-visible:-outline-offset-4 portfolio-mobile:h-[min(38rem,78svh)] portfolio-mobile:flex-none"
      />
    </PortfolioFrame>
  );
}
