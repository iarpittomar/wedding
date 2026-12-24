import { useState } from "react";
import { content, type Lang } from "../content";
import { BottomSheet } from "./BottomSheet";
import { CornerRosettes } from "./ornaments";

export function LocationSection({ lang }: { lang: Lang }) {
  const [mapOpen, setMapOpen] = useState(false);

  return (
    <section id="venue" className="screen screen--maroon location">
      <CornerRosettes tone="light" />
      <div className="stage">
        <p className="lead">{content.location.lead[lang]}</p>
        <h2 className="heading-serif">{content.location.title[lang]}</h2>
        <h3 className="location__venue">{content.venue.name[lang]}</h3>
        <p className="location__desc">{content.venue.description[lang]}</p>

        <div className="palace-arch">
          <div className="palace-arch__inner">
            <img
              src="/art/venue.jpg"
              alt={content.venue.name[lang]}
              loading="lazy"
            />
          </div>
        </div>

        <button
          type="button"
          className="btn btn--blush"
          onClick={() => setMapOpen(true)}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <circle cx="12" cy="9.5" r="2.4" fill="currentColor" />
          </svg>
          <span>{content.location.cta[lang]}</span>
        </button>
      </div>

      <BottomSheet
        open={mapOpen}
        title={content.location.sheetTitle[lang]}
        closeLabel={lang === "hi" ? "बंद करें" : "Close dialog"}
        onClose={() => setMapOpen(false)}
      >
        <div className="map-card">
          <svg
            className="map-card__svg"
            viewBox="0 0 340 220"
            fill="none"
            aria-label={content.venue.name[lang]}
          >
            <rect width="340" height="220" fill="#f3ede4" />
            {/* City blocks & courtyard greens */}
            <rect x="22" y="20" width="96" height="58" rx="6" fill="#e5dccf" />
            <ellipse cx="268" cy="48" rx="36" ry="22" fill="#dfe4d7" />
            <rect x="24" y="106" width="84" height="92" rx="6" fill="#e5dccf" />
            <rect
              x="196"
              y="146"
              width="120"
              height="54"
              rx="6"
              fill="#e5dccf"
            />
            {/* Arterial roads */}
            <path
              d="M0 92 Q 160 76 340 94"
              stroke="#fffdf9"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M0 156 Q 180 132 340 144"
              stroke="#fffdf9"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M132 0 Q 146 110 124 220"
              stroke="#fffdf9"
              strokeWidth="11"
              strokeLinecap="round"
            />
            {/* Venue Pin */}
            <a
              href={content.venue.mapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={content.location.openMaps[lang]}
            >
              <circle cx="212" cy="112" r="22" fill="rgba(93, 31, 40, 0.1)" />
              <path
                d="M212 122s11-9.6 11-17.5a11 11 0 1 0-22 0c0 7.9 11 17.5 11 17.5Z"
                fill="#5d1f28"
              />
              <circle cx="212" cy="104.5" r="3.6" fill="#fffdf9" />
              <text
                x="212"
                y="138"
                textAnchor="middle"
                fill="#5d1f28"
                fontFamily={
                  lang === "hi"
                    ? "Tiro Devanagari Hindi, Noto Serif Devanagari, serif"
                    : "Instrument Serif, Georgia, serif"
                }
                fontStyle={lang === "hi" ? "normal" : "italic"}
                fontSize="14"
              >
                {content.venue.name[lang]}
              </text>
            </a>
          </svg>
        </div>

        <h4 className="sheet__venue-name">{content.venue.name[lang]}</h4>
        <p className="sheet__venue-note">{content.venue.parkingNote[lang]}</p>

        <a
          className="btn btn--maroon btn--full"
          href={content.venue.mapsUrl}
          target="_blank"
          rel="noreferrer"
        >
          {content.location.openMaps[lang]}
        </a>
      </BottomSheet>
    </section>
  );
}
