import Link from "next/link";
import type { CSSProperties } from "react";
import type { PortfolioProject } from "@/lib/portfolio";
import ProjectCover from "./ProjectCover";
import { Arrow } from "./ui";

/** Clickable client project entry used on the Work directory and industry page. */
export default function WorkCard({
  project,
  index,
  delay = 0,
}: {
  project: PortfolioProject;
  index: number;
  delay?: number;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`work-card${index === 0 ? " work-card--wide" : ""}`}
      data-reveal="up"
      style={{ "--d": `${delay}ms` } as CSSProperties}
      data-cursor="view"
      data-cursor-label="View project"
    >
      <ProjectCover project={project} />
      <span className="work-card__meta">
        <span className="work-card__num">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="work-card__body">
          <span className="work-card__name">{project.name}</span>
          <span className="work-card__info">
            {project.industry}
            {project.location ? ` — ${project.location}` : ""}
          </span>
        </span>
        <span className="work-card__arrow" aria-hidden="true">
          <Arrow />
        </span>
      </span>
    </Link>
  );
}
