import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export function HiringTicket() {
  return (
    <Link
      href="/career"
      prefetch={true}
      transitionTypes={["portfolio-career"]}
      className="ml-auto inline-flex min-h-10 shrink-0 items-stretch rounded-lg bg-portfolio-hire text-xs leading-none font-semibold whitespace-nowrap text-white hover:bg-blue-800 motion-safe:transition-colors"
    >
      <span className="self-center px-2.5">For hire</span>
      <span className="relative grid w-7 place-items-center border-l border-dashed border-white/45 before:absolute before:-top-0.75 before:-left-[3.5px] before:size-1.5 before:rounded-full before:bg-portfolio-canvas after:absolute after:-bottom-0.75 after:-left-[3.5px] after:size-1.5 after:rounded-full after:bg-portfolio-canvas">
        <Icon name="external" size={14} />
      </span>
    </Link>
  );
}
