/**
 * Refined line icon for each industry in the /industries directory.
 *
 * The icons use the shared 48 x 48 grid, rounded strokes and a single
 * crimson accent detail. They inherit colour from the parent row so hover
 * and keyboard focus states stay consistent with the rest of the site.
 */

type IconProps = {
  slug: string;
};

const svgProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "idir__icon",
  "aria-hidden": true,
  focusable: false,
} as const;

export default function IndustryIcon({ slug }: IconProps) {
  switch (slug) {
    case "cafes-restaurants":
      return (
        <svg {...svgProps}>
          <path d="M14 11v7c0 1.7 1.3 3 3 3s3-1.3 3-3v-7" />
          <path d="M17 11v6.5" />
          <path d="M17 21v17" />
          <path d="M32 11c2.8 2.2 4.5 5.5 4.5 9.5V25h-9v-4.5c0-4 1.7-7.3 4.5-9.5Z" />
          <path d="M32 25v13" />
          <path className="idir__icon-accent" d="M23 9c1.5-.9 3-.9 4.5 0" />
        </svg>
      );

    case "real-estate":
      return (
        <svg {...svgProps}>
          <path d="M14 39V16l10-5v28" />
          <path d="M24 22h11v17" />
          <path d="M8 39h32" />
          <path d="M18 19h2M18 24h2M18 29h2M18 34h2" />
          <path d="M28 27h3M28 32h3" />
          <path className="idir__icon-accent" d="M24 22h11" />
        </svg>
      );

    case "fashion":
      return (
        <svg {...svgProps}>
          <path d="M18 12 11 16 8 23l6 3 2-4v17h16V22l2 4 6-3-3-7-7-4-3 3h-6Z" />
          <path className="idir__icon-accent" d="m21 15 3 3 3-3" />
        </svg>
      );

    case "automobiles":
      return (
        <svg {...svgProps}>
          <path d="M8 31v-4c0-1.7 1.3-3 3-3h2.5l4.4-6.6c.6-.9 1.6-1.4 2.6-1.4h8c1 0 2 .5 2.6 1.3l4.1 5.7H38c1.7 0 3 1.3 3 3v5" />
          <circle cx="15" cy="32" r="4" />
          <circle cx="35" cy="32" r="4" />
          <path d="M19 32h12" />
          <path className="idir__icon-accent" d="m19.5 22 3.2-4.5h5.3V22" />
        </svg>
      );

    case "hospitality":
      return (
        <svg {...svgProps}>
          <path d="M10 15 24 8l14 7" />
          <path d="M13 15v24M35 15v24" />
          <path d="M8 39h32" />
          <path d="M21 39V29h6v10" />
          <path d="M17 19h3M17 24h3M28 19h3M28 24h3" />
          <path className="idir__icon-accent" d="M10 15h28" />
        </svg>
      );

    case "fitness-wellness":
      return (
        <svg {...svgProps}>
          <path d="M15 16v16M33 16v16" />
          <path d="M15 24h18" />
          <path d="M10 21v6M38 21v6" />
          <path className="idir__icon-accent" d="M18 10h4l2-2.5 2.5 5.5 2-3H34" />
        </svg>
      );

    case "jewellery":
      return (
        <svg {...svgProps}>
          <path d="M14 18h20l-10 20Z" />
          <path d="M14 18l5-7h10l5 7" />
          <path d="m19 11 5 7 5-7" />
          <path d="m19 18 5 20 5-20" />
          <path className="idir__icon-accent" d="M36 10v4M34 12h4" />
        </svg>
      );

    case "education":
      return (
        <svg {...svgProps}>
          <path d="M8 20l16-7 16 7-16 7Z" />
          <path d="M15 24v7c0 2.2 4 4 9 4s9-1.8 9-4v-7" />
          <path className="idir__icon-accent" d="M40 20v10" />
          <circle className="idir__icon-accent" cx="40" cy="31.5" r="1.5" />
        </svg>
      );

    default:
      return (
        <svg {...svgProps}>
          <path d="M24 10l12 14-12 14L12 24Z" />
          <path className="idir__icon-accent" d="M24 17v14" />
        </svg>
      );
  }
}
