/**
 * Art direction for the /industries directory.
 *
 * Each industry gets one distinct photograph stored in
 * /public/industries/<slug>.jpg (1280 x 800, 16:10). The photos are generic
 * industry scenes, not SKILLDIA client work, and contain no client logos.
 *
 * Source: Pexels (https://www.pexels.com/license/). Full credits are kept in
 * public/industries/CREDITS.md.
 */
export type IndustryVisual = {
  /** Path inside /public. */
  src: string;
  /** Meaningful description of the photograph for assistive technology. */
  alt: string;
};

export const industryVisuals: Record<string, IndustryVisual> = {
  "cafes-restaurants": {
    src: "/industries/cafes-restaurants.jpg",
    alt: "Fine dining dishes plated on a sunlit table",
  },
  "real-estate": {
    src: "/industries/real-estate.jpg",
    alt: "Modern multi-storey villa with a pool lit at twilight",
  },
  fashion: {
    src: "/industries/fashion.jpg",
    alt: "Fashion model in a dramatic black gown, black and white editorial portrait",
  },
  automobiles: {
    src: "/industries/automobiles.jpg",
    alt: "Dark sports car speeding through city lights at night",
  },
  hospitality: {
    src: "/industries/hospitality.jpg",
    alt: "Luxury resort pool and lantern-lit courtyard at dusk",
  },
  "fitness-wellness": {
    src: "/industries/fitness-wellness.jpg",
    alt: "Sunlit modern gym with training machines and wooden floors",
  },
  jewellery: {
    src: "/industries/jewellery.jpg",
    alt: "Traditional gold jewellery set displayed on dark fabric",
  },
  education: {
    src: "/industries/education.jpg",
    alt: "Students collaborating at tables in a bright modern classroom",
  },
};

export function getIndustryVisual(slug: string): IndustryVisual | undefined {
  return industryVisuals[slug];
}
