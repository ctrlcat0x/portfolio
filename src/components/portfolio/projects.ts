export const disciplines = {
  design: "Design",
  engineering: "Engineering",
} as const;

export type Discipline = keyof typeof disciplines;
export type Filter = "all" | Discipline;

export type ProjectDetail = {
  /** Short label in the intro block, e.g. "Open source". */
  badge: string;
  /** One-line pitch under the project name. */
  tagline: string;
  year: number;
  /** Paragraphs for the About section. */
  about: string[];
  /** Optional code sample shown under About. */
  code?: { filename?: string; value: string };
  highlights?: {
    title: string;
    items: { lead: string; body: string }[];
  };
  /** Paragraphs for the Current status section. */
  status: string[];
  links: { label: string; href: string }[];
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  discipline: Discipline;
  image: StaticImageData;
  imageAlt?: string;
  href: string;
  tone: "rose" | "peach" | "mint" | "sky" | "lilac" | "espresso";
  description: string;
  deliverables: string;
  role?: string;
  overview: string;
  detail: ProjectDetail;
  tile?: {
    year: number;
    logo?: string;
    image?: StaticImageData;
    wordmark?: StaticImageData;
    background?: string;
    imagePosition?: "bottom" | "center";
    /** The artwork already has its own window chrome, so the preview frame is skipped. */
    bare?: boolean;
  };
};

export type FeaturedProject = Project & { tile: NonNullable<Project["tile"]> };

