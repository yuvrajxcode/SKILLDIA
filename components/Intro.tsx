"use client";

import { Fragment, useEffect, useState } from "react";

const STORAGE_KEY = "skilldia:intro";
/** Total intro length in ms, including the transition to the homepage. */
export const INTRO_DURATION = 1600;

const LETTERS = "SKILLDIA".split("");
/** Tagline split into four reveal groups. Joined they read:
 *  "We make brands impossible to ignore." */
const TAGLINE_GROUPS = ["We make", "brands", "impossible to", "ignore."];

/**
 * Full-screen cinematic brand intro. Plays once per browsing session.
 * All motion is CSS-driven (transform, opacity, clip-path, filter) so it
 * stays on the compositor. If JavaScript or animation fails, the overlay is
 * removed at the end of the timeline and the homepage stays usable.
 */
export default function Intro() {
  const [phase, setPhase] = useState<"idle" | "playing" | "gone">("idle");

  useEffect(() => {
    const root = document.documentElement;
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // Storage blocked: play the intro, it is still safe.
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || reduced) {
      root.classList.add("intro-skip");
      setPhase("gone");
      return;
    }

    root.classList.add("intro-lock");
    const raf = requestAnimationFrame(() => {
      root.classList.add("intro-play");
      setPhase("playing");
      performance.mark("skilldia:intro:start");
    });

    const done = window.setTimeout(() => {
      performance.mark("skilldia:intro:end");
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors.
      }
      root.classList.remove("intro-lock", "intro-play");
      root.classList.add("intro-skip");
      setPhase("gone");
    }, INTRO_DURATION);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
      root.classList.remove("intro-lock", "intro-play");
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`intro${phase === "playing" ? " is-playing" : ""}`}
      aria-hidden="true"
      data-intro="skilldia"
    >
      <span className="intro__glow" />
      <div className="intro__stage">
        <div className="intro__logo">
          {LETTERS.map((letter, index) => (
            <span
              key={index}
              className={`intro__letter ${index < 5 ? "is-light" : "is-dark"}`}
              style={{ "--i": index } as React.CSSProperties}
            >
              <span className="intro__glyph">{letter}</span>
            </span>
          ))}
        </div>
        <p className="intro__tagline">
          {TAGLINE_GROUPS.map((words, index) => (
            <Fragment key={index}>
              <span
                className="intro__word"
                style={{ "--w": index } as React.CSSProperties}
              >
                <span className="intro__word-inner">{words}</span>
              </span>
              {index < TAGLINE_GROUPS.length - 1 ? " " : null}
            </Fragment>
          ))}
        </p>
      </div>
    </div>
  );
}
