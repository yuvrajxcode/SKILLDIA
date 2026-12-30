import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";

type StubPageProps = {
  kicker: string;
  title: ReactNode;
  intro: string;
  children?: ReactNode;
};

/**
 * Shared shell for the dedicated pages while their full layouts are still
 * being designed. Keeps routes, anchors and the site chrome functional.
 */
export default function StubPage({
  kicker,
  title,
  intro,
  children,
}: StubPageProps) {
  return (
    <div className="page">
      <Header />
      <main id="main" className="subpage">
        <div className="shell">
          <p className="kicker">{kicker}</p>
          <h1 className="subpage__title">{title}</h1>
          <p className="subpage__intro">{intro}</p>
          {children}
          <p className="subpage__back">
            <Link href="/" className="flink">
              &larr; Back to home
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
