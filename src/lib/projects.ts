export type ProjectStatus = "active" | "deprecated";

export type ProjectAccent = "orange" | "lime" | "violet" | "sky" | "pink" | "stone";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Screenshot {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  /** one-liner for cards */
  tagline: string;
  /** a couple of sentences for the detail page */
  description: string;
  features: string[];
  platforms: string[];
  tags: string[];
  accent: ProjectAccent;
  status: ProjectStatus;
  /** shown on deprecated projects */
  statusNote?: string;
  /** a tiny label for the card corner, like "free" or "MIT" */
  sticker?: string;
  links: ProjectLink[];
  screenshots?: Screenshot[];
}

export const projects: Project[] = [
  {
    slug: "clumsy",
    title: "Clumsy",
    tagline: "No tricks, no acrobatics. A small, fast PDF and Markdown viewer.",
    description:
      "A PDF and Markdown viewer that opens fast and stays out of the way. Tabs, splits, word-by-word compare, page editing, markup, and digital signatures. Free and open source, on Mac, Windows, and Linux.",
    features: [
      "Tabs and split panes, thumbnails, outlines, regex search, dark pages",
      "Highlights, drawings, comments, sticky notes, and form filling, saved back into the PDF",
      "Reorder, rotate, delete, extract, merge, OCR, and password pages, all undoable",
      "Compare PDFs word by word and Markdown line by line, then export a report",
      "Markdown with tables, task lists, code highlighting, and a live source editor",
      "Verify and sign PDFs with certificates you already have. Your key never leaves the machine",
    ],
    platforms: ["macOS", "Windows", "Linux"],
    tags: ["Tauri", "Rust", "PDF", "Open source"],
    accent: "orange",
    status: "active",
    sticker: "free",
    links: [
      { label: "getclumsy.app", href: "https://getclumsy.app" },
      { label: "GitHub", href: "https://github.com/ry4nolson/clumsy" },
    ],
  },
  {
    slug: "knurlink",
    title: "knURLink",
    tagline: "A menu bar app that sends every link to the right browser or profile.",
    description:
      "knURLink sets itself as your default browser and then decides where each link actually goes. Rules match on domain, path, or the app the link came from. No match? A little picker pops up at your cursor.",
    features: [
      "One bubble per browser, plus one per profile for Chromium browsers and Safari",
      "Domain, path, and source app rules that combine",
      "Opens Safari profile windows and private or incognito windows",
      "Sends Linear links straight to the Linear app",
      "A rule tester that shows which rule wins, and hold Option to skip the rules",
      "Links and rules stay on your Mac. The only network call is an optional update check",
    ],
    platforms: ["macOS 14+"],
    tags: ["macOS", "Swift", "Menu bar", "MIT"],
    accent: "violet",
    status: "active",
    sticker: "MIT",
    links: [
      { label: "Website", href: "https://ry4nolson.github.io/knurlink/" },
      { label: "GitHub", href: "https://github.com/ry4nolson/knurlink" },
    ],
  },
  {
    slug: "guitloft",
    title: "Guitloft",
    tagline: "A parametric electric guitar designer that runs in your browser.",
    description:
      "A CAD-ish editor for electric guitar designs. Pick a body, bend the curves, fan the frets, move the neck joint and the bridge follows. Then export clean SVG. It's a foundation for a build-ready tool, not a finished fabrication product.",
    features: [
      "Parametric body templates with manual Bézier edits that stick",
      "Multiscale frets with separate bass and treble scale lengths",
      "Scale-locked bridge that holds nut-to-bridge distance when the neck moves",
      "Hardtail, TOM, double-lock, and sync trem bridges",
      "Headless, paddle, 6-inline, 3x3, and pointy headstocks with tuner layouts",
      "Reference image tracing, JSON save and load, SVG export in three styles",
    ],
    platforms: ["Web"],
    tags: ["React", "TypeScript", "SVG", "Zustand"],
    accent: "sky",
    status: "active",
    sticker: "wip",
    links: [{ label: "GitHub", href: "https://github.com/ry4nolson/guitar-generator" }],
  },
  {
    slug: "the-annex",
    title: "The Annex",
    tagline: "Sync your Mac folders to your NAS from the menu bar.",
    description:
      "A macOS menu bar app that syncs your folders to your NAS, with an optional symlink mode so files live on the NAS but still feel local. Open source (GPL-3.0), pay what you want.",
    features: [
      "Sync pairs with per-folder controls",
      "Symlink mode so the NAS holds the files and your Mac holds the shortcuts",
      "Searchable activity log and transfer stats",
      "Scheduling and rsync options for people who like knobs",
      "In-app changelog and update controls",
    ],
    platforms: ["macOS"],
    tags: ["macOS", "Swift", "NAS", "Open source"],
    accent: "lime",
    status: "active",
    sticker: "GPL",
    links: [
      { label: "theannex.app", href: "https://theannex.app" },
      { label: "GitHub", href: "https://github.com/ry4nolson/TheAnnex" },
    ],
    screenshots: [
      { src: "/screenshots/theannex/GeneralTab.png", alt: "General tab, devices and status" },
      { src: "/screenshots/theannex/SyncFoldersTab.png", alt: "Sync Folders tab, sync pairs and controls" },
      { src: "/screenshots/theannex/ActivityLogTab.png", alt: "Activity Log tab, searchable sync log" },
      { src: "/screenshots/theannex/StatisticsTab.png", alt: "Statistics tab, charts and transfer metrics" },
      { src: "/screenshots/theannex/AdvancedTab.png", alt: "Advanced tab, scheduling and rsync options" },
      { src: "/screenshots/theannex/WhatsNewTab.png", alt: "What's New tab, changelog inside the app" },
      { src: "/screenshots/theannex/AboutTab.png", alt: "About tab, version and update controls" },
    ],
  },
  {
    slug: "cutover",
    title: "Cutover",
    tagline: "Website migration diff. Old domain vs new domain, one scan.",
    description:
      "Compared an old site and a new one in a single scan and flagged missing pages, broken redirects, and performance regressions before go-live. Core Web Vitals and CSV export included.",
    features: [
      "Missing page detection across old and new domains",
      "Redirect chain validation",
      "TTFB, LCP, and Core Web Vitals comparison",
      "CSV export",
    ],
    platforms: ["Web"],
    tags: ["React", "Migration", "QA"],
    accent: "stone",
    status: "deprecated",
    statusNote:
      "Cutover is retired. It's not getting updates and the hosted version may go away. Leaving it here for the record.",
    links: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const activeProjects = projects.filter((p) => p.status === "active");
export const deprecatedProjects = projects.filter((p) => p.status === "deprecated");

/** static class strings so tailwind can see them */
export const accentClasses: Record<
  ProjectAccent,
  { bg: string; soft: string; text: string; ring: string }
> = {
  orange: { bg: "bg-brand-primary", soft: "bg-orange-100", text: "text-brand-primary-dark", ring: "ring-brand-primary" },
  lime: { bg: "bg-lime-400", soft: "bg-lime-100", text: "text-lime-800", ring: "ring-lime-400" },
  violet: { bg: "bg-violet-500", soft: "bg-violet-100", text: "text-violet-800", ring: "ring-violet-500" },
  sky: { bg: "bg-sky-400", soft: "bg-sky-100", text: "text-sky-800", ring: "ring-sky-400" },
  pink: { bg: "bg-pink-400", soft: "bg-pink-100", text: "text-pink-800", ring: "ring-pink-400" },
  stone: { bg: "bg-stone-400", soft: "bg-stone-200", text: "text-stone-700", ring: "ring-stone-400" },
};
