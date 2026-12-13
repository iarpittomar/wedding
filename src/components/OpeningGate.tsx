import { useState } from "react";
import { content, type Lang } from "../content";

type OpeningGateProps = {
  lang: Lang;
  onOpen: () => void;
};

export function OpeningGate({ lang, onOpen }: OpeningGateProps) {
  const [closing, setClosing] = useState(false);

  function handlePress() {
    if (closing) return;
    setClosing(true);
    onOpen();
  }

  return (
    <div
      className={closing ? "gate is-closing" : "gate"}
      role="dialog"
      aria-modal="true"
      aria-label={content.couple.display[lang]}
    >
      <div className="gate__stage">
        <p className="gate__blessing" lang="hi">
          {content.gate.blessing}
        </p>

        <div className="gate__booth">
          <div className="gate__booth-inner">
            <div className="gate__monogram">
              {content.couple.monogram[0]} &amp; {content.couple.monogram[1]}
            </div>
            <div className="gate__slot" aria-hidden="true" />
            <button
              type="button"
              className="heart-seal"
              onClick={handlePress}
              aria-label={content.gate.prompt[lang]}
              autoFocus
            >
              <span className="heart-seal__lace" aria-hidden="true" />
              <svg
                className="heart-seal__pulse"
                viewBox="0 0 64 60"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M32 54C32 54 6 38 6 20C6 11.7 12.6 5.5 20.5 5.5C25.4 5.5 29.6 8 32 11.8C34.4 8 38.6 5.5 43.5 5.5C51.4 5.5 58 11.7 58 20C58 38 32 54 32 54Z"
                  fill="#7c212e"
                  stroke="#ebd29b"
                  strokeWidth="2.2"
                />
                <path
                  d="M32 48C32 48 11 34.5 11 20C11 14.5 15.2 10.5 20.5 10.5C24.5 10.5 28.2 13 30.2 16.5L32 19.6L33.8 16.5C35.8 13 39.5 10.5 43.5 10.5C48.8 10.5 53 14.5 53 20C53 34.5 32 48 32 48Z"
                  stroke="rgba(250, 244, 234, 0.35)"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
              </svg>
            </button>
          </div>
        </div>

        <p className="gate__prompt">{content.gate.prompt[lang]}</p>
      </div>
    </div>
  );
}
