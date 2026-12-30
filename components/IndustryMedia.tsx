"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Industry photograph with a graceful fallback. If the file is missing or
 * fails to load, a typographic panel replaces the broken image instead.
 */
export default function IndustryMedia({
  src,
  alt,
  fallback,
}: {
  src: string;
  alt: string;
  fallback: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="idir__fallback" role="img" aria-label={alt}>
        {fallback}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 900px) 104px, (max-width: 1280px) 17vw, 220px"
      className="idir__img"
      onError={() => setFailed(true)}
    />
  );
}
