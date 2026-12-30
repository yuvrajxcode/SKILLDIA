import type { Metadata } from "next";
import StubPage from "@/components/StubPage";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy \u2014 SKILLDIA",
  description: "How SKILLDIA handles the information you share.",
};

export default function PrivacyPage() {
  return (
    <StubPage
      kicker="Legal"
      title="Privacy Policy."
      intro="This policy is being prepared. The points below describe our current approach."
    >
      <div className="prose">
        <p>
          We only collect the details you choose to send us, for example when
          you email us about a project. We use them only to reply and to
          discuss the work.
        </p>
        <p>
          We do not sell your details. For any question about your
          information, write to{" "}
          <a href={`mailto:${CONTACT.email}`} className="subpage__link">
            {CONTACT.email}
          </a>
          .
        </p>
      </div>
      <p className="subpage__note">
        This page is a placeholder. The full policy will be published here.
      </p>
    </StubPage>
  );
}
