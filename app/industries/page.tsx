import type { Metadata } from "next";
import IndustryDirectory from "@/components/IndustryDirectory";
import StubPage from "@/components/StubPage";
import { industries } from "@/lib/content";
import "./industries.css";

export const metadata: Metadata = {
  title: "Industries \u2014 SKILLDIA",
  description:
    "The industries SKILLDIA supports with branding, content and digital marketing.",
};

export default function IndustriesPage() {
  return (
    <StubPage
      kicker="Industries"
      title={
        <>
          One creative <span className="accent">mindset.</span>
        </>
      }
      intro="Every sector has its own rules, audience and rhythm. We adapt the creative and the marketing to fit the business."
    >
      <IndustryDirectory industries={industries} />
      <p className="subpage__note">
        Every industry above has a dedicated page and its own Growth
        Blueprint. Open an industry to see our approach and explore its
        blueprint.
      </p>
    </StubPage>
  );
}
