import { PageLinks } from "@/components/portfolio/PageLinks";
import { BackLink } from "@/components/portfolio/Portfolio";
import type { TocItem } from "@/lib/posts";

export default function TableOfContents({ items }: { items: TocItem[] }) {
  const links = items
    .filter(({ level }) => level === 2)
    .map(({ id, title }) => ({ href: `#${id}`, label: title }));

  return (
    <aside className="mb-7 grid justify-items-start gap-4 text-sm xl:fixed xl:top-20 xl:left-10 xl:z-10 xl:mb-0 xl:max-h-[calc(100dvh-6rem)] xl:w-60 xl:overflow-auto xl:px-2">
      <BackLink label="Back to home" />
      {links.length > 0 && <PageLinks links={links} />}
    </aside>
  );
}
