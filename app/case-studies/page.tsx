import type { Metadata } from "next";
import Link from "next/link";
import StubPage from "@/components/StubPage";

export const metadata: Metadata = {
  title: "Case Studies \u2014 SKILLDIA",
  description:
    "Verified SKILLDIA case studies will be published here as soon as the first stories are ready.",
};

export default function CaseStudiesPage() {
  return (
    <StubPage
      kicker="Case studies"
      title={
        <>
          Behind every great result, there&rsquo;s a{" "}
          <span className="accent">story.</span>
        </>
      }
      intro="We publish case studies only when the work and the outcomes are verified. The first stories are being written now."
    >
      <div className="prose">
        <p>
          No case studies are published yet. We would rather show nothing than
          show numbers we cannot stand behind.
        </p>
        <p>
          Want to see what we can do for a brand like yours? Ask us about
          recent work and we will walk you through it.
        </p>
      </div>
      <div className="subpage__actions">
        <Link href="/contact" className="btn btn--crimson">
          Ask About Our Work
        </Link>
        <Link href="/work" className="btn btn--outline">
          See Our Work
        </Link>
      </div>
    </StubPage>
  );
}
