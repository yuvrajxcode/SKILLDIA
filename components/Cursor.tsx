"use client";

import { useEffect, useRef } from "react";

/**
 * Accent cursor: a small crimson dot that trails the pointer, grows over
 * links and becomes a "View" disc over project covers. The native cursor
 * stays visible everywhere except project covers, so text selection and
 * form usability never change. Disabled for touch and reduced motion.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    document.documentElement.classList.add("has-cursor");
    const label = el.querySelector<HTMLElement>(".cursor__label");
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;
    let visible = false;
    let mode = "";

    const render = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      if (Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1) {
        x = tx;
        y = ty;
        raf = 0;
      } else {
        raf = requestAnimationFrame(render);
      }
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    const setMode = (next: string, text: string) => {
      if (next === mode) return;
      mode = next;
      if (next) el.dataset.mode = next;
      else delete el.dataset.mode;
      if (label) label.textContent = text;
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!visible) {
        visible = true;
        x = tx = event.clientX;
        y = ty = event.clientY;
        el.classList.add("is-visible");
        render();
      }
      tx = event.clientX;
      ty = event.clientY;
      kick();

      const target = event.target instanceof Element ? event.target : null;
      const view =
        target?.closest<HTMLElement>("[data-cursor='view']") ?? null;
      if (view) {
        setMode("view", view.dataset.cursorLabel ?? "View");
      } else if (
        target?.closest("a, button, [role='button'], input, textarea, select")
      ) {
        setMode("hover", "");
      } else {
        setMode("", "");
      }
    };
    const down = () => el.classList.add("is-down");
    const up = () => el.classList.remove("is-down");
    const leave = () => {
      visible = false;
      el.classList.remove("is-visible");
      setMode("", "");
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("mouseleave", leave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span className="cursor__label" />
    </div>
  );
}
