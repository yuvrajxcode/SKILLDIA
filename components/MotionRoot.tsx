"use client";

import { useEffect } from "react";

/**
 * Drives scroll reveals and the hero entrance without any dependency.
 * - Adds `motion-ready` to <html> so scroll-reveal items start hidden.
 * - Marks `[data-reveal]` elements `is-inview` as they enter the viewport.
 * - Adds `hero-in` once the intro starts opening, or straight away when the
 *   intro is skipped, so the hero lines rise as the iris reveals the page.
 * Reduced-motion users are left untouched: everything stays visible.
 */
export default function MotionRoot() {
  useEffect(() => {
    const root = document.documentElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) return;
    if (typeof IntersectionObserver === "undefined") return;

    root.classList.add("has-motion", "motion-ready");

    let heroIn = false;
    const startHero = () => {
      if (heroIn) return;
      heroIn = true;
      root.classList.add("hero-in");
    };

    const introRunning =
      root.classList.contains("intro-lock") ||
      root.classList.contains("intro-play");
    let heroTimer = 0;
    let heroObserver: MutationObserver | null = null;

    if (introRunning) {
      // Fresh visit: the intro runs 0–1600ms and the iris opens from 1300ms.
      // Start the hero slightly before that so the text is already moving.
      heroTimer = window.setTimeout(startHero, 1220);
      heroObserver = new MutationObserver(() => {
        if (
          !root.classList.contains("intro-lock") &&
          !root.classList.contains("intro-play")
        ) {
          startHero();
        }
      });
      heroObserver.observe(root, {
        attributes: true,
        attributeFilter: ["class"],
      });
    } else {
      requestAnimationFrame(() => requestAnimationFrame(startHero));
    }
    const heroFailsafe = window.setTimeout(startHero, 3200);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
    );

    const observed = new WeakSet<Element>();
    const observe = (el: Element) => {
      if (observed.has(el)) return;
      observed.add(el);
      io.observe(el);
    };
    const scan = (root: ParentNode) => {
      if (root instanceof Element && root.matches("[data-reveal]")) {
        observe(root);
      }
      root.querySelectorAll?.("[data-reveal]").forEach(observe);
    };

    scan(document);

    // Client-side route changes add new [data-reveal] nodes after this effect
    // has mounted. Observe them too so they reveal on scroll.
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) scan(node);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mutations.disconnect();
      heroObserver?.disconnect();
      clearTimeout(heroTimer);
      clearTimeout(heroFailsafe);
    };
  }, []);

  return null;
}
