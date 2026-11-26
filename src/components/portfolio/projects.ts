export const disciplines = {
  design: "Design",
  engineering: "Engineering",
} as const;

export type Discipline = keyof typeof disciplines;
export type Filter = "all" | Discipline;

export type Project = {
  slug: string;
  name: string;
  kind: string;
  discipline: Discipline;
  image: StaticImageData;
  href: string;
  tone: "rose" | "peach" | "mint" | "sky" | "lilac";
  description: string;
  deliverables: string;
  role?: string;
  overview: string;
};

export const projects: Project[] = [
  {
    slug: "spider-ui",
    name: "Spider UI",
    kind: "Component library",
    discipline: "design",
    image: spider,
    href: "https://spiderui.vercel.app/",
    tone: "rose",
    description: "Animated components that give interfaces more character.",
    role: "Component design and development",
    deliverables: "Animated UI components and documentation",
    overview:
      "Spider UI is where I build and share animated components. It gives designers and developers a place to explore how motion can shape the feel of an interface and borrow the pieces that fit their own work.",
  },
  {
    slug: "cartographer",
    name: "Cartographer",
    kind: "Design tool",
    discipline: "design",
    image: cartographer,
    href: "https://cartographerweb.vercel.app/",
    tone: "peach",
    description: "A visual editor for composing and styling shareable cards.",
    deliverables: "Card editor with layout, typography, and color controls",
    overview:
      "Cartographer brings layout, typography, and color controls alongside a live canvas, so you can see what each edit does while composing a card.",
  },
  {
    slug: "hydra-launcher",
    name: "Hydra Launcher",
    kind: "Open-source contribution",
    discipline: "engineering",
    image: hydra,
    href: "https://github.com/hydralauncher/hydra",
    tone: "mint",
    description: "An open-source desktop launcher for PC games.",
    role: "Open-source contributor",
    deliverables: "Open-source contributions to the desktop launcher",
    overview:
      "I contributed to Hydra Launcher, an open-source project that brings a PC game library into a desktop app. The source and contribution history are available on GitHub.",
  },
  {
    slug: "wallzilla",
    name: "Wallzilla",
    kind: "macOS app",
    discipline: "engineering",
    image: wallzilla,
    href: "https://getwallzilla.vercel.app/",
    tone: "sky",
    description: "A wallpaper app built for the Mac.",
    deliverables: "A dedicated wallpaper app for macOS",
    overview:
      "Wallzilla gives Mac users a dedicated app for their desktop wallpapers. The project site shows the app in action and has the download.",
  },
  {
    slug: "watanuki",
    name: "Watanuki",
    kind: "Docs infrastructure",
    discipline: "engineering",
    image: watanuki,
    href: "https://watanukidocs.vercel.app/",
    tone: "lilac",
    description: "Open-source infrastructure for generating documentation.",
    deliverables:
      "Documentation generator, configuration reference, and search",
    overview:
      "Watanuki is a documentation generator. Its project site brings together the getting-started guide, configuration reference, and search.",
  },
];

export function readFilter(value?: string | string[]): Filter {
  return value === "design" || value === "engineering" ? value : "all";
}

export function filterProjects(filter: Filter) {
  return filter === "all"
    ? projects
    : projects.filter((project) => project.discipline === filter);
}

export function filterQuery(filter: Filter) {
  return filter === "all" ? "" : `?filter=${filter}`;
}

import type { StaticImageData } from "next/image";
import cartographer from "../../../public/projects/cartographer.png";
import hydra from "../../../public/projects/hydra.png";
import spider from "../../../public/projects/spiderui.png";
import wallzilla from "../../../public/projects/wallzilla.png";
import watanuki from "../../../public/projects/watanuki.png";
