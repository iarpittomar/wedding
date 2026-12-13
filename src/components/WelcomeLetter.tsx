import { content, type Lang } from "../content";
import { ScallopedLetterFrame } from "./ornaments";

export function WelcomeLetter({ lang }: { lang: Lang }) {
  return (
    <section id="letter" className="screen screen--striped letter">
      <div className="stage">
        <div className="garland-wrap">
          <img
            className="garland-img"
            src="/art/garland.jpg"
            alt=""
            aria-hidden="true"
          />
        </div>

        <div className="letter__inner">
          <div className="letter__card">
            <ScallopedLetterFrame />
            <div className="letter__content">
              <h2 className="letter__heading">{content.letter.greeting[lang]}</h2>
              <p className="letter__body">{content.letter.body[lang]}</p>
            </div>
          </div>
        </div>

        <div className="terrace-wrap">
          <img
            className="terrace-img"
            src="/art/terrace.jpg"
            alt="Jaipur palace sandstone terrace overlooking the Aravalli hills"
          />
        </div>
      </div>
    </section>
  );
}
