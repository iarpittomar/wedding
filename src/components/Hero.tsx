import type { RefObject } from "react";
import { content } from "../content";
import { Countdown } from "./Countdown";
import { Flourish, Toran } from "./motifs";

type HeroProps = {
  headingRef: RefObject<HTMLHeadingElement | null>;
};

export function Hero({ headingRef }: HeroProps) {
  const { bride, groom, joining } = content.couple;

  return (
    <header className="hero" id="top">
      <Toran />
      <div className="hero__copy">
        <p className="hero__blessing" lang="hi">
          {content.hero.blessing}
        </p>
        <Flourish className="flourish" />
        <h1 ref={headingRef} tabIndex={-1}>
          <span className="hero__name">{bride.full}</span>
          <span className="hero__join" aria-hidden="true">
            {joining}
          </span>
          <span className="sr-only"> and </span>
          <span className="hero__name">{groom.full}</span>
        </h1>
        <p className="hero__invite">{content.hero.invitation}</p>
        <p className="hero__when">
          <span className="hero__rule" aria-hidden="true" />
          <span>{content.when.label}</span>
          <span className="hero__rule" aria-hidden="true" />
        </p>
        <p className="hero__where">
          <span className="hero__venue">{content.venue.name}</span>
          <span className="hero__city">{content.venue.city}</span>
        </p>
        <Countdown target={content.countdownTo} />
      </div>
    </header>
  );
}
