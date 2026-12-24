import { useState, type RefObject } from "react";
import { content, type Lang } from "../content";

type HeroBoothProps = {
  lang: Lang;
  dispensed: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>;
};

export function HeroBooth({ lang, dispensed, headingRef }: HeroBoothProps) {
  const [fallbacks, setFallbacks] = useState<Record<number, boolean>>({});

  return (
    <section id="top" className="screen screen--maroon hero">
      <div className="stage">
        <p className="lead">
          {content.hero.lead[lang]}
          <br />
          {content.hero.lead2[lang]}
        </p>
        <p className="hero__families">{content.families[lang]}</p>
        <h1 ref={headingRef} tabIndex={-1} className="hero__title">
          {content.couple.display[lang]}
        </h1>

        <div className="photobooth">
          <div className="photobooth__housing">
            <div className="photobooth__plate">
              <div className="photobooth__crest">
                <span>✦</span>
                {/* <span>
                  {content.couple.monogram[0]} &amp;{" "}
                  {content.couple.monogram[1]}
                </span> */}
                {/* <img
                  src="/art/new-logo-white.png"
                  alt={content.couple.display[lang]}
                  className="photobooth__crest-img"
                /> */}
                <span>
                  {lang === "hi" ? "शादी कर रहे हैं!" : "Are getting MARRIED!"}
                </span>
                <span>✦</span>
              </div>
              <div className="photobooth__slot" aria-hidden="true" />
            </div>
          </div>

          <div className="photobooth__chute">
            <div
              className={dispensed ? "photo-strip is-dispensed" : "photo-strip"}
            >
              {content.hero.stripFrames.map((frame, index) => {
                const src = fallbacks[index] ? frame.fallbackSrc : frame.src;
                return (
                  <div key={frame.fallbackSrc} className="photo-strip__frame">
                    <img
                      style={frame.style || {}}
                      src={src}
                      alt={frame.alt}
                      loading={index === 0 ? "eager" : "lazy"}
                      onError={() => {
                        if (!fallbacks[index]) {
                          setFallbacks((prev) => ({ ...prev, [index]: true }));
                        }
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <a className="scroll-cue" href="#letter">
          <span>{content.hero.scrollDown[lang]}</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 5v14M5 12l7 7 7-7"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
