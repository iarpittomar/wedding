import { useState } from "react";
import { content, type Lang } from "../content";

type OpeningGateProps = {
  lang: Lang;
  onOpen: () => void;
};

function DiamondMotif() {
  return (
    <svg
      className="ivory-gate__motif"
      viewBox="0 0 64 16"
      width="56"
      height="14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 8 H24 M40 8 H60"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.52"
      />
      <path
        d="M32 2 L35.2 8 L32 14 L28.8 8 Z"
        stroke="currentColor"
        strokeWidth="0.95"
        fill="rgba(176, 136, 70, 0.24)"
      />
      <circle cx="32" cy="8" r="1.25" fill="currentColor" />
      <circle cx="24.5" cy="8" r="0.9" fill="currentColor" opacity="0.7" />
      <circle cx="39.5" cy="8" r="0.9" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

function RoyalCorner({ className }: { className: string }) {
  return (
    <svg
      className={`ivory-gate__corner ${className}`}
      viewBox="0 0 46 46"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 43 V12 C3 7 7 3 12 3 H43"
        stroke="#b8914e"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M8.5 36 V16 C8.5 11.8 11.8 8.5 16 8.5 H36"
        stroke="#b8914e"
        strokeWidth="0.75"
        strokeOpacity="0.62"
        strokeLinecap="round"
      />
      <path
        d="M12.5 12.5 C15 8.5 19.5 7 23.5 8.2 M12.5 12.5 C8.5 15 7 19.5 8.2 23.5"
        stroke="#b8914e"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M12.5 9.6 L15.4 12.5 L12.5 15.4 L9.6 12.5 Z"
        fill="#c89b4b"
      />
    </svg>
  );
}

function GaneshWaxSeal() {
  return (
    <svg
      className="oxblood-seal__svg"
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* Organic translucent wax pooling gradients */}
        <radialGradient id="waxBody" cx="36%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#9c2a35" />
          <stop offset="28%" stopColor="#6e1720" />
          <stop offset="62%" stopColor="#460b11" />
          <stop offset="88%" stopColor="#2d0509" />
          <stop offset="100%" stopColor="#1b0205" />
        </radialGradient>

        {/* Warm ruby subsurface scatter glow on lower-right ridge */}
        <radialGradient id="waxBounce" cx="72%" cy="76%" r="52%">
          <stop offset="0%" stopColor="rgba(166, 46, 54, 0.36)" />
          <stop offset="60%" stopColor="rgba(120, 22, 30, 0.08)" />
          <stop offset="100%" stopColor="rgba(120, 22, 30, 0)" />
        </radialGradient>

        {/* Thick glossy outer rim sheen (upper-left window reflection) */}
        <radialGradient id="waxSpecTop" cx="28%" cy="20%" r="46%">
          <stop offset="0%" stopColor="rgba(255, 236, 224, 0.48)" />
          <stop offset="40%" stopColor="rgba(255, 212, 200, 0.14)" />
          <stop offset="100%" stopColor="rgba(255, 212, 200, 0)" />
        </radialGradient>

        {/* Deeply stamped recessed central cavity gradient */}
        <radialGradient id="waxWell" cx="62%" cy="66%" r="72%">
          <stop offset="0%" stopColor="#64151d" />
          <stop offset="46%" stopColor="#4a0d13" />
          <stop offset="84%" stopColor="#2e060a" />
          <stop offset="100%" stopColor="#1e0306" />
        </radialGradient>

        {/* Realistic raised gold-leaf foil gradient */}
        <linearGradient id="sealGold" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#fff3cf" />
          <stop offset="28%" stopColor="#e6c884" />
          <stop offset="56%" stopColor="#bd934b" />
          <stop offset="82%" stopColor="#ecd092" />
          <stop offset="100%" stopColor="#8d6526" />
        </linearGradient>

        {/* Subtle raised stamp embossing shadow on gold details */}
        <filter id="goldEmboss" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1.1" stdDeviation="0.7" floodColor="#180204" floodOpacity="0.88" />
          <feDropShadow dx="0" dy="-0.5" stdDeviation="0.35" floodColor="#fff5d8" floodOpacity="0.4" />
        </filter>

        {/* Soft organic blur for realistic wax surface ridges */}
        <filter id="waxRidgeBlur" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="1.8" />
        </filter>

        {/* Soft natural wax bevel filter on inner rim */}
        <filter id="waxInnerSoft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
      </defs>

      {/* Outer poured-wax irregular organic pool silhouette */}
      <path
        d="M100 10 C115 8 128 13 141 19 C153 24 166 32 173 45 C180 57 186 71 187 86 C188 101 186 116 180 131 C174 146 164 161 151 171 C138 180 123 185 107 188 C91 190 75 189 60 183 C45 177 32 167 23 153 C14 140 9 124 9 108 C9 92 13 76 19 61 C25 46 34 32 48 23 C62 15 82 12 100 10 Z"
        fill="url(#waxBody)"
      />

      {/* Warm subsurface ruby bounce glow */}
      <path
        d="M100 10 C115 8 128 13 141 19 C153 24 166 32 173 45 C180 57 186 71 187 86 C188 101 186 116 180 131 C174 146 164 161 151 171 C138 180 123 185 107 188 C91 190 75 189 60 183 C45 177 32 167 23 153 C14 140 9 124 9 108 C9 92 13 76 19 61 C25 46 34 32 48 23 C62 15 82 12 100 10 Z"
        fill="url(#waxBounce)"
      />

      {/* Thick melted-wax pooling swell around edge (molded pillow highlight) */}
      <path
        d="M28 126 C22 108 22 86 28 66 C35 44 52 28 74 22 C94 16 116 18 136 28"
        stroke="rgba(255, 224, 210, 0.28)"
        strokeWidth="7"
        strokeLinecap="round"
        filter="url(#waxRidgeBlur)"
      />
      {/* Crisp wet-wax specular highlight glint on top-left shoulder */}
      <path
        d="M36 74 C44 46 66 28 96 24"
        stroke="rgba(255, 240, 230, 0.56)"
        strokeWidth="2.8"
        strokeLinecap="round"
        filter="url(#waxInnerSoft)"
      />
      {/* Opposite soft bounce glint along bottom-right pooled rim */}
      <path
        d="M168 118 C163 142 146 164 122 174"
        stroke="rgba(255, 198, 186, 0.24)"
        strokeWidth="4.2"
        strokeLinecap="round"
        filter="url(#waxRidgeBlur)"
      />

      {/* Soft translucent outer swirl mottling */}
      <ellipse
        cx="132"
        cy="66"
        rx="24"
        ry="14"
        transform="rotate(28 132 66)"
        fill="rgba(34, 4, 8, 0.26)"
        filter="url(#waxRidgeBlur)"
      />
      <ellipse
        cx="64"
        cy="138"
        rx="22"
        ry="12"
        transform="rotate(-24 64 138)"
        fill="rgba(164, 46, 54, 0.16)"
        filter="url(#waxRidgeBlur)"
      />

      {/* Specular window wash across full wax pool */}
      <path
        d="M100 10 C115 8 128 13 141 19 C153 24 166 32 173 45 C180 57 186 71 187 86 C188 101 186 116 180 131 C174 146 164 161 151 171 C138 180 123 185 107 188 C91 190 75 189 60 183 C45 177 32 167 23 153 C14 140 9 124 9 108 C9 92 13 76 19 61 C25 46 34 32 48 23 C62 15 82 12 100 10 Z"
        fill="url(#waxSpecTop)"
      />

      {/* Deeply molded circular stamp ridge (outer recessed bevel + inner wall) */}
      <circle
        cx="100"
        cy="100"
        r="70.5"
        fill="none"
        stroke="rgba(16, 2, 4, 0.72)"
        strokeWidth="5.2"
        filter="url(#waxInnerSoft)"
      />
      <circle
        cx="100"
        cy="100"
        r="69.5"
        fill="none"
        stroke="rgba(255, 224, 210, 0.22)"
        strokeWidth="1.5"
        strokeDasharray="120 320"
        strokeDashoffset="-140"
      />

      {/* Deep recessed inner circular stamp cavity */}
      <circle cx="100" cy="100" r="66" fill="url(#waxWell)" />
      {/* Inner cavity top-left cast shadow */}
      <path
        d="M52 146 A65 65 0 0 1 146 52"
        stroke="rgba(12, 1, 3, 0.68)"
        strokeWidth="4.6"
        strokeLinecap="round"
        filter="url(#waxInnerSoft)"
      />
      {/* Inner cavity bottom-right bounce rim light */}
      <path
        d="M148 54 A65 65 0 0 1 54 148"
        stroke="rgba(255, 206, 194, 0.22)"
        strokeWidth="1.8"
        strokeLinecap="round"
        filter="url(#waxInnerSoft)"
      />

      {/* Embossed gold-leaf artwork group */}
      <g filter="url(#goldEmboss)">
        {/* Outer gold hairline rim */}
        <circle
          cx="100"
          cy="100"
          r="62"
          fill="none"
          stroke="url(#sealGold)"
          strokeWidth="1"
          strokeOpacity="0.68"
        />
        {/* Beaded inner filigree collar */}
        <circle
          cx="100"
          cy="100"
          r="57.5"
          fill="none"
          stroke="url(#sealGold)"
          strokeWidth="1.35"
          strokeDasharray="1.8 4.5"
          strokeOpacity="0.82"
        />

        {/* Twin facing stylized peacocks hugging the inner ring */}
        <g stroke="url(#sealGold)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M57 83 C60 79 62.5 83 61 89 C60 95 62.5 100 65.5 103 C61 105 55.5 102 54.5 96 C53.5 90 55 86 57 83 Z"
            strokeWidth="1.3"
            fill="rgba(235, 210, 155, 0.16)"
          />
          <path d="M58 80 C57 76.5 60 75 62 76.5" strokeWidth="1.1" />
          <path d="M56 102 C51 116 57 132 72 140" strokeWidth="1.2" />

          <path
            d="M143 83 C140 79 137.5 83 139 89 C140 95 137.5 100 134.5 103 C139 105 144.5 102 145.5 96 C146.5 90 145 86 143 83 Z"
            strokeWidth="1.3"
            fill="rgba(235, 210, 155, 0.16)"
          />
          <path d="M142 80 C143 76.5 140 75 138 76.5" strokeWidth="1.1" />
          <path d="M144 102 C149 116 143 132 128 140" strokeWidth="1.2" />

          {/* Bottom lotus diamond finial */}
          <path d="M100 143 L102.8 147.2 L100 151.4 L97.2 147.2 Z" fill="url(#sealGold)" stroke="none" />
          <path d="M86 147 Q93 149.8 97 147.2 M114 147 Q107 149.8 103 147.2" strokeWidth="0.95" />
        </g>

        {/* Minimalist brush-calligraphy Lord Ganesh icon matching uploaded reference */}
        <g transform="translate(63.2, 55.5) scale(0.78)" fill="url(#sealGold)">
          {/* Stacked crown dot & 3 tapered horizontal tiers */}
          <circle cx="50" cy="7.5" r="3" />
          <ellipse cx="50" cy="14" rx="7.2" ry="2.2" />
          <ellipse cx="50" cy="20.2" rx="11.2" ry="2.4" />
          <ellipse cx="50" cy="26.8" rx="16.2" ry="2.6" />

          {/* Teardrop forehead tilak */}
          <path d="M50 31.5 C47.6 35.4 47.4 39.2 50 41.2 C52.6 39.2 52.4 35.4 50 31.5 Z" />

          {/* Left wing-like ear stroke */}
          <path d="M40 34 C34 30 28 31 24 35 C20.5 34.5 16.5 36.5 13 38.5 C19 42.5 23.5 48.5 27.5 55 C25.2 47.2 22.8 41.8 18.8 39 C22 37.8 24.8 38.6 27 37 C30.8 34.4 35.4 34.2 38.5 39.2 C40.8 43 41 48 42.5 53 C44.5 47 45 38.5 40 34 Z" />

          {/* Right wing-like ear stroke */}
          <path d="M59 35.5 C66 32.5 74 34.5 81 40.5 C76 46 72 52 68.5 59 C70.5 51.5 72.8 45.5 76.2 41.8 C71.2 38.2 65.5 37.8 61.5 41.5 C57.8 45 57.5 50 56 54.5 C54.5 48 54.2 38.5 59 35.5 Z" />

          {/* Left flowing S-curve trunk outer stroke with tiny tusk flick */}
          <path d="M41.5 40 C40 48 41 55.5 42.6 60.5 C40.8 62.6 38.8 63.8 36 63.4 C38.5 65.8 42 66.2 44.2 63.8 C48.2 71 54.5 76 54.5 82.8 C54.5 89 48.5 92.2 45 96.5 C41.8 100.4 42.5 106 47.2 108.5 C43.5 105 44.5 100 47.8 97 C51.6 93.4 58.2 89.2 58 81.8 C57.8 74 51.2 68 46.8 60 C44.2 55 43.2 48.5 44.5 42.5 Z" />

          {/* Right flowing S-curve trunk outer stroke with tiny tusk flick */}
          <path d="M58 43 C55.5 49.5 55.5 56 57.2 60.8 C59 63 61.5 63.8 64.2 63.2 C61.8 65.6 58.5 66.2 56.2 64.4 C60.2 70.6 63.5 76.2 62.8 83.2 C62 90 54.2 94.5 51.8 99.6 C50.5 102.4 51.8 104.8 54 105.6 C54 103.5 53.8 101 55.2 99 C57.8 95 66.2 90.2 66.6 81.6 C67 74.5 63 68 58.8 61 C56.8 57.2 57.5 51 60.2 45.5 Z" />

          {/* Delicate trunk curl tip dot */}
          <circle cx="51.2" cy="101.8" r="3.4" />
        </g>
      </g>
    </svg>
  );
}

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
      <div className="ivory-gate">
        {/* Full-bleed side flaps with 3D blind-embossed garden roses */}
        <div className="ivory-gate__sides" aria-hidden="true" />

        {/* Lower diamond flap — wide symmetric pocket framing the blessing copy */}
        <div className="ivory-gate__bottom-wrap" aria-hidden="true">
          <div className="ivory-gate__bottom-flap">
            <span className="ivory-gate__bottom-roses" />
            <svg
              className="ivory-gate__foil"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <polyline
                points="0,38 50,0.4 100,38"
                fill="none"
                stroke="#b8914e"
                strokeWidth="0.34"
                strokeOpacity="0.48"
              />
            </svg>
          </div>
        </div>

        {/* Top triangular V-flap with embossed corner twigs & fine gilded foil edge */}
        <div className="ivory-gate__top-wrap" aria-hidden="true">
          <div className="ivory-gate__top-flap">
            <svg
              className="ivory-gate__foil"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <polyline
                points="0,0.4 50,99.4 100,0.4"
                fill="none"
                stroke="#b8914e"
                strokeWidth="0.4"
                strokeOpacity="0.54"
              />
              <polyline
                points="3,0.4 50,93.8 97,0.4"
                fill="none"
                stroke="#b8914e"
                strokeWidth="0.22"
                strokeOpacity="0.28"
                strokeDasharray="1.5 1.9"
              />
            </svg>
          </div>
        </div>

        {/* Premium double antique-gold border frame with ornate corner flourishes */}
        <div className="ivory-gate__frame" aria-hidden="true">
          <RoyalCorner className="ivory-gate__corner--tl" />
          <RoyalCorner className="ivory-gate__corner--tr" />
          <RoyalCorner className="ivory-gate__corner--bl" />
          <RoyalCorner className="ivory-gate__corner--br" />
        </div>

        {/* Sacred Hindi top blessing: श्री गणेशाय नमः */}
        <div className="ivory-gate__top-copy" aria-hidden="true">
          <div className="ivory-gate__shri-row">
            <span className="ivory-gate__rule" />
            <p className="ivory-gate__shri" lang="hi">
              ॥ श्री गणेशाय नमः ॥
            </p>
            <span className="ivory-gate__rule" />
          </div>
          <p className="ivory-gate__tap">{content.gate.tapToReveal[lang]}</p>
          <DiamondMotif />
        </div>

        {/* Hyperrealistic glossy oxblood-burgundy wax mohar with gold-leaf Ganesh */}
        <button
          type="button"
          className="oxblood-seal"
          onClick={handlePress}
          aria-label={content.gate.prompt[lang]}
          autoFocus
        >
          <span className="oxblood-seal__halo" aria-hidden="true" />
          <GaneshWaxSeal />
        </button>

        {/* Bottom flap typography — perfectly balanced inside the lower diamond */}
        <div className="ivory-gate__bottom-copy">
          <DiamondMotif />
          <p className="ivory-gate__shubh" lang="hi">
            शुभ विवाह
          </p>
          <DiamondMotif />
          <p className="ivory-gate__couple">
            {lang === "hi"
              ? `${content.couple.bride.hindi} एवं ${content.couple.groom.hindi}`
              : content.couple.display.en}
          </p>
          <DiamondMotif />

          <button
            type="button"
            className="ivory-gate__pill"
            onClick={handlePress}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect
                x="3"
                y="4"
                width="18"
                height="16"
                rx="3"
                fill="currentColor"
                opacity="0.18"
              />
              <path d="M10 8.5 16 12l-6 3.5v-7Z" fill="currentColor" />
            </svg>
            <span>
              {lang === "hi"
                ? "आमंत्रण खोलने के लिए टैप करें"
                : "Tap to open invitation"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
