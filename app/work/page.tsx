import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import ConnectCta from "@/components/ConnectCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Magnetic from "@/components/Magnetic";
import WorkCard from "@/components/WorkCard";
import { Arrow, Kicker, SplitLines } from "@/components/ui";
import { clientProjects, type PortfolioProject } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Work \u2014 SKILLDIA",
  description:
    "SKILLDIA client projects for cafés, restaurants and food businesses in Jaipur and beyond.",
};

const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

/**
 * Work-page display order. Kept separate from the shared `clientProjects`
 * array so reordering here does not affect the homepage, industry pages or
 * project detail navigation.
 */
const workProjectOrder = [
  "waah-sweets",
  "bmb-sweets",
  "cafekassa",
  "peepal-jaipur",
  "skyfall-jaipur",
  "lilys-cafe",
  "silly-rabbit-kafe",
] as const;

const workProjects: PortfolioProject[] = workProjectOrder
  .map((slug) => clientProjects.find((project) => project.slug === slug))
  .filter((project): project is PortfolioProject => Boolean(project));

export default function WorkPage() {
  return (
    <div className="page work-page">
      <Header />

      <main id="main">
        <section className="portfolio-hero" aria-labelledby="work-hero-title">
          <div className="shell">
            <Kicker>Work &mdash; Portfolio</Kicker>
            <SplitLines
              as="h1"
              id="work-hero-title"
              className="portfolio-hero__title"
              delay={40}
              lines={[
                "Work that",
                <span className="accent" key="attention">
                  earns attention.
                </span>,
              ]}
            />
            <div className="portfolio-hero__foot">
              <p data-reveal="blur" style={d(120)}>
                SKILLDIA is a Jaipur-based creative marketing agency. Our client
                portfolio includes cafés, restaurants and food businesses in
                Jaipur and beyond.
              </p>
              <nav
                className="portfolio-hero__nav"
                aria-label="Portfolio categories"
                data-reveal="up"
                style={d(200)}
              >
                <a href="#cafes-restaurants" className="chip">
                  Cafés &amp; Restaurants
                  <span>{String(workProjects.length).padStart(2, "0")}</span>
                </a>
                <Link href="/industries/cafes-restaurants" className="chip">
                  Industry Page <Arrow />
                </Link>
              </nav>
            </div>
          </div>
        </section>

        {/* ------------------------------------------- Client work */}
        <section
          className="section section--paper"
          id="cafes-restaurants"
          aria-labelledby="clients-title"
        >
          <div className="shell">
            <div className="sec-head">
              <div>
                <Kicker>01 &mdash; Cafés &amp; Restaurants</Kicker>
                <SplitLines
                  as="h2"
                  id="clients-title"
                  className="h2"
                  lines={[
                    "Our client",
                    <span className="accent" key="work">
                      work.
                    </span>,
                  ]}
                />
              </div>
              <div className="sec-head__aside">
                <p data-reveal="blur" style={d(90)}>
                  Cafés, restaurants and food businesses are a major part of our
                  client experience. Every project below is a real SKILLDIA
                  client. Media and scope details are added as they are
                  confirmed.
                </p>
                <div data-reveal="up" style={d(160)}>
                  <Link
                    href="/industries/cafes-restaurants"
                    className="work-all u-link"
                  >
                    Cafés &amp; Restaurants industry <Arrow />
                  </Link>
                </div>
              </div>
            </div>

            <div className="work-grid">
              {workProjects.map((project, index) => (
                <WorkCard
                  key={project.slug}
                  project={project}
                  index={index}
                  delay={index === 0 ? 0 : Math.floor((index - 1) / 2) * 80}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------- More clients */}
        <section
          className="section section--ink"
          id="more-clients"
          aria-labelledby="more-clients-title"
        >
          <div className="shell">
            <div className="future">
              <div>
                <Kicker>02 &mdash; More clients</Kicker>
                <SplitLines
                  as="h2"
                  id="more-clients-title"
                  className="h2"
                  lines={[
                    "More clients.",
                    <span className="accent" key="cities">
                      More cities.
                    </span>,
                  ]}
                />
                <p className="future__note" data-reveal="blur" style={d(120)}>
                  Our café and restaurant work does not stop at the projects
                  listed above. More client projects from Jaipur and other
                  cities are being added as their media is collected. We do not
                  list a client until the project is ready to show.
                </p>
                <div
                  className="future__action"
                  data-reveal="up"
                  style={d(190)}
                >
                  <Magnetic>
                    <Link href="/contact" className="btn btn--crimson">
                      Start a Conversation <Arrow />
                    </Link>
                  </Magnetic>
                </div>
              </div>
              <div className="future__slot" data-reveal="blur" style={d(160)}>
                <span className="future__slot-plus" aria-hidden="true">
                  +
                </span>
                <span className="future__slot-tag">Next client project</span>
                <div>
                  <p className="future__slot-title">
                    Space reserved for the next project.
                  </p>
                  <p className="future__slot-text">
                    New cafés, restaurants and food businesses are added here
                    with their own project page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ConnectCta
          kicker="Let’s connect"
          text="Have a café, restaurant or food brand to grow? Tell us what you are building and where you want it to go."
        />
      </main>

      <Footer />
    </div>
  );
}
