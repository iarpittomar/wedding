import { content, type Lang } from "../content";

export function CelebrationCover({ lang }: { lang: Lang }) {
  return (
    <section
      id="story-cover"
      className="screen screen--maroon celebration-cover"
      aria-label={content.celebrationCover.title[lang]}
    >
      <div className="celebration-cover__backdrop" aria-hidden="true" />
      <img
        className="celebration-cover__image"
        src="/art/closing1.jpg"
        alt={content.celebrationCover.imageAlt[lang]}
        loading="lazy"
      />
      <div className="celebration-cover__scrim" aria-hidden="true" />

      <div className="celebration-cover__content">
        <p className="celebration-cover__eyebrow">
          {content.celebrationCover.eyebrow[lang]}
        </p>
        <h2 className="celebration-cover__title">
          {content.celebrationCover.title[lang]}
        </h2>
        <p className="celebration-cover__body">
          {content.celebrationCover.body[lang]}
        </p>
        <span className="celebration-cover__rule" aria-hidden="true" />
        <a className="celebration-cover__cta" href="#program">
          <span>{content.celebrationCover.cta[lang]}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 5v14M6 13l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
