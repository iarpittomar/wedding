import { useEffect, useMemo, useRef, useState } from "react";
import { weddingAudio } from "../audio";
import { downloadWeddingCalendarIcs } from "../calendar";
import { content, type Lang } from "../content";
import { BottomSheet } from "./BottomSheet";
import { LineBowDivider } from "./ornaments";

const REEL_SYMBOLS = ["14", "FEB", "27", "♥", "02", "2027", "✦"];

export function SaveTheDate({ lang }: { lang: Lang }) {
  const [spun, setSpun] = useState(false);
  const [spinningReels, setSpinningReels] = useState<
    [boolean, boolean, boolean]
  >([false, false, false]);
  const [leverPulled, setLeverPulled] = useState(false);
  // const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [icsSaved, setIcsSaved] = useState(false);
  const timersRef = useRef<number[]>([]);
  const icsTimerRef = useRef<number | null>(null);

  const isSpinning = spinningReels[0] || spinningReels[1] || spinningReels[2];

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      if (icsTimerRef.current !== null)
        window.clearTimeout(icsTimerRef.current);
    };
  }, []);

  function pullLever() {
    if (isSpinning) return;

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    weddingAudio.playSlotSpin();
    setLeverPulled(true);
    setSpinningReels([true, true, true]);
    setSpun(true);

    timersRef.current.push(
      window.setTimeout(() => setLeverPulled(false), 380),
      window.setTimeout(() => setSpinningReels([false, true, true]), 750),
      window.setTimeout(() => setSpinningReels([false, false, true]), 1120),
      window.setTimeout(() => setSpinningReels([false, false, false]), 1480),
    );
  }

  // function handleToggleEnvelope() {
  //   setEnvelopeOpen((prev) => {
  //     const next = !prev;
  //     if (next) weddingAudio.playSoftChime();
  //     return next;
  //   });
  // }

  function handleDownloadIcs() {
    downloadWeddingCalendarIcs();
    setIcsSaved(true);
    if (icsTimerRef.current !== null) window.clearTimeout(icsTimerRef.current);
    icsTimerRef.current = window.setTimeout(() => setIcsSaved(false), 3200);
  }

  // February 2027 starts on Monday (ISO M-S grid: 0 leading blanks!)
  const calendarDays = useMemo(
    () => Array.from({ length: 28 }, (_, i) => i + 1),
    [],
  );
  const weekdays =
    lang === "hi"
      ? ["सो", "मं", "बु", "गु", "शु", "श", "र"]
      : ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <section id="date" className="screen screen--blush save-date">
      <div className="stage">
        <p className="lead">{content.saveDate.lead[lang]}</p>
        <h2 className="heading-serif">{content.saveDate.title[lang]}</h2>
        <div className="diamond-divider" aria-hidden="true">
          <span />
        </div>

        <div
          className={
            leverPulled ? "slot-machine-wrap is-pulled" : "slot-machine-wrap"
          }
        >
          <button
            type="button"
            className={isSpinning ? "slot-machine is-spinning" : "slot-machine"}
            onClick={pullLever}
            aria-label={
              spun
                ? content.date.slotAriaLabel[lang]
                : content.saveDate.spinHint[lang]
            }
          >
            <div className="slot-machine__face">
              <div className="slot-machine__bulbs" aria-hidden="true">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span key={i} className="slot-bulb" />
                ))}
              </div>
              <span className="slot-machine__plaque">
                {content.couple.monogram[0]} &amp; {content.couple.monogram[1]}
              </span>
              <div className="slot-reels">
                {content.date.slotReels.map((target, idx) => {
                  const spinning = spinningReels[idx];
                  return (
                    <div key={target} className="slot-reel">
                      <div
                        className={
                          spinning
                            ? "slot-reel__strip is-blur"
                            : "slot-reel__strip"
                        }
                      >
                        {spinning ? (
                          <span>
                            {REEL_SYMBOLS[(idx + 2) % REEL_SYMBOLS.length]}
                          </span>
                        ) : spun ? (
                          <span>{target}</span>
                        ) : (
                          <span className="slot-reel__heart" aria-hidden="true">
                            ♥
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </button>

          <div className="slot-lever" aria-hidden="true">
            <div className="slot-lever__base" />
            <div className="slot-lever__arm">
              <span className="slot-lever__knob" />
            </div>
          </div>
        </div>

        <p className="slot-hint">
          {spun && !isSpinning
            ? content.date.fullUpper[lang]
            : content.saveDate.spinHint[lang]}
        </p>

        <LineBowDivider tone="dark" />

        {/* Interactive scalloped lace envelope keepsake card */}
        {/* <div className={envelopeOpen ? "lace-env is-open" : "lace-env"}>
          <button
            type="button"
            className="lace-env__button"
            aria-expanded={envelopeOpen}
            aria-label={
              envelopeOpen
                ? content.saveDate.envelope.close[lang]
                : content.saveDate.envelope.open[lang]
            }
            onClick={handleToggleEnvelope}
          >
            <span className="lace-env__back" aria-hidden="true" />

            <span className="lace-env__card" aria-hidden={!envelopeOpen}>
              <span className="lace-env__card-day">
                {content.saveDate.envelope.cardDay}
              </span>
              <span className="lace-env__card-month">
                {content.saveDate.envelope.cardMonth[lang]}
              </span>
              <span className="lace-env__card-rule" aria-hidden="true" />
              <span className="lace-env__card-meta">
                {content.saveDate.envelope.cardMeta[lang]}
              </span>
              <span className="lace-env__card-venue">
                {content.saveDate.envelope.cardVenue[lang]}
              </span>
            </span>

            <span className="lace-env__front" aria-hidden="true">
              <span className="lace-env__front-lace" />
            </span>

            <span className="lace-env__flap" aria-hidden="true">
              <span className="lace-env__flap-face" />
            </span>

            <span className="lace-env__seal" aria-hidden="true">
              {content.couple.monogram[0]}&amp;{content.couple.monogram[1]}
            </span>
          </button>

          <p className="lace-env__hint">
            {envelopeOpen
              ? content.saveDate.envelope.close[lang]
              : content.saveDate.envelope.hint[lang]}
          </p>
        </div> */}

        <button
          type="button"
          className="btn btn--maroon"
          onClick={() => setCalendarOpen(true)}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="3"
              y="5"
              width="18"
              height="16"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path
              d="M3 10h18M8 3v4M16 3v4"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
          <span>{content.saveDate.calendarButton[lang]}</span>
        </button>
      </div>

      <BottomSheet
        open={calendarOpen}
        title={content.date.fullUpper[lang]}
        closeLabel={lang === "hi" ? "बंद करें" : "Close dialog"}
        onClose={() => setCalendarOpen(false)}
      >
        <div className="calendar-grid">
          {weekdays.map((dow, i) => (
            <div key={i} className="calendar-grid__dow">
              {dow}
            </div>
          ))}
          {calendarDays.map((day) => {
            const isWedding = content.date.dayNumber.some(
              (dayNumber) => dayNumber === day,
            );
            if (isWedding) {
              return (
                <button
                  key={day}
                  type="button"
                  className="calendar-grid__day calendar-grid__day--wedding"
                  aria-label={content.saveDate.dayHeartAria[lang]}
                  title={content.saveDate.dayHeartAria[lang]}
                  onClick={handleDownloadIcs}
                >
                  <svg viewBox="0 0 32 30" fill="#5d1f28" aria-hidden="true">
                    <path d="M16 27.6C16 27.6 3.5 19.6 3.5 10.6C3.5 6.4 6.8 3.2 10.8 3.2C13.2 3.2 15.1 4.4 16 6.2C16.9 4.4 18.8 3.2 21.2 3.2C25.2 3.2 28.5 6.4 28.5 10.6C28.5 19.6 16 27.6 16 27.6Z" />
                  </svg>
                  <span>{day}</span>
                </button>
              );
            }
            return (
              <div key={day} className="calendar-grid__day">
                <span>{day}</span>
              </div>
            );
          })}
        </div>
        <p className="sheet__footer">{content.date.calendarFooter[lang]}</p>
        <div className="sheet__bow-wrap">
          <LineBowDivider tone="dark" />
        </div>
        <button
          type="button"
          className="btn btn--maroon btn--full"
          onClick={handleDownloadIcs}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{content.saveDate.addToCalendar[lang]}</span>
        </button>
        {icsSaved ? (
          <p className="sheet__saved" role="status">
            {content.saveDate.calendarAdded[lang]}
          </p>
        ) : null}
      </BottomSheet>
    </section>
  );
}
