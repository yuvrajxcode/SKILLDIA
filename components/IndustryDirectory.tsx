import Link from "next/link";
import { Arrow } from "./ui";
import IndustryIcon from "./IndustryIcon";
import type { Industry } from "@/lib/content";

/**
 * Editorial industry directory for /industries.
 *
 * Every row is one link to its dedicated industry page. The name and
 * description sit on the left, with a custom line emblem on the right.
 * Hover and keyboard focus give the same restrained feedback: the name
 * turns crimson, the emblem shifts slightly and the orbit ring turns.
 */
export default function IndustryDirectory({
  industries,
}: {
  industries: Industry[];
}) {
  return (
    <ol className="idir" aria-label="Industries">
      {industries.map((industry) => (
        <li key={industry.slug} id={industry.slug} className="idir__item">
          <Link
            href={industry.href ?? `/industries#${industry.slug}`}
            className="idir__row"
          >
            <span className="idir__num" aria-hidden="true">
              {industry.index}
            </span>
            <span className="idir__body">
              <span className="idir__name">{industry.name}</span>
              <span className="idir__text">{industry.text}</span>
            </span>
            <span className="idir__visual" aria-hidden="true">
              <span className="idir__orbit" />
              <span className="idir__emblem">
                <IndustryIcon slug={industry.slug} />
              </span>
            </span>
            <span className="idir__arrow" aria-hidden="true">
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
