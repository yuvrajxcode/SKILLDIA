import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow } from "./ui";
import type { IndustryBusiness } from "@/lib/blueprints";

const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

/**
 * Shared business-name showcase. It renders only verified business names
 * supplied by SKILLDIA. Optional fields stay empty until real information
 * is available, so no descriptions, media or results are invented here.
 */
export default function SelectedBusinesses({
  businesses,
}: {
  businesses: IndustryBusiness[];
}) {
  if (businesses.length === 0) return null;

  return (
    <ol className="biz-index" aria-label="Selected businesses">
      {businesses.map((business, index) => {
        const row = (
          <>
            <span className="biz-index__num" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="biz-index__name">{business.name}</span>
            {business.projectUrl ? (
              <span className="biz-index__arrow" aria-hidden="true">
                <Arrow />
              </span>
            ) : (
              <span className="biz-index__mark" aria-hidden="true" />
            )}
          </>
        );

        return (
          <li
            key={business.id}
            className="biz-index__item"
            data-reveal="up"
            style={d(index * 70)}
          >
            {business.projectUrl ? (
              <Link
                href={business.projectUrl}
                className="biz-index__row biz-index__row--link"
              >
                {row}
              </Link>
            ) : (
              <div className="biz-index__row">{row}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}