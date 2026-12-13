import { content, type Lang } from "../content";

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
          <h2 className="heading-serif">{content.couple.display[lang]}</h2>
          <p className="closing__subtitle">{content.closing.subtitle[lang]}</p>
          <div className="diamond-divider" aria-hidden="true">
            <span />
          </div>
          <p className="closing__date">{content.date.fullUpper[lang]}</p>

          <img
            className="closing__art"
            src="/art/closing.jpg"
            alt="Ornate Rajasthani floral archway with white swans fountain"
            loading="lazy"
          />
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
