import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Magnetic from "@/components/Magnetic";
import { Arrow, Kicker, SplitLines } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services — Choose Your Goal — SKILLDIA",
  description:
    "Choose the growth direction that moves your business forward: organic marketing, performance marketing or a custom growth plan from SKILLDIA.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

const goals = [
  {
    index: "01",
    slug: "organic-marketing",
    name: "Organic Marketing",
    support: "Build your brand organically.",
    description:
      "Consistent content, creative storytelling and stronger social presence.",
    cta: "Explore Organic Plans",
    href: "/services/organic-marketing",
  },
  {
    index: "02",
    slug: "performance-marketing",
    name: "Performance Marketing",
    support: "Turn attention into action.",
    description:
      "Paid campaigns, audience targeting and conversion-focused optimisation.",
    cta: "Explore Performance Plans",
    href: "/services/performance-marketing",
  },
  {
    index: "03",
    slug: "custom-growth",
    name: "Custom Growth",
    support: "Your goals. Your strategy.",
    description:
      "Build a marketing solution around your business requirements.",
    cta: "Build Your Custom Plan",
    href: "/services/custom-growth",
  },
];

export default function ServicesPage() {
  return (
    <div className="page services-page">
      <Header />

      <main id="main">
        <section
          className="svc-section svc-section--ink svc-goals"
          aria-labelledby="goals-title"
        >
          <div className="shell">
            <Kicker>Services &mdash; SKILLDIA</Kicker>

            <div className="goals__head">
              <SplitLines
                as="h1"
                id="goals-title"
                className="goals__title"
                delay={40}
                lines={[
                  "Choose Your",
                  <span className="accent" key="goal">
                    Goal.
                  </span>,
                ]}
              />
              <p className="goals__lead" data-reveal="blur" style={d(120)}>
                Choose the growth direction that moves your business forward.
              </p>
            </div>

            <div className="goals">
              {goals.map((goal, index) => (
                <article
                  key={goal.slug}
                  className="goal"
                  data-reveal="up"
                  style={d(index * 90)}
                >
                  <span className="goal__num" aria-hidden="true">
                    {goal.index}
                  </span>
                  <div className="goal__main">
                    <h2 className="goal__name">{goal.name}</h2>
                    <p className="goal__support">{goal.support}</p>
                    <p className="goal__desc">{goal.description}</p>
                  </div>
                  <div className="goal__action">
                    <Magnetic strength={0.16}>
                      <Link
                        href={goal.href}
                        className="btn btn--outline goal__cta"
                      >
                        {goal.cta} <Arrow />
                      </Link>
                    </Magnetic>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
