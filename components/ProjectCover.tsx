import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio";

/**
 * Project cover for client projects. Uses the real cover image when one is
 * supplied in the portfolio data. Until then it renders a typographic poster
 * that is clearly labelled as an image placeholder.
 */
export default function ProjectCover({
  project,
}: {
  project: PortfolioProject;
}) {
  return (
    <span className={`pcover pcover--${project.coverArt}`}>
      {project.coverImage ? (
        <Image
          src={project.coverImage}
          alt={project.coverAlt ?? `${project.name} — client project`}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 960px) 46vw, 40vw"
          className="pcover__img"
        />
      ) : (
        <span className="pcover__art" aria-hidden="true">
          <span className="pcover__ghost">{project.monogram}</span>
        </span>
      )}
      <span className="pcover__badge">Client Project</span>
      {!project.coverImage ? (
        <span className="pcover__note">Image placeholder</span>
      ) : null}
      <span className="pcover__bottom">
        <span className="pcover__name">{project.name}</span>
        <span className="pcover__sub">
          {project.industry}
          {project.location ? ` · ${project.location}` : ""}
        </span>
      </span>
    </span>
  );
}
