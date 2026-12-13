import { content, type Lang } from "../content";
import { CornerRosettes, DressCodeCoupleSketch } from "./ornaments";

export function DressCodeSection({ lang }: { lang: Lang }) {
  return (
    <section id="dress" className="screen screen--blush dress-code">
      <CornerRosettes tone="dark" />
      <div className="stage">
        <p className="lead">{content.dressCode.lead[lang]}</p>
        <h2 className="heading-serif">{content.dressCode.title[lang]}</h2>

        <div className="swatches" aria-hidden="true">
          <span className="swatch swatch--maroon" />
          <span className="swatch swatch--blush" />
          <span className="swatch swatch--gold" />
        </div>

        <h3 className="dress-code__style">{content.dressCode.style[lang]}</h3>
        <p className="dress-code__body">{content.dressCode.body[lang]}</p>

        <DressCodeCoupleSketch />
      </div>
    </section>
  );
}
