import { content, type Lang, type ScheduleItem } from "../content";
import { useInView } from "../useInView";
import { CornerRosettes, ScheduleIcon } from "./ornaments";

function TimelineRow({
  item,
  index,
  lang,
}: {
  item: ScheduleItem;
  index: number;
  lang: Lang;
}) {
  const { ref, inView } = useInView<HTMLLIElement>();
  const isOdd = index % 2 === 0;
  const rowClass = [
    "program__row",
    isOdd ? "program__row--odd" : "program__row--even",
    inView ? "is-visible" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li ref={ref} className={rowClass}>
      <div className="program__art">
        <div className="program__icon-card">
          <ScheduleIcon id={item.icon} />
        </div>
      </div>

      <i className="program__dot" aria-hidden="true" />

      <div className="program__copy">
        <span className="program__time">{item.time[lang]}</span>
        <h3 className="program__name">{item.title[lang]}</h3>
        <p className="program__detail">{item.detail[lang]}</p>
      </div>
    </li>
  );
}

export function ScheduleSection({ lang }: { lang: Lang }) {
  return (
    <section id="program" className="screen screen--ivory program">
      <CornerRosettes tone="dark" />
      <div className="stage">
        <h2 className="heading-serif">{content.program.title[lang]}</h2>

        <ol className="program__timeline">
          {content.program.items.map((item, idx) => (
            <TimelineRow key={item.id} item={item} index={idx} lang={lang} />
          ))}
        </ol>
      </div>
    </section>
  );
}
