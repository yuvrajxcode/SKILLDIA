"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/lib/contact";
import Magnetic from "./Magnetic";
import { Arrow, Wordmark } from "./ui";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Let\u2019s Connect", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu after a route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    const root = document.documentElement;
    if (!open) return;
    root.classList.add("menu-lock");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.classList.remove("menu-lock");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${
          open ? " is-menu-open" : ""
        }`}
      >
        <div className="shell site-header__inner">
          <Link href="/" className="site-header__logo" aria-label="SKILLDIA \u2014 home">
            <Wordmark />
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {NAV.slice(0, 4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="site-nav__link"
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__right">
            <Magnetic className="site-header__cta" strength={0.16}>
              <Link href="/contact" className="btn btn--crimson btn--sm">
                Let&rsquo;s Connect <Arrow />
              </Link>
            </Magnetic>
            <button
              ref={buttonRef}
              type="button"
              className={`menu-btn${open ? " is-open" : ""}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile">
          {NAV.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-menu__link${
                index === NAV.length - 1 ? " mobile-menu__link--cta" : ""
              }`}
              style={{ "--i": index } as React.CSSProperties}
              aria-current={isActive(item.href) ? "page" : undefined}
              tabIndex={open ? undefined : -1}
            >
              <span className="mobile-menu__num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <p className="mobile-menu__meta">
            Creative marketing agency &mdash; {CONTACT.location}
          </p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mobile-menu__mail"
            tabIndex={open ? undefined : -1}
          >
            {CONTACT.email}
          </a>
        </div>
      </div>
    </>
  );
}
