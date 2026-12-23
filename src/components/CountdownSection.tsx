import { useEffect, useState } from "react";
import { content, type Lang } from "../content";
import { CornerRosettes, LineBowDivider } from "./ornaments";

type TimeRemaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

const TARGET_MS = new Date(content.countdown.targetIso).getTime();

function computeRemaining(nowMs: number): TimeRemaining {
  const diff = TARGET_MS - nowMs;
  if (!Number.isFinite(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, done: false };
}

function padTwo(value: number) {
  return String(value).padStart(2, "0");
}

export function CountdownSection({ lang }: { lang: Lang }) {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    computeRemaining(Date.now()),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining(computeRemaining(Date.now()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { key: "days", value: String(remaining.days), label: content.countdown.units.days[lang] },
    { key: "hours", value: padTwo(remaining.hours), label: content.countdown.units.hours[lang] },
    { key: "minutes", value: padTwo(remaining.minutes), label: content.countdown.units.minutes[lang] },
    { key: "seconds", value: padTwo(remaining.seconds), label: content.countdown.units.seconds[lang] },
  ] as const;

  return (
    <section id="countdown" className="screen screen--maroon countdown">
      <CornerRosettes tone="light" />
      <div className="stage">
        <p className="lead">{content.countdown.lead[lang]}</p>
        <h2 className="heading-serif">{content.countdown.title[lang]}</h2>
        <LineBowDivider tone="light" />

        {remaining.done ? (
          <p className="countdown__done" role="status">
            {content.countdown.arrived[lang]}
          </p>
        ) : (
          <div
            className="countdown__grid"
            role="timer"
            aria-live="off"
            aria-label={content.countdown.ariaLabel[lang]}
          >
            {units.map((unit) => (
              <div key={unit.key} className="countdown__tile">
                <span className="countdown__diamond" aria-hidden="true" />
                <span className="countdown__value">{unit.value}</span>
                <span className="countdown__label">{unit.label}</span>
              </div>
            ))}
          </div>
        )}

        <p className="countdown__meta">{content.countdown.meta[lang]}</p>
      </div>
    </section>
  );
}
