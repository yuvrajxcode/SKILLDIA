import type { Metadata } from "next";
import StubPage from "@/components/StubPage";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms & Conditions \u2014 SKILLDIA",
  description: "Terms for using the SKILLDIA website.",
};

export default function TermsPage() {
  return (
    <StubPage
      kicker="Legal"
      title={"Terms & Conditions."}
      intro="These terms are being prepared. The points below describe our current approach."
    >
      <div className="prose">
        <p>
          The content on this website is for general information about
          SKILLDIA and our services. Concept projects are clearly labelled and
          do not represent client work.
        </p>
        <p>
          Project work is always covered by a separate written agreement. For
          any question about these terms, write to{" "}
          <a href={`mailto:${CONTACT.email}`} className="subpage__link">
            {CONTACT.email}
          </a>
          .
        </p>
      </div>
      <p className="subpage__note">
        This page is a placeholder. The full terms will be published here.
      </p>
    </StubPage>
  );
}
