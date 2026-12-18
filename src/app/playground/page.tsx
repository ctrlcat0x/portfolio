import Image from "next/image";
import {
  PortfolioFrame,
  SidebarFooter,
  SidebarHeading,
  SidebarNav,
  SidebarPanel,
} from "@/components/portfolio/Portfolio";
import {
  DraggableContainer,
  GridBody,
} from "@/components/ui/infinite-drag-scroll";
import { pageMetadata } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    title: "Playground — Infinite Photo Gallery | Sahil Rana",
    description:
      "Explore an infinite gallery of Japan photographs, from lantern-lit streets to historic castles, in a draggable interaction experiment by Sahil Rana.",
    path: "/playground",
  }),
  robots: { index: false },
};

const photos = [
  [
    "c9056cca45f11b57c8b46e962c02f1c748d06a1da9ac835d97818cdeedc4e5d4",
    "Lantern glowing on a quiet street at night",
  ],
  [
    "989f363e95ff89bc2f76ce9c7cf2fdfd2d2f4b7ed466b8afca2b5cb9913675c4",
    "Stepping-stone path winding through a forest",
  ],
  [
    "7143ed91e23237e0ef962d7cc1886d0536038c3cc940d4a1e9e02058742570f6",
    "View of Osaka Castle",
  ],
  [
    "3ba6aa81a96bc2b797fe52e3b179ae55ed700dfe3ba4f4d2d6c64d7a3988fd67",
    "Himeji Castle",
  ],
  [
    "952c990d4c18e7eb765d62d663b98876c4c2b85deb32b7e401225187ba8181d3",
    "Red car",
  ],
  [
    "d40afab29f29f340e5b47cac0576f16b5fc0bd576775ffbfe5043c86bc6b8564",
    "Woman in kimono beside a traditional Japanese house",
  ],
  [
    "c060f4c545fb942b694170efceb9974868d1d24b0da23a2d2b62222d1b0d626f",
    "Traffic lights and buildings at night",
  ],
  [
    "be090f4790d5a7fea7580bc7dfa1c6769d92570bb37d140648a9f09062085c1a",
    "Crowd walking beneath red lanterns",
  ],
  [
    "e6058873594c38764129c144e6f62b07f97ce886c0b91df4eee5f43e2a74e663",
    "Silhouette of a pagoda at sunset",
  ],
  [
    "fbfaed83055d868a04fac72b73e3595a286aa3b40697e6ba3fa71d83394a2801",
    "Group of men in black suits inside a hallway",
  ],
  [
    "f0bc1b7e09e979fee3846a31c681ef75443c9370e33ea690e8cb915ab3b27178",
    "Orange and black torii gate posts",
  ],
  [
    "d64bcae2c49e505580e769f9ea5ca8cabb58df60df2ca2db32b9cf8d09e6d5a5",
    "Historic building with a brown and white stone exterior",
  ],
] as const;

const photoOrder = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 8, 3, 10, 5, 5, 7,
] as const;

export default function PlaygroundPage() {
  return (
    <PortfolioFrame
      layout="playground"
      sidebar={
        <>
          <SidebarNav next={{ href: "/about", label: "About me" }} />
          <SidebarHeading title="Playground" />
          <SidebarPanel>
            <section
              aria-labelledby="playground-experiment"
              className="grid max-w-[38ch] gap-3"
            >
              <h2
                id="playground-experiment"
                className="text-base font-[650] tracking-[-0.015em]"
              >
                Infinite photo gallery
              </h2>
              <p>
                Explore photographs from Japan, from lantern-lit streets and
                forest paths to castles and a pagoda at sunset.
              </p>
              <p className="text-portfolio-quiet">
                This interaction experiment uses a repeating grid you can pan in
                any direction. The photographs loop as you move.
              </p>
            </section>
            <div className="mt-auto w-full">
              <SidebarFooter />
            </div>
          </SidebarPanel>
        </>
      }
    >
      <header className="flex shrink-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-portfolio-inset py-5">
        <h2
          id="portfolio-content-heading"
          className="font-semibold tracking-[-0.01em]"
        >
          Playground
        </h2>
        <p
          id="playground-controls"
          className="text-[0.76rem] font-[450] tracking-[0.005em] text-portfolio-quiet"
        >
          Drag, scroll, or use arrow keys to explore.
        </p>
      </header>
      <DraggableContainer>
        <GridBody>
          {photoOrder.map((photo, index) => {
            const [hash, alt] = photos[photo];
            return (
              <Image
                key={`${index}-${hash}`}
                src={`https://cdn.21st.dev/assets/mirror/${hash.slice(0, 2)}/${hash}.jpg`}
                alt={index < photos.length ? alt : ""}
                fill
                sizes="(min-width: 768px) 256px, 144px"
                draggable={false}
                className="object-cover"
              />
            );
          })}
        </GridBody>
      </DraggableContainer>
    </PortfolioFrame>
  );
}
