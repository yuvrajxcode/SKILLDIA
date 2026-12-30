import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import ConnectCta from "@/components/ConnectCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Magnetic from "@/components/Magnetic";
import ProjectCover from "@/components/ProjectCover";
import { Arrow, Kicker, Sparkle, SplitLines } from "@/components/ui";
import {
  clientProjects,
  getClientProject,
  type PortfolioProject,
} from "@/lib/portfolio";

type Params = { slug: string };

export function generateStaticParams() {
  return clientProjects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getClientProject(slug);
  if (!project) return { title: "Project not found \u2014 SKILLDIA" };
  return {
    title: `${project.name} \u2014 Client Project \u2014 SKILLDIA`,
    description: project.description,
  };
}

const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getClientProject(slug);
  if (!project) notFound();

  const start = clientProjects.findIndex((item) => item.slug === project.slug);
  const more = [1, 2, 3].map(
    (step) =>
      clientProjects[(start + step) % clientProjects.length] ?? clientProjects[0],
  );

  const reelsNote =
    project.reels.length > 0
      ? `Reels and short-form video from ${project.name}.`
      : `Reels and video for ${project.name} have not been added yet.`;
  const photoNote =
    project.photography.length > 0
      ? `Photography and campaign visuals from ${project.name}.`
      : `Photography for ${project.name} has not been added yet.`;
  const socialNote =
    project.social.length > 0
      ? `Social media creatives and campaign design for ${project.name}.`
      : `Social media creatives for ${project.name} have not been added yet.`;

  return (
    <div className="page project-page">
      <Header />

      <main id="main">
        {/* ------------------------------------------- 01 — Project hero */}
        <header className="pj-hero" aria-labelledby="project-title">
          <div className="shell">
            <nav className="pj-crumbs" aria-label="Breadcrumb">
              <Link href="/work" className="flink">
                Work
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/work#cafes-restaurants" className="flink">
                Cafés &amp; Restaurants
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{project.name}</span>
            </nav>

            <div className="pj-hero__grid">
              <div className="pj-hero__text">
                <Kicker>Client Project &mdash; {project.industry}</Kicker>
                <SplitLines
                  as="h1"
                  id="project-title"
                  className="pj-hero__title"
                  delay={40}
                  lines={[project.name]}
                />
                <p className="pj-hero__intro" data-reveal="blur" style={d(120)}>
                  {project.intro}
                </p>

                <dl className="pj-meta" data-reveal="up" style={d(180)}>
                  <div>
                    <dt>Client</dt>
                    <dd>{project.name}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>Client Project</dd>
                  </div>
                  <div>
                    <dt>Industry</dt>
                    <dd>{project.industry}</dd>
                  </div>
                  {project.location ? (
                    <div>
                      <dt>Location</dt>
                      <dd>{project.location}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt>Services</dt>
                    <dd>
                      {project.services.length > 0
                        ? project.services.join(", ")
                        : "To be confirmed"}
                    </dd>
                  </div>
                </dl>

                <div
                  className="pj-hero__actions"
                  data-reveal="up"
                  style={d(240)}
                >
                  <Magnetic>
                    <Link href="/contact" className="btn btn--crimson">
                      Let&rsquo;s Connect <Arrow />
                    </Link>
                  </Magnetic>
                  <Magnetic strength={0.16}>
                    <Link href="/work" className="btn btn--outline">
                      All Work <Arrow />
                    </Link>
                  </Magnetic>
                </div>
              </div>

              <div
                className="pj-hero__cover"
                data-reveal="blur"
                style={d(160)}
              >
                <ProjectCover project={project} />
              </div>
            </div>
          </div>
        </header>

        {/* ------------------------------------------- 02 — Reels & video */}
        <ProjectSection
          id="reels"
          index="02"
          label="Reels & video production"
          tone="paper"
          heading={[
            "Reels & video",
            <span className="accent" key="production">
              production.
            </span>,
          ]}
          note={reelsNote}
        >
          {project.reels.length > 0 ? (
            <div className="media-grid media-grid--video">
              {project.reels.map((reel, index) => (
                <figure
                  key={reel.title}
                  className={`media-card media-card--video${
                    reel.orientation === "landscape"
                      ? " media-card--landscape"
                      : ""
                  }`}
                  data-reveal="blur"
                  style={d((index % 2) * 80)}
                >
                  <div className="media-card__frame">
                    {reel.embedUrl ? (
                      <iframe
                        src={reel.embedUrl}
                        title={reel.title}
                        loading="lazy"
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                      />
                    ) : reel.src ? (
                      <video
                        controls
                        preload="metadata"
                        playsInline
                        poster={reel.poster}
                      >
                        <source src={reel.src} type="video/mp4" />
                      </video>
                    ) : null}
                  </div>
                  <figcaption>
                    <span className="media-card__title">{reel.title}</span>
                    {reel.caption ? (
                      <span className="media-card__cap">{reel.caption}</span>
                    ) : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <MediaPlaceholder
              label="Reels & video"
              title="Reels and video are being added."
              text={`No reels or video files have been added to this page yet. Verified video for ${project.name} will appear here when it is ready.`}
              need="Reels and short-form videos from the project."
            />
          )}
        </ProjectSection>

        {/* ------------------------------------------- 03 — Photography */}
        <ProjectSection
          id="photography"
          index="03"
          label="Photography"
          tone="ink"
          heading={[
            "Photography",
            <span className="accent" key="campaign">
              &amp; campaign visuals.
            </span>,
          ]}
          note={photoNote}
        >
          {project.photography.length > 0 ? (
            <div className="media-grid">
              {project.photography.map((photo, index) => (
                <figure
                  key={photo.src}
                  className="media-card"
                  data-reveal="blur"
                  style={d((index % 3) * 80)}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 760px) 92vw, 33vw"
                    className="media-grid__img"
                  />
                  {photo.caption ? (
                    <figcaption>{photo.caption}</figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          ) : (
            <MediaPlaceholder
              label="Photography"
              title="Photography is being added."
              text={`No photographs have been added to this page yet. Photos from shoots and campaign photography for ${project.name} will appear here once available.`}
              need="Photos from photoshoots and campaign photography for the project."
            />
          )}
        </ProjectSection>

        {/* ------------------------------------------- 04 — Social creatives */}
        <ProjectSection
          id="social"
          index="04"
          label="Social media creatives"
          tone="paper"
          heading={[
            "Social media",
            <span className="accent" key="creatives">
              creatives.
            </span>,
          ]}
          note={socialNote}
        >
          {project.social.length > 0 ? (
            <div className="media-grid media-grid--social">
              {project.social.map((creative, index) => (
                <figure
                  key={creative.src}
                  className="media-card"
                  data-reveal="blur"
                  style={d((index % 4) * 70)}
                >
                  <Image
                    src={creative.src}
                    alt={creative.alt}
                    width={creative.width}
                    height={creative.height}
                    sizes="(max-width: 760px) 92vw, 25vw"
                    className="media-grid__img"
                  />
                  {creative.caption ? (
                    <figcaption>{creative.caption}</figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          ) : (
            <MediaPlaceholder
              label="Social creatives"
              title="Social creatives are being added."
              text={`No social media designs have been added to this page yet. Posts, promotional creatives and campaign designs for ${project.name} will appear here once available.`}
              need="Social media posts, promotional creatives and campaign designs for the project."
            />
          )}
        </ProjectSection>

        {/* ------------------------------------------- 05 — Our contribution */}
        <ProjectSection
          id="contribution"
          index="05"
          label="Our contribution"
          tone="ink"
          heading={[
            "Our",
            <span className="accent" key="contribution">
              contribution.
            </span>,
          ]}
          note={
            project.services.length > 0
              ? `The services and deliverables SKILLDIA provided for ${project.name}.`
              : `Only confirmed services and deliverables are listed for ${project.name}.`
          }
        >
          {project.services.length > 0 ? (
            <ul className="pj-scope__list" data-reveal="up">
              {project.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          ) : (
            <div className="pj-scope" data-reveal="blur">
              <span className="pj-scope__tag">Scope being confirmed</span>
              <div className="pj-scope__body">
                <p className="pj-scope__lead">
                  The services and deliverables for {project.name} are being
                  confirmed.
                </p>
                <p className="pj-scope__text">
                  We list a scope only when it is confirmed. Different clients
                  receive different services, so we do not treat every project
                  as the same package. Ask us about this project and we will
                  walk you through it.
                </p>
                <div className="pj-scope__actions">
                  <Magnetic strength={0.16}>
                    <Link href="/contact" className="btn btn--outline">
                      Ask About This Project <Arrow />
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          )}
        </ProjectSection>

        {/* ------------------------------------------- 06 — More projects */}
        <ProjectSection
          id="more-projects"
          index="06"
          label="More projects"
          tone="paper"
          heading={[
            "More client",
            <span className="accent" key="projects">
              projects.
            </span>,
          ]}
          note="Explore more cafés, restaurants and food businesses in the SKILLDIA portfolio."
          aside={
            <div data-reveal="up" style={d(140)}>
              <Link href="/work" className="work-all u-link">
                Explore All Work <Arrow />
              </Link>
            </div>
          }
        >
          <div className="pj-more">
            {more.map((item, index) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="pj-more__card"
                data-reveal="up"
                style={d(index * 80)}
                data-cursor="view"
                data-cursor-label="View project"
              >
                <ProjectCover project={item} />
                <span className="pj-more__meta">
                  <span>View project</span>
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </ProjectSection>

        {/* ------------------------------------------- 07 — Let's Connect */}
        <ConnectCta
          kicker="07 — Let’s connect"
          text={`Have a café, restaurant or food brand like ${project.name}? Tell us what you are building and where you want it to go.`}
        />
      </main>

      <Footer />
    </div>
  );
}

/* ------------------------------------------------------------------
   Shared project-page building blocks
------------------------------------------------------------------- */

function ProjectSection({
  id,
  index,
  label,
  tone,
  heading,
  note,
  aside,
  children,
}: {
  id: string;
  index: string;
  label: string;
  tone: "paper" | "ink";
  heading: ReactNode[];
  note: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`section section--${tone} pj-section`}
      aria-labelledby={`${id}-title`}
    >
      <div className="shell">
        <div className="pj-section__head">
          <div>
            <Kicker>
              {index} &mdash; {label}
            </Kicker>
            <SplitLines
              as="h2"
              id={`${id}-title`}
              className="h2"
              lines={heading}
            />
          </div>
          <div className="pj-section__aside">
            <p className="pj-section__note" data-reveal="blur">
              {note}
            </p>
            {aside ? <div className="pj-section__action">{aside}</div> : null}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

function MediaPlaceholder({
  label,
  title,
  text,
  need,
}: {
  label: string;
  title: string;
  text: string;
  need: string;
}) {
  return (
    <div className="media-ph" data-reveal="blur">
      <div className="media-ph__frame" aria-hidden="true">
        <Sparkle className="media-ph__mark" />
        <span className="media-ph__frame-label">Media placeholder</span>
      </div>
      <div className="media-ph__body">
        <span className="media-ph__tag">Media pending &mdash; {label}</span>
        <h3 className="media-ph__title">{title}</h3>
        <p className="media-ph__text">{text}</p>
        <p className="media-ph__need">What goes here: {need}</p>
      </div>
    </div>
  );
}
