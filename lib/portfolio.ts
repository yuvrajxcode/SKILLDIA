/**
 * Shared client portfolio data.
 *
 * Only verified facts live here: the seven client names supplied by SKILLDIA
 * and their shared café / restaurant category. Campaign details, results,
 * deliverables and media are added only when the client supplies or approves
 * them. Empty arrays and `coverImage: null` deliberately render labelled
 * placeholders instead of invented work.
 *
 * To add another client later:
 *   1. Add a project object below (and set its `featured` flag if it belongs
 *      on the homepage).
 *   2. Add its media files under `public/media/<slug>/` and reference them
 *      in `coverImage`, `reels`, `photography` and `social`.
 * The dynamic `/work/[slug]` route, the Work directory and the industry page
 * update automatically.
 */

export type CoverArt =
  | "waah"
  | "cafekassa"
  | "peepal"
  | "skyfall"
  | "lilys"
  | "bmb"
  | "silly"
  | "default";

export type MediaAsset = {
  /** Path inside /public, for example /media/waah-sweets/photo-01.jpg */
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type VideoAsset = {
  title: string;
  /** Locally hosted file inside /public, for example /media/waah-sweets/reel-01.mp4 */
  src?: string;
  /** Embed URL for a hosted reel or video. Use when the file is not local. */
  embedUrl?: string;
  /** Optional poster image inside /public for local video files. */
  poster?: string;
  caption?: string;
  orientation?: "portrait" | "landscape";
};

export type ProjectStatus = "client" | "concept";

export type PortfolioProject = {
  name: string;
  slug: string;
  /** Only set this when the location is verified. */
  location?: string;
  industry: string;
  status: ProjectStatus;
  /** Short one-line description for cards and metadata. */
  description: string;
  /** Project introduction shown on the project page hero. */
  intro: string;
  coverImage: string | null;
  coverAlt?: string;
  coverArt: CoverArt;
  monogram: string;
  reels: VideoAsset[];
  photography: MediaAsset[];
  social: MediaAsset[];
  /** Actual services and deliverables provided by SKILLDIA. Leave empty until confirmed. */
  services: string[];
  /** Featured projects appear on the homepage Work section (first four, in data order). */
  featured: boolean;
};

const CAFE_INDUSTRY = "Cafés & Restaurants";

const pendingIntro = (name: string) =>
  `${name} is a client project in SKILLDIA's café and restaurant portfolio. Project media and confirmed service details are being added to this page.`;

export const clientProjects: PortfolioProject[] = [
  {
    name: "Waah Sweets",
    slug: "waah-sweets",
    industry: CAFE_INDUSTRY,
    status: "client",
    description: "Waah Sweets is a sweets business and a confirmed SKILLDIA client.",
    intro: pendingIntro("Waah Sweets"),
    coverImage: null,
    coverArt: "waah",
    monogram: "WS",
    reels: [],
    photography: [],
    social: [],
    services: [],
    featured: true,
  },
  {
    name: "CafeKassa",
    slug: "cafekassa",
    industry: CAFE_INDUSTRY,
    status: "client",
    description: "CafeKassa is a café and restaurant client of SKILLDIA.",
    intro: pendingIntro("CafeKassa"),
    coverImage: null,
    coverArt: "cafekassa",
    monogram: "CK",
    reels: [],
    photography: [],
    social: [],
    services: [],
    featured: true,
  },
  {
    name: "Peepal Jaipur",
    slug: "peepal-jaipur",
    location: "Jaipur",
    industry: CAFE_INDUSTRY,
    status: "client",
    description: "Peepal Jaipur is a café and restaurant client of SKILLDIA.",
    intro: pendingIntro("Peepal Jaipur"),
    coverImage: null,
    coverArt: "peepal",
    monogram: "PJ",
    reels: [],
    photography: [],
    social: [],
    services: [],
    featured: true,
  },
  {
    name: "Skyfall Jaipur",
    slug: "skyfall-jaipur",
    location: "Jaipur",
    industry: CAFE_INDUSTRY,
    status: "client",
    description: "Skyfall Jaipur is a café and restaurant client of SKILLDIA.",
    intro: pendingIntro("Skyfall Jaipur"),
    coverImage: null,
    coverArt: "skyfall",
    monogram: "SJ",
    reels: [],
    photography: [],
    social: [],
    services: [],
    featured: true,
  },
  {
    name: "Lily's Cafe",
    slug: "lilys-cafe",
    industry: CAFE_INDUSTRY,
    status: "client",
    description: "Lily's Cafe is a café and restaurant client of SKILLDIA.",
    intro: pendingIntro("Lily's Cafe"),
    coverImage: null,
    coverArt: "lilys",
    monogram: "LC",
    reels: [],
    photography: [],
    social: [],
    services: [],
    featured: false,
  },
  {
    name: "BMB Sweets",
    slug: "bmb-sweets",
    industry: CAFE_INDUSTRY,
    status: "client",
    description: "BMB Sweets is a sweets business and a confirmed SKILLDIA client.",
    intro: pendingIntro("BMB Sweets"),
    coverImage: null,
    coverArt: "bmb",
    monogram: "BS",
    reels: [],
    photography: [],
    social: [],
    services: [],
    featured: false,
  },
  {
    name: "Silly Rabbit Kafe",
    slug: "silly-rabbit-kafe",
    industry: CAFE_INDUSTRY,
    status: "client",
    description: "Silly Rabbit Kafe is a café and restaurant client of SKILLDIA.",
    intro: pendingIntro("Silly Rabbit Kafe"),
    coverImage: null,
    coverArt: "silly",
    monogram: "SR",
    reels: [],
    photography: [],
    social: [],
    services: [],
    featured: false,
  },
];

/** Homepage Selected Work: the first four featured clients, in data order. */
export const featuredClientProjects = clientProjects
  .filter((project) => project.status === "client" && project.featured)
  .slice(0, 4);

export function getClientProject(slug: string) {
  return clientProjects.find(
    (project) => project.slug === slug && project.status === "client",
  );
}
