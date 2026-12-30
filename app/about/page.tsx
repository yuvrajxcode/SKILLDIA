import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

export const metadata: Metadata = {
  title: "About Us \u2014 SKILLDIA",
  description:
    "SKILLDIA is an independent creative marketing agency based in Jaipur, India.",
};

export default function AboutPage() {
  return (
    <StubPage
      kicker="About Us"
      title={
        <>
          The thinking behind the <span className="accent">creation.</span>
        </>
      }
      intro="SKILLDIA is an independent creative marketing agency based in Jaipur, India. We work where brand, content and marketing meet."
    >
      <div className="prose">
        <p>
          We believe a strong brand starts with clear thinking. Before design
          or campaigns, we ask what the business needs, who it needs to reach
          and what would make people care.
        </p>
        <p>
          Then we build: an identity with a point of view, content people
          actually want to watch, and marketing that is measured against real
          business progress.
        </p>
      </div>
      <p className="subpage__note">
        This page is a placeholder. The full story, people and philosophy of
        SKILLDIA are being written.
      </p>
    </StubPage>
  );
}