/** Saturated project tones, used for the project intro block and bento cards. */
export const projectTones: Record<Project["tone"], string> = {
  rose: "#cc2e68",
  peach: "#b8571c",
  mint: "#0f8559",
  sky: "#1f65cc",
  lilac: "#7148d4",
  espresso: "#100707",
};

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
      image: hydraCard,
      background: "#151515",
    },
    description: "An open-source desktop launcher for PC games.",
    role: "Open-source contributor",
    deliverables: "Open-source contributions to the desktop launcher",
    overview:
      "I contributed to Hydra Launcher, an open-source project that brings a PC game library into a desktop app. The source and contribution history are available on GitHub.",
    detail: {
      badge: "Open source",
      tagline: "The game launcher for the 21st century.",
      year: 2024,
      about: [
        "Hydra Launcher is a free, open-source desktop app that gathers your whole PC game library in one place. I contributed to the project as an open-source contributor, working inside its existing codebase and review process.",
        "It imports libraries from Steam, Epic Games and GOG, scans your drives for games that are already installed, tracks playtime, and manages downloads with a built-in queue.",
      ],
      highlights: {
        title: "What Hydra does",
        items: [
          {
            lead: "Library",
            body: "Collect the games you own or any executable, then organise them with collections, favourites and pins. Covers, heroes, logos and icons can come from SteamGridDB.",
          },
          {
            lead: "Catalogue",
            body: "Browse a curated catalogue with a suggestion algorithm, read and write reviews after playing, and check ProtonDB ratings on Linux.",
          },
          {
            lead: "Downloads",
            body: "A download manager with queueing, pause and resume, seeding control and automatic extraction, plus debrid support for faster downloads.",
          },
          {
            lead: "Accounts",
            body: "Connect Steam and Epic to import your library, playtime and achievements, and create desktop or Steam shortcuts for any game.",
          },
        ],
      },
      status: [
        "Hydra remains open source and actively developed by its community. The source, issues and releases live on GitHub.",
      ],
      links: [
        { label: "Website", href: "https://hydralauncher.gg/" },
        {
          label: "Source code",
          href: "https://github.com/hydralauncher/hydra",
        },
      ],
    },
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
      image: cursorEasyCard,
      background: "#141416",
    },
    description:
      "A portable Windows app for finding and applying cursor packs.",
    role: "Design and development",
    deliverables: "Cursor pack gallery, previews, and Windows cursor controls",
    overview:
      "CursorEasy lets you browse and preview cursor packs, save your favourites, and apply a pack to Windows. It can also restore your previous cursor scheme.",
    detail: {
      badge: "Windows app",
      tagline: "Find your cursor. Make it yours.",
      year: 2026,
      about: [
        "CursorEasy is a portable Windows app for finding and applying cursor packs. It ships a gallery of 116 packs, previews each one, and keeps the ones you like in Favourites.",
        "The interface is built with WinUI 3 on .NET 8. The Windows App SDK, the .NET runtime and the cursor packs are bundled into a single executable, so there is nothing to install.",
      ],
      code: {
        filename: "Build the portable executable",
        value:
          "dotnet publish src/CursorEasy.csproj -c Release -p:PublishProfile=Portable -o dist/win-x64",
      },
      highlights: {
        title: "Using CursorEasy",
        items: [
          {
            lead: "Find a pack",
            body: "Search by name or press Ctrl+F, then narrow the gallery with the category filter.",
          },
          {
            lead: "Preview",
            body: "Hover a card to cycle through the pack and see its animated cursors in motion.",
          },
          {
            lead: "Save or apply",
            body: "Add a pack to Favourites, or apply it to your Windows cursor scheme in one click.",
          },
          {
            lead: "Go back",
            body: "Restore the cursor scheme you had before applying a pack.",
          },
        ],
      },
      status: [
        "Portable Windows x64 builds are published on GitHub Releases. It runs on Windows 11 and Windows 10 version 2004 or later.",
      ],
      links: [
        {
          label: "Source code",
          href: "https://github.com/ctrlcat0x/CursorEasy",
        },
        {
          label: "Download CursorEasy.exe",
          href: "https://github.com/ctrlcat0x/CursorEasy/releases/latest/download/CursorEasy.exe",
        },
      ],
    },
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
    role: "Design and development",
    deliverables: "Animated UI components and documentation",
    overview:
      "Spider UI is where I build and share animated components. It gives designers and developers a place to explore how motion can shape the feel of an interface and borrow the pieces that fit their own work.",
    detail: {
      badge: "Component library",
      tagline: "Give your UI some character.",
      year: 2026,
      about: [
        "Spider UI is a free, open-source React component library. Rather than padding a catalogue with hundreds of pieces, it aims for fewer components with stronger design and purposeful motion.",
        "The components are built with Tailwind CSS, TypeScript and Motion, and distributed copy-paste style through the shadcn CLI, so the code lands in your project and stays yours.",
      ],
      highlights: {
        title: "What makes it different",
        items: [
          {
            lead: "Design first",
            body: "Fewer pieces, each one considered: expressive motion, careful spacing, and details that hold up in real interfaces.",
          },
          {
            lead: "Motion with intent",
            body: "Animation is part of how a component behaves, not a decorative layer added afterwards.",
          },
          {
            lead: "Yours to keep",
            body: "Components install as source through shadcn, ready to adapt rather than locked behind a package.",
          },
          {
            lead: "Docs and templates",
            body: "A documentation site and templates for seeing each component in context.",
          },
        ],
      },
      status: ["Current project, in active development."],
      links: [
        { label: "Website", href: "https://spiderui.vercel.app/" },
        { label: "Source code", href: "https://github.com/ctrlcat0x/spiderui" },
      ],
    },
  },
  {
    slug: "cartographer",
    name: "Cartographer",
    kind: "Design tool",
    discipline: "design",
    image: cartographer,
    href: "https://cartographerweb.vercel.app/",
    tone: "espresso",
    tile: {
      year: 2026,
      image: cartographerCard,
      background: "#100707",
    },
    description: "A visual editor for composing and styling shareable cards.",
    deliverables: "Card editor with layout, typography, and color controls",
    overview:
      "Cartographer brings layout, typography, and color controls alongside a live canvas, so you can see what each edit does while composing a card.",
    detail: {
      badge: "Design tool",
      tagline: "For all your image needs.",
      year: 2026,
      about: [
        "Cartographer is a browser-based image studio for the graphics you need around a product: Open Graph cards, social images, gradients, ASCII art, dithering, halftone effects and general image processing.",
        "Everything runs in the browser against a live canvas, then exports production-ready files.",
      ],
      highlights: {
        title: "What you can make",
        items: [
          {
            lead: "OG studio",
            body: "Compose social cards with typography, colour and layout controls and a live preview.",
          },
          {
            lead: "Gradients and effects",
            body: "Build custom gradients and apply noise, blur, vignette, saturation and post-processing.",
          },
          {
            lead: "ASCII and dithering",
            body: "Turn images into ASCII art or dithered, halftone treatments.",
          },
          {
            lead: "Export",
            body: "Write out PNG, WebP, JPG, SVG, TIFF or HEIC.",
          },
        ],
      },
      status: [
        "Built with Next.js 16, React 19, TypeScript, Tailwind CSS, Base UI, Motion and Paper Shaders.",
      ],
      links: [
        { label: "Website", href: "https://cartographerweb.vercel.app/" },
        {
          label: "Source code",
          href: "https://github.com/ctrlcat0x/cartographer",
        },
      ],
    },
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
      bare: true,
    },
    description: "A wallpaper app built for the Mac.",
    deliverables: "A dedicated wallpaper app for macOS",
    overview:
      "Wallzilla gives Mac users a dedicated app for their desktop wallpapers. The project site shows the app in action and has the download.",
    detail: {
      badge: "macOS app",
      tagline: "Live wallpapers for macOS.",
      year: 2026,
      about: [
        "Wallzilla brings live wallpapers to the Mac as a native Swift app, with hardware-accelerated video playback, multi-monitor support, and smart pause when a wallpaper is not visible.",
        "It is free, with no ads, subscriptions or account. Browse the catalogue or import your own videos, organise playlists, assign wallpapers per display, and manage everything from the menu bar.",
      ],
      highlights: {
        title: "Features",
        items: [
          {
            lead: "Multi-monitor",
            body: "Assign a different wallpaper to every display.",
          },
          {
            lead: "Explore catalogue",
            body: "Browse and preview wallpapers, or import your own.",
          },
          {
            lead: "Smart pause",
            body: "Playback pauses when a wallpaper is hidden, saving battery and CPU.",
          },
          {
            lead: "Playlists and lock screen",
            body: "Rotate through playlists and keep the lock screen in sync.",
          },
          {
            lead: "Menu bar controls",
            body: "Switch, pause and manage wallpapers without leaving the desktop.",
          },
        ],
      },
      status: [
        "Free for macOS 26.0 and later. Download it from the Wallzilla site.",
      ],
      links: [{ label: "Website", href: "https://getwallzilla.vercel.app/" }],
    },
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
    detail: {
      badge: "Icon library",
      tagline: "Every icon knows its move.",
      year: 2026,
      about: [
        "Kawaiicons is an icon library for interfaces, with multiple styles, a little motion, and a home for the brand marks you build with. Switch between line, two-tone and solid without changing an icon's meaning.",
        "The catalogue is searchable and copyable as SVG, and includes animated variants plus wordmarks with theme variants where available.",
      ],
      code: {
        filename: "Refresh the catalogue",
        value: 'bun scripts/import-catalog.mjs "<reference directory>"',
      },
      highlights: {
        title: "What's inside",
        items: [
          {
            lead: "Interface icons",
            body: "Everyday symbols for navigation, actions and the details in between.",
          },
          {
            lead: "Multiple styles",
            body: "Line, two-tone and solid versions of the same icon.",
          },
          {
            lead: "Brand marks",
            body: "Company logos and wordmarks, with theme variants where available.",
          },
          {
            lead: "Motion",
            body: "Hover an icon to see it move; animated variants are part of the library.",
          },
        ],
      },
      status: [
        "Open source, with the catalogue built from the Keyline, Kubai and SVGL reference collections.",
      ],
      links: [
        { label: "Website", href: "https://kawaiicons.vercel.app/" },
        {
          label: "Source code",
          href: "https://github.com/ctrlcat0x/Kawaiicons",
        },
      ],
    },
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
import cartographerCard from "../../../public/projects/cartographer-card.png";
import cursorEasy from "../../../public/projects/cursoreasy.png";
import cursorEasyCard from "../../../public/projects/cursoreasy-gallery.jpg";
import hydra from "../../../public/projects/hydra.png";
import hydraCard from "../../../public/projects/hydra-home.jpg";
import kawaiicons from "../../../public/projects/kawaiicons.png";
import spider from "../../../public/projects/spiderui.png";
import spiderCard from "../../../public/projects/spiderui-card.png";
import wallzilla from "../../../public/projects/wallzilla.png";
import wallzillaCard from "../../../public/projects/wallzilla-card.png";
