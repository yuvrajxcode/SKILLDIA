import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import CustomGrowthBuilder from "@/components/CustomGrowthBuilder";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Kicker, SplitLines } from "@/components/ui";

export const metadata: Metadata = {
  title: "Custom Growth Plan — SKILLDIA",
  description:
    "Build a marketing combination around your goals. Choose organic, performance or both, pick your services and build an indicative custom growth plan with SKILLDIA.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

export default function CustomGrowthPage() {
  return (
    <div className="page services-page">
      <Header />

      <main id="main">
        <section
          className="svc-section svc-section--ink"
          aria-labelledby="custom-title"
        >
          <div className="shell">
            <div className="svc-hero">
              <Link href="/services" className="svc-hero__back">
                &larr; All services
              </Link>
              <Kicker>Services &mdash; Custom Growth</Kicker>
              <SplitLines
                as="h1"
                id="custom-title"
                className="svc-hero__title"
                delay={40}
                lines={[
                  "Your Goals.",
                  <span className="accent" key="strategy">
                    Your Growth Strategy.
                  </span>,
                ]}
              />
              <p className="svc-hero__lead" data-reveal="blur" style={d(120)}>
                Not every business fits into a predefined package. Build a
                marketing combination around your goals.
              </p>
            </div>

            <CustomGrowthBuilder />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
