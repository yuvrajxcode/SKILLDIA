import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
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
 * Shared Growth Blueprint page architecture:
 * editorial hero, challenges, roadmap, creative execution, relevant client
 * work and the final growth strategy CTA.
 */
export default function BlueprintPage({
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
    <div className="page blueprint-page">
      <Header />

      <main id="main">
        {/* ------------------------------------------- A — Editorial hero */}
        <header className="bp-hero" aria-labelledby="bp-title">
          <div className="shell">
            <nav className="pj-crumbs" aria-label="Breadcrumb">
              <Link href="/industries" className="flink">
                Industries
              </Link>
              <span aria-hidden="true">/</span>
              <Link href={`/industries/${blueprint.slug}`} className="flink">
                {blueprint.industryName}
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Growth Blueprint</span>
            </nav>

            <div className="bp-hero__grid">
              <div className="bp-hero__text">
                <Kicker>Growth Blueprint &mdash; {blueprint.industryName}</Kicker>
                <SplitLines
                  as="h1"
                  id="bp-title"
                  className="bp-hero__title"
                  delay={40}
                  lines={accentLast(blueprint.promoHeadlineLines)}
                />
                <p className="bp-hero__intro" data-reveal="blur" style={d(120)}>
                  {blueprint.blueprintIntro}
                </p>

                <dl className="pj-meta bp-hero__meta" data-reveal="up" style={d(180)}>
                  <div>
                    <dt>Industry</dt>
                    <dd>{blueprint.industryName}</dd>
                  </div>
                  <div>
                    <dt>Blueprint</dt>
                    <dd>{blueprint.blueprintName}</dd>
                  </div>
                  <div>
                    <dt>Phases</dt>
                    <dd>{String(blueprint.roadmap.length).padStart(2, "0")}</dd>
                  </div>
                  <div>
                    <dt>Approach</dt>
                    <dd>Recommended framework</dd>
                  </div>
                </dl>

                <div className="bp-hero__actions" data-reveal="up" style={d(240)}>
                  <Magnetic>
                    <Link href="/contact" className="btn btn--crimson">
                      Discuss a Project <Arrow />
                    </Link>
                  </Magnetic>
                  <Magnetic strength={0.16}>
                    <Link href="#work" className="btn btn--outline">
                      See Related Work <Arrow />
                    </Link>
                  </Magnetic>
                </div>
              </div>

              <div className="bp-hero__poster" data-reveal="blur" style={d(160)}>
                <span className="bp-hero__tag">Growth Blueprint</span>
                <span className="bp-hero__word" aria-hidden="true">
                  {blueprint.motifWord}
                </span>
                <span className="bp-hero__poster-foot">
                  <span className="bp-hero__poster-label">
                    {blueprint.industryName}
                  </span>
                  <span className="bp-hero__poster-note">
                    A recommended framework for your business. Not a guarantee
                    of results.
                  </span>
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* ------------------------------------------- B — The challenges */}
        <section
          id="challenges"
          className="section section--paper bp-section"
          aria-labelledby="challenges-title"
        >
          <div className="shell">
            <div className="bp-head">
              <div>
                <Kicker>01 &mdash; The challenges</Kicker>
                <SplitLines
                  as="h2"
                  id="challenges-title"
                  className="h2"
                  lines={[
                    "What gets",
                    <span className="accent" key="way">
                      in the way.
                    </span>,
                  ]}
                />
              </div>
              <p className="bp-head__note" data-reveal="blur" style={d(100)}>
                {blueprint.challengesIntro}
              </p>
            </div>

            <ul className="bp-challenges">
              {blueprint.challenges.map((challenge, index) => (
                <li
                  key={challenge.title}
                  className="bp-challenge"
                  data-reveal="up"
                  style={d((index % 2) * 80)}
                >
                  <span className="bp-challenge__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="bp-challenge__title">{challenge.title}</h3>
                    <p className="bp-challenge__text">{challenge.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------- C — Growth roadmap */}
        <section
          id="roadmap"
          className="section section--ink bp-section bp-roadmap-section"
          aria-labelledby="roadmap-title"
        >
          <div className="shell">
            <div className="bp-head">
              <div>
                <Kicker>02 &mdash; The growth roadmap</Kicker>
                <SplitLines
                  as="h2"
                  id="roadmap-title"
                  className="h2"
                  lines={[
                    "Seven phases.",
                    <span className="accent" key="direction">
                      One clear direction.
                    </span>,
                  ]}
                />
              </div>
              <div className="bp-head__aside">
                <p className="bp-head__note" data-reveal="blur" style={d(100)}>
                  {blueprint.roadmapIntro}
                </p>
                <span className="bp-tag">
                  Recommended approach &mdash; not a guarantee of results
                </span>
              </div>
            </div>

            <ol className="bp-roadmap">
              {blueprint.roadmap.map((phase, index) => (
                <li
                  key={phase.title}
                  className="bp-phase"
                  data-reveal="up"
                  style={d(0)}
                >
                  <div className="bp-phase__top">
                    <span className="bp-phase__num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="bp-phase__heading">
                      <span className="bp-phase__label">
                        Phase {String(index + 1).padStart(2, "0")} of{" "}
                        {String(blueprint.roadmap.length).padStart(2, "0")}
                      </span>
                      <h3 className="bp-phase__title">{phase.title}</h3>
                      <p className="bp-phase__text">{phase.explanation}</p>
                    </div>
                  </div>
                  <div className="bp-phase__body">
                    <div className="bp-phase__cols">
                      <div className="bp-phase__col">
                        <h4>Marketing activities</h4>
                        <ul>
                          {phase.activities.map((activity) => (
                            <li key={activity}>{activity}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="bp-phase__col">
                        <h4>Creative deliverables</h4>
                        <ul>
                          {phase.deliverables.map((deliverable) => (
                            <li key={deliverable}>{deliverable}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <p className="bp-phase__role">
                      <span>Role in the strategy</span>
                      {phase.contribution}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ------------------------------------------- D — Creative execution */}
        <section
          id="creative"
          className="section section--paper bp-section"
          aria-labelledby="creative-title"
        >
          <div className="shell">
            <div className="bp-head">
              <div>
                <Kicker>03 &mdash; Creative execution</Kicker>
                <SplitLines
                  as="h2"
                  id="creative-title"
                  className="h2"
                  lines={[
                    "Creative",
                    <span className="accent" key="idea">
                      that carries the idea.
                    </span>,
                  ]}
                />
              </div>
              <div className="bp-head__aside">
                <p className="bp-head__note" data-reveal="blur" style={d(100)}>
                  {blueprint.creativeIntro}
                </p>
                <span className="bp-tag bp-tag--paper">
                  Capabilities &mdash; not completed client deliverables
                </span>
              </div>
            </div>

            <div className="bp-creative-grid">
              {blueprint.creative.map((format, index) => (
                <article
                  key={format.title}
                  className="bp-creative"
                  data-reveal="up"
                  style={d((index % 3) * 70)}
                >
                  <span className="bp-creative__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="bp-creative__title">{format.title}</h3>
                  <p className="bp-creative__text">{format.text}</p>
                  <span className="bp-creative__tag">Creative capability</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------- E — Relevant work */}
        <section
          id="work"
          className="section section--ink bp-section"
          aria-labelledby="bp-work-title"
        >
          <div className="shell">
            <div className="bp-head">
              <div>
                <Kicker>
                  {hasClients || !hasBusinesses
                    ? "04 \\u2014 Relevant SKILLDIA work"
                    : "04 \\u2014 Selected businesses"}
                </Kicker>
                <SplitLines
                  as="h2"
                  id="bp-work-title"
                  className="h2"
                  lines={
                    hasClients || !hasBusinesses
                      ? [
                          "Relevant",
                          <span className="accent" key="work">
                            SKILLDIA work.
                          </span>,
                        ]
                      : [
                          "Selected",
                          <span className="accent" key="businesses">
                            Businesses.
                          </span>,
                        ]
                  }
                />
              </div>
              <div className="bp-head__aside">
                <p className="bp-head__note" data-reveal="blur" style={d(100)}>
                  {blueprint.workIntro}
                </p>
                <div className="bp-head__action" data-reveal="up" style={d(160)}>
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
                      We show client work only when it is real and ready to
                      share. Explore our full portfolio or ask us about this
                      industry.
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

        {/* ------------------------------------------- F — Final CTA */}
        <ConnectCta
          kicker="Let’s connect"
          lines={[
            "Ready to put your",
            <span className="accent" key="map">
              business on the map?
            </span>,
          ]}
          text={blueprint.finalCtaText}
          buttonLabel="Let’s Build Your Growth Strategy"
        />
      </main>

      <Footer />
    </div>
  );
}
