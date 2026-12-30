import Link from "next/link";
import type { CSSProperties } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Magnetic from "@/components/Magnetic";
import ProjectCover from "@/components/ProjectCover";
import { Arrow, Kicker, Sparkle, SplitLines } from "@/components/ui";
import { CONTACT } from "@/lib/contact";
import { industries, reasons, services, stages } from "@/lib/content";
import { featuredClientProjects } from "@/lib/portfolio";

/** Delay helper for scroll-reveal items and hero items. */
const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);
const hd = (ms: number) => ({ "--hd": `${ms}ms` } as CSSProperties);

export default function Home() {
  return (
    <div className="page home">
      <Header />

      <main id="main">
        {/* ------------------------------------------------ 01 — Hero */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="shell">
            <p className="kicker hero__kicker" data-hero style={hd(0)}>
              Creative marketing agency &mdash; Jaipur, India
            </p>

            <div className="hero__head">
              <SplitLines
                as="h1"
                id="hero-title"
                hero
                className="hero__title"
                delay={60}
                lines={[
                  "Brands that",
                  "refuse to be",
                  <span className="accent" key="ignored">
                    ignored.
                  </span>,
                ]}
              />
              <div className="hero__mark" data-hero style={hd(180)} aria-hidden="true">
                <Sparkle className="hero__star" />
              </div>
            </div>

            <div className="hero__foot">
              <p className="hero__lead" data-hero style={hd(300)}>
                We build distinctive brand identities, create meaningful content
                and develop marketing strategies that help businesses stand out,
                connect and grow.
              </p>
              <div className="hero__actions" data-hero style={hd(380)}>
                <Magnetic>
                  <Link href="/work" className="btn btn--paper">
                    Explore Our Work <Arrow />
                  </Link>
                </Magnetic>
                <Magnetic strength={0.16}>
                  <Link href="/contact" className="btn btn--outline">
                    Let&rsquo;s Talk <Arrow />
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>

          <div className="marquee" aria-hidden="true">
            <div className="marquee__track">
              {[0, 1].map((group) => (
                <div className="marquee__group" key={group}>
                  {services.map((service) => (
                    <span className="marquee__item" key={service.slug}>
                      <span>{service.name}</span>
                      <Sparkle className="marquee__star" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 02 — Who we are */}
        <section className="section section--paper" id="who" aria-labelledby="who-title">
          <div className="shell">
            <div className="who">
              <div className="who__lead">
                <Kicker>01 &mdash; Who we are</Kicker>
                <SplitLines
                  as="h2"
                  id="who-title"
                  className="h2"
                  lines={[
                    "More than just",
                    <span className="accent" key="marketing">
                      marketing.
                    </span>,
                  ]}
                />
                <p className="who__text" data-reveal="blur" style={d(140)}>
                  Every brand has a story. We help businesses tell it through
                  thoughtful branding, creative content and marketing that makes
                  a meaningful impact.
                </p>
              </div>
              <div className="who__card" data-reveal="blur" style={d(160)}>
                <div className="brand-card">
                  <span className="wordmark wordmark--brand wordmark--xl">
                    SKILL<span className="wordmark__dia">DIA</span>
                  </span>
                  <p>Brand first. Audience always.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 03 — What we do */}
        <section className="section section--ink" id="services" aria-labelledby="services-title">
          <div className="shell">
            <div className="what">
              <div className="what__head">
                <Kicker>02 &mdash; What we do</Kicker>
                <SplitLines
                  as="h2"
                  id="services-title"
                  className="h2"
                  lines={[
                    "Creativity with",
                    "a purpose.",
                    "Marketing that",
                    <span className="accent" key="moves">
                      moves.
                    </span>,
                  ]}
                />
                <p className="what__note" data-reveal="blur" style={d(160)}>
                  Three disciplines, one connected team. We join strategy,
                  design and marketing so every touchpoint pulls in the same
                  direction.
                </p>
              </div>

              <div className="services">
                {services.map((service, index) => (
                  <Link
                    key={service.slug}
                    href={`/services#${service.slug}`}
                    className="service"
                    data-reveal="up"
                    style={d(index * 90)}
                  >
                    <span className="service__index">{service.index}</span>
                    <span className="service__body">
                      <span className="service__name">{service.name}</span>
                      <span className="service__text">{service.text}</span>
                    </span>
                    <span className="service__arrow" aria-hidden="true">
                      <Arrow />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 04 — Selected work */}
        <section className="section section--paper" id="work" aria-labelledby="work-title">
          <div className="shell">
            <div className="sec-head">
              <div>
                <Kicker>03 &mdash; Selected work</Kicker>
                <SplitLines
                  as="h2"
                  id="work-title"
                  className="h2"
                  lines={[
                    "Our work",
                    <span className="accent" key="speaks">
                      speaks.
                    </span>,
                  ]}
                />
              </div>
              <div className="sec-head__aside">
                <p data-reveal="blur" style={d(90)}>
                  From cafés and restaurants to food businesses in Jaipur and
                  beyond, explore our real client projects.
                </p>
                <div data-reveal="up" style={d(180)}>
                  <Link href="/work" className="work-all u-link">
                    Explore All Work <Arrow />
                  </Link>
                </div>
              </div>
            </div>

            <div className="clients__bar" data-reveal="blur">
              <h3 className="clients__label">Client Projects</h3>
              <p className="clients__meta">
                Cafés, restaurants &amp; food businesses
              </p>
            </div>

            <div className="client-grid">
              {featuredClientProjects.map((project, index) => {
                const layout = ["lead", "tall", "wide", "full"];
                const slot = index % layout.length;
                const offset = slot === 2 ? " cwork--offset" : "";
                return (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    className={`cwork cwork--${layout[slot]}${offset}`}
                    data-reveal="up"
                    style={d((index % 3) * 80)}
                    data-cursor="view"
                    data-cursor-label="View project"
                  >
                    <ProjectCover project={project} />
                    <span className="cwork__meta">
                      <span className="cwork__index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="cwork__body">
                        <span className="cwork__name">{project.name}</span>
                        <span className="cwork__info">
                          {project.industry}
                          {project.location ? ` — ${project.location}` : ""}
                        </span>
                      </span>
                      <span className="cwork__arrow" aria-hidden="true">
                        <Arrow />
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>

            <aside
              className="more-work"
              aria-labelledby="more-work-title"
              data-reveal="blur"
            >
              <Sparkle className="more-work__burst" />
              <div className="more-work__main">
                <span className="more-work__eyebrow">More client work</span>
                <h3 id="more-work-title" className="more-work__title">
                  And Many <span className="accent">More</span> Businesses.
                </h3>
                <p className="more-work__text">
                  From local favourites to growing brands, we&rsquo;ve helped
                  businesses bring their stories to life through creative
                  marketing and visual storytelling.
                </p>
              </div>
              <div className="more-work__side">
                <Magnetic>
                  <Link href="/work" className="btn btn--paper">
                    Explore All Our Work <Arrow />
                  </Link>
                </Magnetic>
                <p className="more-work__hint">
                  See all client projects in the full Work directory.
                </p>
              </div>
            </aside>

            <p className="projects__note" data-reveal="blur">
              Every project above is a real SKILLDIA client. Project media is
              added as it becomes available, and results are shared only when
              verified.
            </p>

          </div>
        </section>

        {/* ------------------------------------------------ 05 — Industries */}
        <section className="section section--ink" id="industries" aria-labelledby="industries-title">
          <div className="shell">
            <div className="industries">
              <div className="industries__head">
                <Kicker>04 &mdash; Industries</Kicker>
                <SplitLines
                  as="h2"
                  id="industries-title"
                  className="h2"
                  lines={[
                    "Different",
                    "industries.",
                    <span className="accent" key="one">
                      One creative
                    </span>,
                    <span className="accent" key="mindset">
                      mindset.
                    </span>,
                  ]}
                />
                <p className="industries__note" data-reveal="blur" style={d(140)}>
                  Every sector has its own rules, audience and rhythm. We adapt
                  the creative and the marketing to fit the business.
                </p>
              </div>

              <div className="inds">
                {industries.map((industry, index) => (
                  <Link
                    key={industry.slug}
                    href={industry.href ?? `/industries#${industry.slug}`}
                    className="ind"
                    data-reveal="up"
                    style={d(index * 45)}
                  >
                    <span className="ind__num">{industry.index}</span>
                    <span className="ind__body">
                      <span className="ind__name">{industry.name}</span>
                      <span className="ind__text">{industry.text}</span>
                    </span>
                    <span className="ind__arrow" aria-hidden="true">
                      <Arrow />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 06 — Why SKILLDIA */}
        <section className="section section--crimson" id="why" aria-labelledby="why-title">
          <div className="shell">
            <div className="why">
              <div className="why__head">
                <Kicker>05 &mdash; Why SKILLDIA</Kicker>
                <SplitLines
                  as="h2"
                  id="why-title"
                  className="h2"
                  lines={["Not just", "another", "agency."]}
                />
                <p className="why__note" data-reveal="blur" style={d(140)}>
                  We are a small, senior team that cares about the details. We
                  ask hard questions, make clear choices and stay accountable
                  to the work.
                </p>
              </div>

              <ol className="why__list">
                {reasons.map((reason, index) => (
                  <li
                    key={reason.title}
                    className="why__item"
                    data-reveal="up"
                    style={d(index * 70)}
                  >
                    <span className="why__num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="why__body">
                      <span className="why__title">{reason.title}</span>
                      <span className="why__text">{reason.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 07 — Our approach */}
        <section className="section section--ink" id="approach" aria-labelledby="approach-title">
          <div className="shell">
            <div className="approach__head">
              <div>
                <Kicker>06 &mdash; Our approach</Kicker>
                <SplitLines
                  as="h2"
                  id="approach-title"
                  className="h2"
                  lines={[
                    "Five stages.",
                    <span className="accent" key="one">
                      One clear
                    </span>,
                    <span className="accent" key="direction">
                      direction.
                    </span>,
                  ]}
                />
              </div>
              <p className="approach__note" data-reveal="blur" style={d(100)}>
                A clear process keeps creativity focused and marketing
                measurable. Every project moves through the same five stages.
              </p>
            </div>

            <ol className="steps">
              {stages.map((stage, index) => (
                <li
                  key={stage.index}
                  className="step"
                  data-reveal="up"
                  style={d(index * 80)}
                >
                  <span className="step__num">{stage.index}</span>
                  <h3 className="step__name">{stage.name}</h3>
                  <p className="step__text">{stage.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ------------------------------------------------ 08 — Case studies */}
        <section className="section section--paper" id="case-studies" aria-labelledby="cases-title">
          <div className="shell">
            <Kicker>07 &mdash; Case studies</Kicker>
            <SplitLines
              as="h2"
              id="cases-title"
              className="h2 cases__title"
              lines={[
                "Behind every",
                "great result,",
                <span className="accent" key="story">
                  there&rsquo;s a story.
                </span>,
              ]}
            />

            <div className="case-panel" data-reveal="blur" style={d(100)}>
              <div className="case-panel__label">
                <span className="case-panel__dot" aria-hidden="true" />
                <span>Case studies in preparation</span>
              </div>
              <div className="case-panel__body">
                <p className="case-panel__lead">
                  We publish case studies only when the work and the outcomes
                  are verified. The first stories are being written now.
                </p>
                <p className="case-panel__text">
                  Want to see what we can do for a brand like yours? Ask us
                  about recent work and we will walk you through it.
                </p>
                <div className="case-panel__actions">
                  <Magnetic>
                    <Link href="/case-studies" className="btn btn--crimson">
                      Visit Case Studies <Arrow />
                    </Link>
                  </Magnetic>
                  <Magnetic strength={0.16}>
                    <Link href="/contact" className="btn btn--outline">
                      Ask About Our Work <Arrow />
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 09 — About SKILLDIA */}
        <section className="section section--ink" id="about" aria-labelledby="about-title">
          <div className="shell">
            <div className="about">
              <div className="about__main">
                <Kicker>08 &mdash; About SKILLDIA</Kicker>
                <SplitLines
                  as="h2"
                  id="about-title"
                  className="h2"
                  lines={[
                    "The thinking",
                    "behind the",
                    <span className="accent" key="creation">
                      creation.
                    </span>,
                  ]}
                />
                <p className="about__text" data-reveal="blur" style={d(120)}>
                  SKILLDIA is an independent creative marketing agency based in
                  Jaipur, India. We work where brand, content and marketing
                  meet: a clear idea becomes an identity, an identity becomes a
                  story, and a story becomes growth.
                </p>
                <div className="about__action" data-reveal="up" style={d(200)}>
                  <Magnetic>
                    <Link href="/about" className="btn btn--outline">
                      More About SKILLDIA <Arrow />
                    </Link>
                  </Magnetic>
                </div>
              </div>

              <blockquote className="about__quote" data-reveal="blur" style={d(160)}>
                <p>
                  Attention is earned, not demanded. We design every brand and
                  every campaign to deserve it.
                </p>
                <footer className="about__quote-by">Our belief</footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 10 — Let's Connect */}
        <section className="section section--crimson connect" id="connect" aria-labelledby="connect-title">
          <div className="shell connect__inner">
            <Kicker className="connect__kicker">09 &mdash; Let&rsquo;s connect</Kicker>
            <SplitLines
              as="h2"
              id="connect-title"
              className="h2 connect__title"
              lines={[
                "Ready to make",
                <span className="accent" key="mark">
                  your mark?
                </span>,
              ]}
            />
            <p className="connect__text" data-reveal="blur" style={d(120)}>
              Have an idea, a business to grow or a brand ready for its next
              chapter? Let&rsquo;s start a conversation.
            </p>
            <div className="connect__actions" data-reveal="up" style={d(190)}>
              <Magnetic>
                <Link href="/contact" className="btn btn--paper">
                  Let&rsquo;s Connect <Arrow />
                </Link>
              </Magnetic>
              <a
                href={`mailto:${CONTACT.email}`}
                className="connect__mail u-link"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
