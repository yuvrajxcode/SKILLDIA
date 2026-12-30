/**
 * Shared homepage content. Client work and results are never invented here,
 * and the case studies section stays honest until real, verified stories
 * are ready.
 */

import { blueprints } from "./blueprints";

export type Service = {
  slug: string;
  index: string;
  name: string;
  text: string;
};

export const services: Service[] = [
  {
    slug: "branding",
    index: "01",
    name: "Branding & Identity",
    text: "Building distinctive identities, brand positioning, visual systems and meaningful brand communication.",
  },
  {
    slug: "social",
    index: "02",
    name: "Social Media & Creative Content",
    text: "Creating strategic social content, visual campaigns, reels, creative assets and consistent digital communication.",
  },
  {
    slug: "digital",
    index: "03",
    name: "Digital Marketing & Advertising",
    text: "Helping businesses reach relevant audiences through marketing strategies, paid advertising and campaign optimization.",
  },
];

export type Industry = {
  slug: string;
  index: string;
  name: string;
  text: string;
  /** Dedicated industry page. */
  href?: string;
};

/**
 * The homepage and /industries list are derived from the shared blueprint
 * data, so industry pages, blueprints and listings stay in sync.
 */
export const industries: Industry[] = blueprints.map((blueprint, index) => ({
  slug: blueprint.slug,
  index: String(index + 1).padStart(2, "0"),
  name: blueprint.industryName,
  text: blueprint.homeText,
  href: `/industries/${blueprint.slug}`,
}));

export const reasons = [
  {
    title: "Strategy before execution",
    text: "We define the direction before we design a single asset, so every piece of work has a reason to exist.",
  },
  {
    title: "Creativity with a purpose",
    text: "Every idea has a job to do: inform, connect or convert.",
  },
  {
    title: "Understanding the audience",
    text: "We study who the brand needs to reach, and why they should care.",
  },
  {
    title: "Consistency over temporary attention",
    text: "A brand grows when every touchpoint says the same thing, and says it well.",
  },
  {
    title: "Focus on meaningful outcomes",
    text: "We measure success by business progress, not by noise.",
  },
];

export const stages = [
  {
    index: "01",
    name: "Discover",
    text: "Understand the business, the market and its audience.",
  },
  {
    index: "02",
    name: "Strategize",
    text: "Establish the creative and marketing direction.",
  },
  {
    index: "03",
    name: "Create",
    text: "Develop the brand, content and campaigns.",
  },
  {
    index: "04",
    name: "Launch",
    text: "Execute the planned marketing activities.",
  },
  {
    index: "05",
    name: "Optimize",
    text: "Evaluate performance and improve.",
  },
];
