import { useEffect, useRef, useState, type CSSProperties } from "react";
import { content, type Lang, type ScheduleItem } from "../content";
import { useInView } from "../useInView";
import { CornerRosettes, RibbonBowMarker, ScheduleIcon } from "./ornaments";

function TimelineRow({
  item,
  index,
  lang,
  reached,
}: {
  item: ScheduleItem;
  index: number;
  lang: Lang;
  reached: boolean;
}) {
  const { ref, inView } = useInView<HTMLLIElement>();
  const isOdd = index % 2 === 0;
  const rowClass = [
    "program__row",
    isOdd ? "program__row--odd" : "program__row--even",
    inView || reached ? "is-visible" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li ref={ref} className={rowClass}>
      <div className="program__art">
        <div className="program__icon-card">
          <img src={`/art/${item.icon}.jpg`} alt={item.icon} />
          {/* <ScheduleIcon id={item.icon} /> */}
        </div>
      </div>

      <RibbonBowMarker active={reached || inView} />

      <div className="program__copy">
        <span className="program__time">{item.time[lang]}</span>
        <h3 className="program__name">{item.title[lang]}</h3>
        <p className="program__detail">{item.detail[lang]}</p>
      </div>
    </li>
  );
}

export function ScheduleSection({ lang }: { lang: Lang }) {
  const timelineRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    function updateProgress() {
      rafId = 0;
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewAnchor = window.innerHeight * 0.62;
      const raw = (viewAnchor - rect.top) / Math.max(1, rect.height);
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);
    }

    function onScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    }

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const total = content.program.items.length;
  const timelineStyle = {
    "--timeline-progress": String(progress),
  } as CSSProperties;

  return (
    <section id="program" className="screen screen--ivory program">
      <CornerRosettes tone="dark" />
      <div className="stage">
        <h2 className="heading-serif">{content.program.title[lang]}</h2>

        <ol
          ref={timelineRef}
          className="program__timeline"
          style={timelineStyle}
        >
          <span className="program__rail" aria-hidden="true">
            <span className="program__rail-fill" />
          </span>

          {content.program.items.map((item, idx) => {
            const threshold = (idx + 0.35) / total;
            return (
              <TimelineRow
                key={item.id}
                item={item}
                index={idx}
                lang={lang}
                reached={progress >= threshold}
              />
            );
          })}
        </ol>
      </div>
    </section>
  );
}
