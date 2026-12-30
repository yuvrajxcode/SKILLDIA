import Link from "next/link";
import type { ReactNode } from "react";
import { CONTACT } from "@/lib/contact";
import Magnetic from "./Magnetic";
import { Arrow, Kicker, SplitLines } from "./ui";

type ConnectCtaProps = {
  kicker?: string;
  lines?: ReactNode[];
  text?: string;
  buttonLabel?: string;
};

/** Shared crimson Let's Connect call to action for portfolio pages. */
export default function ConnectCta({
  kicker = "Let\u2019s connect",
  lines,
  text = "Have an idea, a business to grow or a brand ready for its next chapter? Let\u2019s start a conversation.",
  buttonLabel = "Let\u2019s Connect",
}: ConnectCtaProps) {
  return (
    <section
      className="section section--crimson connect"
      id="connect"
      aria-labelledby="connect-title"
    >
      <div className="shell connect__inner">
        <Kicker className="connect__kicker">{kicker}</Kicker>
        <SplitLines
          as="h2"
          id="connect-title"
          className="h2 connect__title"
          lines={
            lines ?? [
              "Ready to make",
              <span className="accent" key="mark">
                your mark?
              </span>,
            ]
          }
        />
        <p className="connect__text" data-reveal="blur">
          {text}
        </p>
        <div className="connect__actions" data-reveal="up">
          <Magnetic>
            <Link href="/contact" className="btn btn--paper">
              {buttonLabel} <Arrow />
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
  );
}
