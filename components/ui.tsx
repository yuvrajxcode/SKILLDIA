import { Fragment } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";

/** Diagonal arrow used on links and CTAs. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      className={`arrow${className ? ` ${className}` : ""}`}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.5 9.5 9.5 2.5M9.5 2.5H4.1M9.5 2.5v5.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Four-point brand sparkle. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M50 0c5 32 18 45 50 50-32 5-45 18-50 50-5-32-18-45-50-50C32 45 45 32 50 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * SKILLDIA wordmark. `brand` uses the official lockup: white SKILL and
 * near-black DIA on crimson. `dark` adapts it for the ink background.
 */
export function Wordmark({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "brand";
  className?: string;
}) {
  return (
    <span
      className={`wordmark wordmark--${tone}${className ? ` ${className}` : ""}`}
    >
      SKILL<span className="wordmark__dia">DIA</span>
    </span>
  );
}

/** Small uppercase section label with a crimson marker. */
export function Kicker({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`kicker${className ? ` ${className}` : ""}`}>{children}</p>
  );
}

type SplitLinesProps = {
  as?: "h1" | "h2" | "h3" | "p";
  lines: ReactNode[];
  className?: string;
  id?: string;
  delay?: number;
  /** When true the lines animate with the hero entrance instead of on scroll. */
  hero?: boolean;
};

/**
 * Heading with one overflow mask per line. Lines slide up from below the
 * mask with a staggered delay, driven purely by CSS.
 */
export function SplitLines({
  as = "h2",
  lines,
  className,
  id,
  delay = 0,
  hero = false,
}: SplitLinesProps) {
  const Tag = as as ElementType;
  const attrs = hero ? { "data-hero": "line" } : { "data-reveal": "lines" };
  return (
    <Tag
      id={id}
      className={`split${className ? ` ${className}` : ""}`}
      {...attrs}
      style={{ "--d": `${delay}ms`, "--hd": `${delay}ms` } as CSSProperties}
    >
      {lines.map((line, index) => (
        <Fragment key={index}>
          {index > 0 ? " " : null}
          <span className="rl">
            <span className="rl__in" style={{ "--i": index } as CSSProperties}>
              {line}
            </span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
