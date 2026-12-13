import { useEffect, useState } from "react";

type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
] as const;

function partsUntil(target: string, now: number): CountdownParts {
  const end = new Date(target).getTime();
  const diff = Math.max(0, end - now);
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: diff === 0,
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const parts = partsUntil(target, now);

  if (parts.done) {
    return (
      <p className="countdown countdown--done" role="status">
        The wedding day is here
      </p>
    );
  }

  return (
    <div className="countdown" role="timer" aria-label="Countdown to the wedding">
      <p className="countdown__caption">Until the wedding</p>
      <div className="countdown__grid">
        {UNITS.map((unit) => (
          <div className="countdown__unit" key={unit.key}>
            <span className="countdown__value" key={parts[unit.key]}>
              {pad(parts[unit.key])}
            </span>
            <span className="countdown__label">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
