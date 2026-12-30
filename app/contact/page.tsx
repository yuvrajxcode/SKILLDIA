import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import CopyEmail from "@/components/CopyEmail";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import InquiryForm from "@/components/InquiryForm";
import Magnetic from "@/components/Magnetic";
import { Arrow, Kicker, Sparkle, SplitLines } from "@/components/ui";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Let's Work Together — SKILLDIA",
  description:
    "Tell SKILLDIA about your business, your goals and the support you need. Start a project inquiry with Neeraj or explore our services and plans.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

const heroStrip = [
  "Brand & Identity",
  "Social Media & Creative Content",
  "Digital Marketing & Advertising",
];

export default function ContactPage() {
  return (
    <div className="page contact-page">
      <Header />

      <main id="main">
        {/* ------------------------------------------- 1 — Cinematic intro */}
        <section className="contact-hero" aria-labelledby="contact-title">
          <div className="shell">
            <Kicker>Contact &mdash; SKILLDIA</Kicker>

            <div className="contact-hero__head">
              <SplitLines
                as="h1"
                id="contact-title"
                className="contact-hero__title"
                delay={40}
                lines={[
                  "Let's Work",
                  <span className="accent" key="together">
                    Together.
                  </span>,
                ]}
              />
              <span className="contact-hero__mark" aria-hidden="true">
                <Sparkle className="contact-hero__star" />
              </span>
            </div>

            <div className="contact-hero__foot">
              <p className="contact-hero__lead" data-reveal="blur" style={d(120)}>
                Every strong brand starts with a clear conversation. Tell us
                where your business is today and where you want it to go.
                SKILLDIA works with you to build the brand presence, content
                and growth strategy to get there.
              </p>
              <div
                className="contact-hero__actions"
                data-reveal="up"
                style={d(190)}
              >
                <Magnetic>
                  <Link href="#inquiry" className="btn btn--paper">
                    Start an Inquiry <Arrow />
                  </Link>
                </Magnetic>
                <Magnetic strength={0.16}>
                  <Link href="/services" className="btn btn--outline">
                    Explore Services <Arrow />
                  </Link>
                </Magnetic>
              </div>
            </div>

            <ul
              className="contact-hero__strip"
              data-reveal="up"
              style={d(240)}
            >
              {heroStrip.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------- 2 — Contact information */}
        <section
          className="section section--paper contact-info"
          id="contact-details"
          aria-labelledby="contact-info-title"
        >
          <div className="shell">
            <div className="sec-head">
              <div>
                <Kicker>01 &mdash; Contact</Kicker>
                <SplitLines
                  as="h2"
                  id="contact-info-title"
                  className="h2"
                  lines={[
                    "Start with",
                    <span className="accent" key="hello">
                      a hello.
                    </span>,
                  ]}
                />
              </div>
              <div className="sec-head__aside">
                <p data-reveal="blur" style={d(90)}>
                  Share your goals, your timeline and the kind of support you
                  are looking for. Reach Neeraj directly by email, or use the
                  inquiry form below to tell us about your business.
                </p>
              </div>
            </div>

            <div className="contact-board" data-reveal="up" style={d(120)}>
              <div className="contact-board__primary">
                <span className="contact-board__label">Primary contact</span>
                <p className="contact-board__person">{CONTACT.person}</p>
                <p className="contact-board__brand">{CONTACT.brand}</p>
                <p className="contact-board__place">{CONTACT.location}</p>
              </div>

              <div className="contact-board__details">
                <div className="contact-board__block">
                  <span className="contact-board__label">Email</span>
                  <a
                    className="contact-board__email"
                    href={`mailto:${CONTACT.email}`}
                  >
                    <span className="contact-board__email-text">
                      {CONTACT.email}
                    </span>
                    <span
                      className="contact-board__email-icon"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        focusable="false"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3.5 7 8.5 6 8.5-6" />
                      </svg>
                    </span>
                  </a>
                  <div className="contact-board__email-foot">
                    <p className="contact-board__note">
                      For project inquiries, collaborations and business
                      discussions.
                    </p>
                    <CopyEmail email={CONTACT.email} />
                  </div>
                </div>

                <div className="contact-board__block contact-board__block--location">
                  <span className="contact-board__label">Location</span>
                  <p className="contact-board__location">
                    {CONTACT.location}
                  </p>
                  <p className="contact-board__note">
                    SKILLDIA is based in Jaipur, Rajasthan, India.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------- 3 — Inquiry form */}
        <section
          className="section section--paper contact-form-section"
          id="inquiry"
          aria-labelledby="inquiry-title"
        >
          <div className="shell">
            <div className="inquiry">
              <div className="inquiry__intro">
                <Kicker>02 &mdash; Work together</Kicker>
                <SplitLines
                  as="h2"
                  id="inquiry-title"
                  className="h2"
                  lines={[
                    "Tell us about",
                    <span className="accent" key="project">
                      your project.
                    </span>,
                  ]}
                />
                <p data-reveal="blur" style={d(90)}>
                  Share a few details about your business, your goals and the
                  support you need. Fields marked with * are required. To
                  explore plans, visit the Services page.
                </p>

                <div className="inquiry__direct" data-reveal="up" style={d(150)}>
                  <span className="inquiry__direct-label">
                    Prefer email?
                  </span>
                  <a
                    className="inquiry__mail"
                    href={`mailto:${CONTACT.email}`}
                  >
                    {CONTACT.email}
                  </a>
                  <p>
                    Contact person: {CONTACT.person} &mdash; {CONTACT.location}
                  </p>
                </div>
              </div>

              <InquiryForm />
            </div>
          </div>
        </section>

        {/* ------------------------------------------- 4 — Final CTA */}
        <section
          className="section section--crimson connect contact-connect"
          id="connect"
          aria-labelledby="connect-title"
        >
          <div className="shell connect__inner">
            <Kicker className="connect__kicker">03 &mdash; Let&rsquo;s connect</Kicker>
            <SplitLines
              as="h2"
              id="connect-title"
              className="h2 connect__title"
              lines={[
                "Let\u2019s make your brand",
                <span className="accent" key="ignore">
                  impossible to ignore.
                </span>,
              ]}
            />
            <p className="connect__text" data-reveal="blur" style={d(120)}>
              Have a project in mind or want to explore a plan? Start with a
              message. We would love to hear about your business.
            </p>
            <div className="connect__actions" data-reveal="up" style={d(190)}>
              <Magnetic>
                <Link href="#inquiry" className="btn btn--paper">
                  Start an Inquiry <Arrow />
                </Link>
              </Magnetic>
              <a
                href={`mailto:${CONTACT.email}`}
                className="connect__mail u-link"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
