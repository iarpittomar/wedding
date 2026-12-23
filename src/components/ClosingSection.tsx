import { content, type Lang } from "../content";
import { LineBowDivider } from "./ornaments";
import { ScratchReveal } from "./ScratchReveal";

export function ClosingSection({ lang }: { lang: Lang }) {
  return (
    <section id="closing" className="screen screen--striped closing">
      <div className="stage">
        <div className="garland-wrap">
          <img
            className="garland-img"
            src="/art/garland.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
        </div>

        <div className="closing__inner">
          <p className="lead closing__eyebrow">
            {content.closing.eyebrow[lang]}
          </p>

          <ScratchReveal
            imageSrc="/art/closing1.jpg"
            imageAlt="Ornate Rajasthani floral archway with white swans fountain"
            prompt={content.closing.scratchPrompt[lang]}
            revealLabel={content.closing.revealAction[lang]}
            revealedCaption={content.closing.revealedCaption[lang]}
          />

          <h2 className="heading-serif">{content.couple.display[lang]}</h2>
          <p className="closing__subtitle">{content.closing.subtitle[lang]}</p>
          <LineBowDivider tone="dark" />
          <p className="closing__date">{content.date.fullUpper[lang]}</p>
        </div>

        <footer className="site-footer">
          <span>{content.closing.credit[lang]}</span>
          <a
            href="#top"
            className="back-to-top"
            aria-label={content.closing.backToTop[lang]}
            title={content.closing.backToTop[lang]}
          >
            ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
