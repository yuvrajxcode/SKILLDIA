import Link from "next/link";
import { CONTACT } from "@/lib/contact";
import { Wordmark } from "./ui";

const explore = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "About Us", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Let\u2019s Connect", href: "/contact" },
];

const serviceLinks = [
  {
    label: "Branding & Identity",
    href: "/services/custom-growth",
  },
  {
    label: "Social Media & Creative Content",
    href: "/services/organic-marketing",
  },
  {
    label: "Digital Marketing & Advertising",
    href: "/services/performance-marketing",
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" className="brand-tile" aria-label="SKILLDIA \u2014 home">
              <Wordmark tone="brand" />
            </Link>
            <p>
              SKILLDIA is a creative marketing agency based in{" "}
              {CONTACT.location}. We build brands that refuse to be ignored.
            </p>
          </div>

          <div className="site-footer__cols">
            <div>
              <h2 className="site-footer__title">Explore</h2>
              <ul className="site-footer__list">
                {explore.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="flink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="site-footer__title">Services</h2>
              <ul className="site-footer__list">
                {serviceLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="flink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="site-footer__title">Studio</h2>
              <ul className="site-footer__list">
                <li className="site-footer__plain">{CONTACT.location}</li>
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flink"
                  >
                    {CONTACT.email}
                  </a>
                </li>
                <li className="site-footer__soon">
                  Social profiles are coming soon.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; 2026 SKILLDIA. All rights reserved.</p>
          <div className="site-footer__legal">
            <Link href="/privacy" className="flink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="flink">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
