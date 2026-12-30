import Link from "next/link";
import { Fragment } from "react";
import Magnetic from "./Magnetic";
import { Arrow, Sparkle } from "./ui";
import type { IndustryBlueprint } from "@/lib/blueprints";

/**
 * Prominent Growth Blueprint promotion shown near the top of every industry
 * page. Links to the industry's dedicated blueprint route.
 */
export default function BlueprintCta({
  blueprint,
}: {
  blueprint: IndustryBlueprint;
}) {
  return (
    <section
      className="blueprint-band"
      id="growth-blueprint"
      aria-labelledby="blueprint-cta-title"
    >
      <div className="shell">
        <aside className="blueprint-promo" data-reveal="blur">
          <Sparkle className="blueprint-promo__burst" />
          <div className="blueprint-promo__main">
            <span className="blueprint-promo__eyebrow">
              Growth Blueprint &mdash; {blueprint.industryName}
            </span>
            <h2 id="blueprint-cta-title" className="blueprint-promo__title">
              {blueprint.promoHeadlineLines.map((line, index) => (
                <Fragment key={line}>
                  {index > 0 ? " " : null}
                  <span className="blueprint-promo__line">
                    {index === blueprint.promoHeadlineLines.length - 1 ? (
                      <span className="accent">{line}</span>
                    ) : (
                      line
                    )}
                  </span>
                </Fragment>
              ))}
            </h2>
            <p className="blueprint-promo__text">{blueprint.promoText}</p>
          </div>
          <div className="blueprint-promo__side">
            <Magnetic>
              <Link
                href={`/blueprints/${blueprint.slug}`}
                className="btn btn--paper"
              >
                Explore the {blueprint.blueprintName} <Arrow />
              </Link>
            </Magnetic>
            <p className="blueprint-promo__hint">
              Recommended strategic framework &mdash; not a guarantee of
              results.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
