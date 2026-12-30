import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Magnetic from "@/components/Magnetic";
import PlanSelection from "@/components/PlanSelection";
import { Arrow, Kicker, SplitLines } from "@/components/ui";
import { organicPlans } from "@/lib/marketing-plans";

export const metadata: Metadata = {
  title: "Organic Marketing Plans — SKILLDIA",
  description:
    "Monthly organic growth plans from SKILLDIA: Starter Boost, Growth Accelerator and Brand Dominance. Instagram Reels, video production and content strategy.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

export default function OrganicMarketingPage() {
  return (
    <div className="page services-page">
      <Header />

      <main id="main">
        <section
          className="svc-section svc-section--ink"
          aria-labelledby="organic-title"
        >
          <div className="shell">
            <div className="svc-hero">
              <Link href="/services" className="svc-hero__back">
                &larr; All services
              </Link>
              <Kicker>Services &mdash; Organic Marketing</Kicker>
              <SplitLines
                as="h1"
                id="organic-title"
                className="svc-hero__title"
                delay={40}
                lines={[
                  "Monthly Organic",
                  <span className="accent" key="growth">
                    Growth Plans.
                  </span>,
                ]}
              />
              <p className="svc-hero__lead" data-reveal="blur" style={d(120)}>
                Build your brand organically with consistent content, creative
                storytelling and a stronger social presence.
              </p>
            </div>

            <PlanSelection plans={organicPlans} />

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
      </main>

      <Footer />
    </div>
  );
}
