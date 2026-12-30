import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Magnetic from "@/components/Magnetic";
import PlanSelection from "@/components/PlanSelection";
import { Arrow, Kicker, SplitLines } from "@/components/ui";
import { performancePlans, performanceTerms } from "@/lib/marketing-plans";

export const metadata: Metadata = {
  title: "Performance Marketing Plans — SKILLDIA",
  description:
    "Meta ads management plans from SKILLDIA: Ads Starter, Ads Growth and Ads Performance Pro. Campaign setup, audience targeting, optimisation and reporting.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

export default function PerformanceMarketingPage() {
  return (
    <div className="page services-page">
      <Header />

      <main id="main">
        <section
          className="svc-section svc-section--ink"
          aria-labelledby="performance-title"
        >
          <div className="shell">
            <div className="svc-hero">
              <Link href="/services" className="svc-hero__back">
                &larr; All services
              </Link>
              <Kicker>Services &mdash; Performance Marketing</Kicker>
              <SplitLines
                as="h1"
                id="performance-title"
                className="svc-hero__title"
                delay={40}
                lines={[
                  "Meta Ads",
                  <span className="accent" key="management">
                    Management Plans.
                  </span>,
                ]}
              />
              <p className="svc-hero__lead" data-reveal="blur" style={d(120)}>
                Turn attention into action with paid campaigns, audience
                targeting and conversion-focused optimisation.
              </p>

              <div className="plan-notice" role="note" data-reveal="up" style={d(170)}>
                <p>
                  <strong>Meta advertising budget is not included.</strong>{" "}
                  Package prices are monthly agency management fees only. You
                  pay your advertising budget directly to Meta through your own
                  ad account.
                </p>
              </div>
            </div>

            <PlanSelection plans={performancePlans} />

            <div className="svc-after" data-reveal="up" style={d(80)}>
              <p className="svc-after__text">
                Need a different mix? Build a marketing combination around your
                business goals.
              </p>
              <Magnetic strength={0.16}>
                <Link
                  href="/services/custom-growth"
                  className="btn btn--outline"
                >
                  Build Your Custom Plan <Arrow />
                </Link>
              </Magnetic>
            </div>
          </div>
        </section>

        <section
          className="svc-section svc-section--paper svc-terms"
          aria-labelledby="terms-title"
        >
          <div className="shell">
            <div className="svc-terms__head">
              <div>
                <Kicker>Pricing terms</Kicker>
                <SplitLines
                  as="h2"
                  id="terms-title"
                  className="h2 svc-terms__title"
                  lines={[
                    "Performance",
                    <span className="accent" key="terms">
                      Marketing Terms.
                    </span>,
                  ]}
                />
              </div>
              <p className="svc-terms__aside" data-reveal="blur" style={d(90)}>
                Please read these terms before choosing a Meta ads management
                plan.
              </p>
            </div>

            <ul className="svc-terms__list">
              {performanceTerms.map((term, index) => (
                <li
                  key={term}
                  data-reveal="up"
                  style={d((index % 3) * 60)}
                >
                  {term}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
