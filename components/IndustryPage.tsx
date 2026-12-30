import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import BlueprintCta from "./BlueprintCta";
import ConnectCta from "./ConnectCta";
import Footer from "./Footer";
import Header from "./Header";
import Magnetic from "./Magnetic";
import WorkCard from "./WorkCard";
import { Arrow, Kicker, SplitLines } from "./ui";
import type { IndustryBlueprint, IndustryBusiness } from "@/lib/blueprints";
import type { PortfolioProject } from "@/lib/portfolio";
import SelectedBusinesses from "./SelectedBusinesses";

const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

function accentLast(lines: string[]): ReactNode[] {
  return lines.map((line, index) =>
    index === lines.length - 1 ? (
      <span className="accent" key={line}>
        {line}
      </span>
    ) : (
      line
    ),
  );
}

/**
 * Shared industry page architecture: hero, approach, Growth Blueprint CTA,
 * relevant client work and Let's Connect. Content comes from
 * lib/blueprints.ts, and client work comes from lib/portfolio.ts.
 */
export default function IndustryPage({
  blueprint,
  clients,
  businesses,
}: {
  blueprint: IndustryBlueprint;
  clients: PortfolioProject[];
  businesses: IndustryBusiness[];
}) {
  const hasClients = clients.length > 0;
  const hasBusinesses = businesses.length > 0;

  return (
    <div className="page industry-page">
      <Header />

      <main id="main">
        {/* ------------------------------------------- Industry hero */}
        <section className="ind-hero" aria-labelledby="ind-hero-title">
          <div className="shell">
            <nav className="pj-crumbs" aria-label="Breadcrumb">
              <Link href="/industries" className="flink">
                Industries
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{blueprint.industryName}</span>
            </nav>

            <div className="ind-hero__grid">
              <div>
                <Kicker>Industry &mdash; {blueprint.industryName}</Kicker>
                <SplitLines
                  as="h1"
                  id="ind-hero-title"
                  className="ind-hero__title"
                  delay={40}
                  lines={accentLast(blueprint.heroLines)}
                />
                <p className="ind-hero__intro" data-reveal="blur" style={d(120)}>
                  {blueprint.heroIntro}
                </p>
                <div
                  className="ind-hero__actions"
                  data-reveal="up"
                  style={d(190)}
                >
                  <Magnetic>
                    <Link
                      href={`/blueprints/${blueprint.slug}`}
                      className="btn btn--crimson"
                    >
                      Explore Growth Blueprint <Arrow />
                    </Link>
                  </Magnetic>
                  <Magnetic strength={0.16}>
                    <Link href="/contact" className="btn btn--outline">
                      Let&rsquo;s Connect <Arrow />
                    </Link>
                  </Magnetic>
                </div>
              </div>

              <div
                className="ind-hero__poster"
                data-reveal="blur"
                style={d(160)}
              >
                <span className="ind-hero__poster-tag">Media placeholder</span>
                <span className="ind-hero__poster-word" aria-hidden="true">
                  {blueprint.posterWord}
                </span>
                <span className="ind-hero__poster-note">
                  Imagery for this page is coming soon. No stock images are used
                  in place of real work.
                </span>
              </div>
            </div>

            <ul className="ind-hero__strip" data-reveal="up" style={d(240)}>
              {blueprint.approachItems.map((item) => (
                <li key={item.title}>{item.title}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------- Our approach */}
        <section
          className="section section--paper"
          id="capabilities"
          aria-labelledby="cap-title"
        >
          <div className="shell">
            <div className="sec-head">
              <div>
                <Kicker>01 &mdash; Our approach</Kicker>
                <SplitLines
                  as="h2"
                  id="cap-title"
                  className="h2"
                  lines={accentLast(blueprint.approachTitleLines)}
                />
              </div>
              <div className="sec-head__aside">
                <p data-reveal="blur" style={d(90)}>
                  {blueprint.approachIntro}
                </p>
              </div>
            </div>

            <ol className="ind-caps">
              {blueprint.approachItems.map((item, index) => (
                <li
                  key={item.title}
                  className="ind-cap"
                  data-reveal="up"
                  style={d(index * 70)}
                >
                  <span className="ind-cap__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="ind-cap__body">
                    <h3 className="ind-cap__title">{item.title}</h3>
                    <p className="ind-cap__text">{item.text}</p>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ------------------------------------------- Growth Blueprint CTA */}
        <BlueprintCta blueprint={blueprint} />

        {/* ------------------------------------------- Client work */}
        <section
          className="section section--ink"
          id="clients"
          aria-labelledby="ind-clients-title"
        >
          <div className="shell">
            <div className="sec-head">
              <div>
                <Kicker>
                  {hasClients
                    ? "02 \u2014 Selected client work"
                    : hasBusinesses
                      ? "02 \u2014 Selected businesses"
                      : "02 \u2014 Client work"}
                </Kicker>
                <SplitLines
                  as="h2"
                  id="ind-clients-title"
                  className="h2"
                  lines={
                    hasClients
                      ? [
                          "Selected",
                          <span className="accent" key="clients">
                            client work.
                          </span>,
                        ]
                      : hasBusinesses
                        ? [
                            "Selected",
                            <span className="accent" key="businesses">
                              Businesses.
                            </span>,
                          ]
                        : [
                            "Client work in",
                            <span className="accent" key="industry">
                              this industry.
                            </span>,
                          ]
                  }
                />
              </div>
              <div className="sec-head__aside">
                <p data-reveal="blur" style={d(90)}>
                  {blueprint.workIntro}
                </p>
                <div data-reveal="up" style={d(160)}>
                  <Link
                    href="/work"
                    className="work-all work-all--light u-link"
                  >
                    Explore All Work <Arrow />
                  </Link>
                </div>
              </div>
            </div>

            {hasClients ? (
              <div className="work-grid">
                {clients.map((project, index) => (
                  <WorkCard
                    key={project.slug}
                    project={project}
                    index={index}
                    delay={(index % 2) * 80}
                  />
                ))}
              </div>
            ) : hasBusinesses ? (
              <SelectedBusinesses businesses={businesses} />
            ) : (
              <div className="ind-empty" data-reveal="blur">
                <div className="future__slot">
                  <span className="future__slot-plus" aria-hidden="true">
                    +
                  </span>
                  <span className="future__slot-tag">
                    Client work &mdash; {blueprint.industryName}
                  </span>
                  <div>
                    <p className="future__slot-title">
                      Client projects in this industry are being added.
                    </p>
                    <p className="future__slot-text">
                      We publish client work only when it is real and ready to
                      share. Explore our full portfolio or ask us about our work
                      in {blueprint.industryName}.
                    </p>
                  </div>
                  <div>
                    <Magnetic strength={0.16}>
                      <Link href="/contact" className="btn btn--outline">
                        Ask About This Industry <Arrow />
                      </Link>
                    </Magnetic>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <ConnectCta kicker="Let’s connect" text={blueprint.connectText} />
      </main>

      <Footer />
    </div>
  );
}
