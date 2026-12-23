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
      <div className="gate__card">
        {/* Double doors with lace trim and paneled molding */}
        <div className="gate__door gate__door--left" aria-hidden="true">
          <div className="gate__panel">
            <span className="gate__lace-edge" />
            <span className="gate__initial">{content.couple.monogram[0]}</span>
          </div>
        </div>

        <div className="gate__door gate__door--right" aria-hidden="true">
          <div className="gate__panel">
            <span className="gate__lace-edge" />
            <span className="gate__initial">{content.couple.monogram[1]}</span>
          </div>
        </div>

        {/* Center horizontal satin ribbon & sculpted bow */}
        <div className="gate__ribbon-wrap">
          <span className="gate__ribbon-band" aria-hidden="true" />

          <button
            type="button"
            className="bow-seal"
            onClick={handlePress}
            aria-label={content.gate.prompt[lang]}
            autoFocus
          >
            {/* Sculpted burgundy satin bow behind wax seal */}
            <svg
              className="bow-seal__bow"
              viewBox="0 0 260 170"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ribbonShade" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8f3241" />
                  <stop offset="48%" stopColor="#5d1f28" />
                  <stop offset="100%" stopColor="#3c1118" />
                </linearGradient>
                <linearGradient id="ribbonHighlight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a74352" />
                  <stop offset="55%" stopColor="#6a222d" />
                  <stop offset="100%" stopColor="#43141b" />
                </linearGradient>
              </defs>

              {/* Left flowing tail */}
              <path
                className="bow-tail bow-tail--left"
                d="M124 84 C104 108 78 134 52 158 L72 152 L82 164 C102 138 118 114 132 88 Z"
                fill="url(#ribbonShade)"
                stroke="#ebd29b"
                strokeWidth="0.9"
                strokeOpacity="0.4"
              />
              {/* Right flowing tail */}
              <path
                className="bow-tail bow-tail--right"
                d="M136 84 C156 108 182 134 208 158 L188 152 L178 164 C158 138 142 114 128 88 Z"
                fill="url(#ribbonShade)"
                stroke="#ebd29b"
                strokeWidth="0.9"
                strokeOpacity="0.4"
              />

              {/* Left satin loop */}
              <path
                className="bow-loop bow-loop--left"
                d="M128 74 C98 28 32 18 22 58 C12 96 64 114 126 84 Z"
                fill="url(#ribbonHighlight)"
                stroke="#ebd29b"
                strokeWidth="1.2"
                strokeOpacity="0.55"
              />
              <path
                d="M116 76 C88 46 46 44 40 62 C36 78 72 88 114 78"
                stroke="rgba(255, 240, 214, 0.25)"
                strokeWidth="1.4"
                strokeLinecap="round"
              />

              {/* Right satin loop */}
              <path
                className="bow-loop bow-loop--right"
                d="M132 74 C162 28 228 18 238 58 C248 96 196 114 134 84 Z"
                fill="url(#ribbonHighlight)"
                stroke="#ebd29b"
                strokeWidth="1.2"
                strokeOpacity="0.55"
              />
              <path
                d="M144 76 C172 46 214 44 220 62 C224 78 188 88 146 78"
                stroke="rgba(255, 240, 214, 0.25)"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>

            {/* Champagne gold embossed wax seal */}
            <span className="wax-seal">
              <span className="wax-seal__ring" aria-hidden="true" />
              <span className="wax-seal__inner">
                {content.couple.monogram[0]}&amp;{content.couple.monogram[1]}
              </span>
            </span>
          </button>
        </div>

        {/* Blessing & prompt overlay */}
        <div className="gate__overlay-copy">
          <p className="gate__blessing" lang="hi">
            {content.gate.blessing}
          </p>
          <p className="gate__prompt">{content.gate.prompt[lang]}</p>
        </div>
      </div>
    </div>
  );
}
