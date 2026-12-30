"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** 0–1. Higher values move the button further toward the pointer. */
  strength?: number;
};

/**
 * Subtle magnetic pull for primary CTAs. The outer span stays still as the
 * hit area, so the inner content can move without flicker. Desktop mouse
 * pointers only; touch and reduced-motion users get the normal button.
 */
export default function Magnetic({
  children,
  className,
  strength = 0.2,
}: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!el || !inner) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    let raf = 0;
    let rect: DOMRect | null = null;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      const settled = Math.abs(tx - cx) < 0.05 && Math.abs(ty - cy) < 0.05;
      if (settled) {
        cx = tx;
        cy = ty;
      }
      inner.style.transform =
        settled && tx === 0 && ty === 0
          ? ""
          : `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const enter = () => {
      rect = el.getBoundingClientRect();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!rect) rect = el.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      tx = Math.max(-14, Math.min(14, x * strength));
      ty = Math.max(-10, Math.min(10, y * strength));
      kick();
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      rect = null;
      kick();
    };

    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      inner.style.transform = "";
    };
  }, [strength]);

  return (
    <span
      ref={ref}
      className={`magnetic${className ? ` ${className}` : ""}`}
    >
      <span ref={innerRef} className="magnetic__inner">
        {children}
      </span>
    </span>
  );
}
