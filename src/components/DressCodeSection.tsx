import { useState } from "react";
import { content, type Lang } from "../content";
import {
  CornerRosettes,
  DressCodeCoupleSketch,
  // LineBowDivider,
} from "./ornaments";

type DressThemeId = (typeof content.dressCode.themes)[number]["id"];

export function DressCodeSection({ lang }: { lang: Lang }) {
  const [activeId, setActiveId] = useState<DressThemeId | null>(null);

  function toggleTheme(id: DressThemeId) {
    setActiveId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="dress" className="screen screen--blush dress-code">
      <CornerRosettes tone="dark" />
      <div className="stage">
        <p className="lead">{content.dressCode.lead[lang]}</p>
        <h2 className="heading-serif">{content.dressCode.title[lang]}</h2>
        <p className="dress-code__hint">{content.dressCode.switchHint[lang]}</p>

        {/* Interactive ceremony swatch switch buttons */}
        <div
          className="swatches"
          role="group"
          aria-label={content.dressCode.title[lang]}
        >
          {content.dressCode.themes.map((theme) => {
            const isOn = activeId === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                role="switch"
                aria-checked={isOn}
                aria-controls={`dress-panel-${theme.id}`}
                className={
                  isOn
                    ? `swatch-switch swatch-switch--${theme.id} is-on`
                    : `swatch-switch swatch-switch--${theme.id}`
                }
                onClick={() => toggleTheme(theme.id)}
              >
                <span
                  className={`swatch swatch--${theme.id}`}
                  aria-hidden="true"
                >
                  <svg
                    className="swatch__check"
                    viewBox="0 0 20 20"
                    width="18"
                    height="18"
                    fill="none"
                  >
                    <path
                      d="M4.5 10.2 8.2 14l7.3-7.6"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="swatch-label">{theme.label[lang]}</span>
                <span className="switch-track" aria-hidden="true">
                  <span className="switch-thumb" />
                </span>
              </button>
            );
          })}
        </div>

        {/* <LineBowDivider tone="dark" /> */}

        {/* Dynamic themed content cards expanding smoothly downwards */}
        <div className="dress-panels">
          {content.dressCode.themes.map((theme) => {
            const isOn = activeId === theme.id;
            return (
              <div
                key={theme.id}
                id={`dress-panel-${theme.id}`}
                className={
                  isOn
                    ? `dress-panel dress-panel--${theme.id} is-open`
                    : `dress-panel dress-panel--${theme.id}`
                }
                aria-hidden={!isOn}
              >
                <div className="dress-panel__inner">
                  <article className="dress-card">
                    <span className="dress-card__tag">
                      {theme.eventTag[lang]}
                    </span>
                    <div className="dress-card__palette">
                      {theme.palette.map((chip) => (
                        <span
                          key={chip.hex}
                          className="palette-chip"
                          style={{ background: chip.hex }}
                        >
                          {/* <span
                            className="palette-chip__dot"
                            style={{ background: chip.hex }}
                            aria-hidden="true"
                          /> */}
                          <span>{chip.label[lang]}</span>
                        </span>
                      ))}
                    </div>
                    {/* <h3 className="dress-card__style">{theme.style[lang]}</h3> */}
                    <p className="dress-card__body">{theme.body[lang]}</p>
                  </article>
                </div>
              </div>
            );
          })}

          {activeId === null ? (
            <p className="dress-panels__empty">
              {content.dressCode.emptyHint[lang]}
            </p>
          ) : null}
        </div>

        <DressCodeCoupleSketch theme={activeId} />

        <p className="dress-code__caption">
          {content.dressCode.inspiration[lang]}
        </p>
        <p className="dress-code__arrival">
          {content.dressCode.arrivalNote[lang]}
        </p>
      </div>
    </section>
  );
}
