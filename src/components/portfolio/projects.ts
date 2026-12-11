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
  imageAlt?: string;
  href: string;
  tone: "rose" | "peach" | "mint" | "sky" | "lilac";
  description: string;
  deliverables: string;
  role?: string;
  overview: string;
  tile?: {
    year: number;
    logo?: string;
    image?: StaticImageData;
    wordmark?: StaticImageData;
    background?: string;
    imagePosition?: "bottom" | "center";
  };
};

export type FeaturedProject = Project & { tile: NonNullable<Project["tile"]> };

export const projects: Project[] = [
  {
    slug: "hydra-launcher",
    name: "Hydra Launcher",
    kind: "Open-source contribution",
    discipline: "engineering",
    image: hydra,
    href: "https://hydralauncher.gg/",
    tone: "mint",
    tile: {
      year: 2024,
      logo: "/projects/hydra-logo.svg",
      background: "#000",
    },
    description: "An open-source desktop launcher for PC games.",
    role: "Open-source contributor",
    deliverables: "Open-source contributions to the desktop launcher",
    overview:
      "I contributed to Hydra Launcher, an open-source project that brings a PC game library into a desktop app. The source and contribution history are available on GitHub.",
  },
  {
    slug: "cursor-easy",
    name: "CursorEasy",
    kind: "Windows app",
    discipline: "engineering",
    image: cursorEasy,
    href: "https://github.com/ctrlcat0x/CursorEasy",
    tone: "lilac",
    tile: {
      year: 2026,
      logo: "/projects/cursoreasy-logo.svg",
      background: "#f4dda0",
    },
    description:
      "A portable Windows app for finding and applying cursor packs.",
    role: "Design and development",
    deliverables: "Cursor pack gallery, previews, and Windows cursor controls",
    overview:
      "CursorEasy lets you browse and preview cursor packs, save your favourites, and apply a pack to Windows. It can also restore your previous cursor scheme.",
  },
  {
    slug: "spider-ui",
    name: "Spider UI",
    kind: "Component library",
    discipline: "design",
    image: spider,
    href: "https://spiderui.vercel.app/",
    tone: "rose",
    tile: { year: 2026, image: spiderCard },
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
    tile: {
      year: 2026,
      wordmark: cartographerWordmark,
      background: "#100707",
    },
    description: "A visual editor for composing and styling shareable cards.",
    deliverables: "Card editor with layout, typography, and color controls",
    overview:
      "Cartographer brings layout, typography, and color controls alongside a live canvas, so you can see what each edit does while composing a card.",
  },
  {
    slug: "wallzilla",
    name: "Wallzilla",
    kind: "macOS app",
    discipline: "engineering",
    image: wallzilla,
    href: "https://getwallzilla.vercel.app/",
    tone: "sky",
    tile: {
      year: 2026,
      image: wallzillaCard,
      imagePosition: "bottom",
      background: "#16181c",
    },
    description: "A wallpaper app built for the Mac.",
    deliverables: "A dedicated wallpaper app for macOS",
    overview:
      "Wallzilla gives Mac users a dedicated app for their desktop wallpapers. The project site shows the app in action and has the download.",
  },
  {
    slug: "cassette",
    name: "Cassette",
    kind: "Desktop music player",
    discipline: "engineering",
    image: cassette,
    imageAlt: "Teal cassette tape artwork",
    href: "https://github.com/ctrlcat0x/Cassette",
    tone: "mint",
    tile: { year: 2026, background: "#151a1c", imagePosition: "center" },
    description:
      "A native desktop music player for YouTube Music and local files.",
    deliverables: "Desktop playback, synced lyrics, playlists, and themes",
    overview:
      "Cassette brings YouTube Music and local music together in one native desktop player. Built with Rust and GPUI, it supports synced lyrics, playlists, and themes.",
  },
  {
    slug: "kawaiicons",
    name: "Kawaiicons",
    kind: "Icon library",
    discipline: "design",
    image: kawaiicons,
    href: "https://kawaiicons.vercel.app/",
    tone: "peach",
    tile: { year: 2026 },
    description: "Interface icons, animated variants, and brand marks.",
    deliverables:
      "Icon and logo collections, motion variants, and documentation",
    overview:
      "Kawaiicons is a library of interface icons in line, two-tone, and solid styles. It includes animated icons and a collection of brand marks and wordmarks with theme variants where available.",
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
  return projects.filter(
    (project): project is FeaturedProject =>
      !!project.tile && (filter === "all" || project.discipline === filter),
  );
}

export function filterQuery(filter: Filter) {
  return filter === "all" ? "" : `?filter=${filter}`;
}

import type { StaticImageData } from "next/image";
import cartographer from "../../../public/projects/cartographer.png";
import cartographerWordmark from "../../../public/projects/cartographer-wordmark.png";
import cassette from "../../../public/projects/cassette.png";
import cursorEasy from "../../../public/projects/cursoreasy.png";
import hydra from "../../../public/projects/hydra.png";
import kawaiicons from "../../../public/projects/kawaiicons.png";
import spider from "../../../public/projects/spiderui.png";
import spiderCard from "../../../public/projects/spiderui-card.png";
import wallzilla from "../../../public/projects/wallzilla.png";
import wallzillaCard from "../../../public/projects/wallzilla-card.png";
import watanuki from "../../../public/projects/watanuki.png";
