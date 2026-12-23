import type { ScheduleIconId } from "../content";

export function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 30" fill="currentColor" aria-hidden="true">
      <path d="M16 27.6C16 27.6 3.5 19.6 3.5 10.6C3.5 6.4 6.8 3.2 10.8 3.2C13.2 3.2 15.1 4.4 16 6.2C16.9 4.4 18.8 3.2 21.2 3.2C25.2 3.2 28.5 6.4 28.5 10.6C28.5 19.6 16 27.6 16 27.6Z" />
    </svg>
  );
}

export function LineBowDivider({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const stroke = tone === "light" ? "#ebd29b" : "#5d1f28";
  return (
    <div className="bow-divider" aria-hidden="true">
      <span className="bow-divider__rule" style={{ background: stroke }} />
      <svg className="bow-divider__svg" viewBox="0 0 64 28" width="44" height="20" fill="none">
        <path
          d="M32 13 C22 2 8 2 10 12 C11 19 23 18 32 13 Z"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M32 13 C42 2 56 2 54 12 C53 19 41 18 32 13 Z"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M30 14 L21 25 M34 14 L43 25"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="32" cy="13" r="2.6" fill="#c89b4b" stroke={stroke} strokeWidth="1" />
      </svg>
      <span className="bow-divider__rule" style={{ background: stroke }} />
    </div>
  );
}

export function RibbonBowMarker({ active }: { active: boolean }) {
  return (
    <span
      className={active ? "program__bow is-drawn" : "program__bow"}
      aria-hidden="true"
    >
      <svg viewBox="0 0 38 28" width="32" height="24" fill="none">
        <path
          className="program__bow-path"
          pathLength={1}
          d="M19 13 C11 4 2 5 4 13 C6 19 13 17 19 13 Z"
        />
        <path
          className="program__bow-path"
          pathLength={1}
          d="M19 13 C27 4 36 5 34 13 C32 19 25 17 19 13 Z"
        />
        <path
          className="program__bow-path program__bow-tail"
          pathLength={1}
          d="M17 14 L12 24 M21 14 L26 24"
        />
        <circle className="program__bow-knot" cx="19" cy="13" r="2.6" />
      </svg>
    </span>
  );
}

function buildScallopedOvalPath(cx: number, cy: number, rx: number, ry: number, lobes: number, bump: number) {
  const parts: string[] = [];
  for (let i = 0; i < lobes; i += 1) {
    const a0 = (i / lobes) * Math.PI * 2;
    const aMid = ((i + 0.5) / lobes) * Math.PI * 2;
    const a1 = ((i + 1) / lobes) * Math.PI * 2;
    const x0 = cx + Math.cos(a0) * rx;
    const y0 = cy + Math.sin(a0) * ry;
    const xm = cx + Math.cos(aMid) * (rx + bump);
    const ym = cy + Math.sin(aMid) * (ry + bump);
    const x1 = cx + Math.cos(a1) * rx;
    const y1 = cy + Math.sin(a1) * ry;
    if (i === 0) parts.push(`M ${x0.toFixed(1)} ${y0.toFixed(1)}`);
    parts.push(`Q ${xm.toFixed(1)} ${ym.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`);
  }
  parts.push("Z");
  return parts.join(" ");
}

const SCALLOP_OUTER = buildScallopedOvalPath(150, 185, 130, 162, 28, 11);
const SCALLOP_INNER = buildScallopedOvalPath(150, 185, 121, 152, 28, 6);

export function ScallopedOvalFrame() {
  return (
    <svg
      className="scratch-frame__svg"
      viewBox="0 0 300 370"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="laceGoldStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c89b4b" />
          <stop offset="50%" stopColor="#ebd29b" />
          <stop offset="100%" stopColor="#936824" />
        </linearGradient>
      </defs>
      {/* Outer scalloped lace rim */}
      <path
        d={SCALLOP_OUTER}
        fill="#fffdf9"
        stroke="url(#laceGoldStroke)"
        strokeWidth="2"
      />
      {/* Delicate scalloped inner lace stitch */}
      <path
        d={SCALLOP_INNER}
        fill="none"
        stroke="rgba(200, 155, 75, 0.58)"
        strokeWidth="1.2"
        strokeDasharray="2.5 5"
      />
      {/* Inner thin hairline ring */}
      <ellipse
        cx="150"
        cy="185"
        rx="112"
        ry="142"
        fill="none"
        stroke="rgba(93, 31, 40, 0.25)"
        strokeWidth="1"
      />
    </svg>
  );
}

export function CornerRosettes({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const stroke = tone === "light" ? "#ebd29b" : "#5d1f28";
  const positions = ["rosette--tl", "rosette--tr", "rosette--bl", "rosette--br"] as const;

  return (
    <div className="corner-rosettes" aria-hidden="true">
      {positions.map((pos) => (
        <svg key={pos} className={`rosette ${pos}`} viewBox="0 0 36 36" fill="none">
          <g stroke={stroke} strokeWidth="1.2">
            <path d="M18 3C20.5 9.5 20.5 14 18 18C15.5 14 15.5 9.5 18 3Z" />
            <path d="M18 33C20.5 26.5 20.5 22 18 18C15.5 22 15.5 26.5 18 33Z" />
            <path d="M3 18C9.5 15.5 14 15.5 18 18C14 20.5 9.5 20.5 3 18Z" />
            <path d="M33 18C26.5 15.5 22 15.5 18 18C22 20.5 26.5 20.5 33 18Z" />
            <circle cx="18" cy="18" r="2.2" fill={stroke} />
          </g>
        </svg>
      ))}
    </div>
  );
}

export function ScallopedLetterFrame() {
  return (
    <svg
      className="letter__frame-svg"
      viewBox="0 0 340 310"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M170 8 C192 8 205 18 226 16 C248 14 265 28 282 40 C300 52 314 70 316 94 C318 118 330 134 328 155 C326 176 318 194 314 218 C310 242 296 260 278 272 C260 284 244 294 222 294 C200 294 188 302 170 302 C152 302 140 294 118 294 C96 294 80 284 62 272 C44 260 30 242 26 218 C22 194 14 176 12 155 C10 134 22 118 24 94 C26 70 40 52 58 40 C75 28 92 14 114 16 C135 18 148 8 170 8 Z"
        fill="#fffdf9"
        stroke="#c89b4b"
        strokeWidth="1.6"
      />
      <path
        d="M170 16 C190 16 202 25 222 23 C242 21 258 34 274 45 C290 56 303 73 305 95 C307 117 318 133 316 155 C314 177 307 193 303 215 C299 237 286 254 270 265 C254 276 239 285 219 285 C199 285 187 293 170 293 C153 293 141 285 121 285 C101 285 86 276 70 265 C54 254 41 237 37 215 C33 193 26 177 24 155 C22 133 33 117 35 95 C37 73 50 56 66 45 C82 34 98 21 118 23 C138 25 150 16 170 16 Z"
        fill="none"
        stroke="rgba(93, 31, 40, 0.28)"
        strokeWidth="1"
      />
    </svg>
  );
}

export function RsvpMedallion({ position }: { position: "top" | "bottom" }) {
  return (
    <div className={`rsvp-medallion rsvp-medallion--${position}`} aria-hidden="true">
      <svg viewBox="0 0 110 46" width="100" height="42" fill="none">
        {/* Flanking roses */}
        <circle cx="24" cy="23" r="8" fill="#ebd0cd" stroke="#5d1f28" strokeWidth="1" />
        <path d="M21 23c2-3 5-2 5 0s-3 3-5 0Z" fill="#c97a82" />
        <circle cx="86" cy="23" r="8" fill="#ebd0cd" stroke="#5d1f28" strokeWidth="1" />
        <path d="M84 23c2-3 5-2 5 0s-3 3-5 0Z" fill="#c97a82" />
        {/* Pearl bezel */}
        <circle cx="55" cy="23" r="17" fill="#fffdf9" stroke="#c89b4b" strokeWidth="1.8" />
        <circle
          cx="55"
          cy="23"
          r="13.5"
          fill="#5d1f28"
          stroke="#ebd29b"
          strokeWidth="1.2"
          strokeDasharray="2 2.5"
        />
        <path
          d="M55 28.5s-6.2-3.9-6.2-8.2c0-2 1.6-3.6 3.5-3.6 1.2 0 2.2.6 2.7 1.6.5-1 1.5-1.6 2.7-1.6 1.9 0 3.5 1.6 3.5 3.6 0 4.3-6.2 8.2-6.2 8.2Z"
          fill="#ebd29b"
        />
      </svg>
    </div>
  );
}

export function ScheduleIcon({ id }: { id: ScheduleIconId }) {
  switch (id) {
    case "haldi":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          <path
            d="M16 34h32c-1.5 10-8.2 15-16 15s-14.5-5-16-15Z"
            fill="#f2c46d"
            stroke="#5d1f28"
            strokeWidth="1.6"
          />
          <path
            d="M20 34c2.5-6 7.5-9 12-9s9.5 3 12 9"
            fill="#e59a38"
            stroke="#5d1f28"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="21" r="4.5" fill="#f7b652" stroke="#5d1f28" strokeWidth="1.2" />
          <circle cx="40" cy="20" r="3.5" fill="#f2d6d3" stroke="#5d1f28" strokeWidth="1.2" />
          <path d="M32 13v5M26 15l2 4M38 15l-2 4" stroke="#c89b4b" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "mehndi":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          <path
            d="M32 50c-8 0-14-6.2-14-15.5 0-9.5 7.5-18.5 14-22.5 6.5 4 14 13 14 22.5C46 43.8 40 50 32 50Z"
            fill="#f2d6d3"
            stroke="#5d1f28"
            strokeWidth="1.6"
          />
          <path
            d="M32 44c-4.5 0-8-3.8-8-9 0-5.2 4.2-10 8-12.5 3.8 2.5 8 7.3 8 12.5 0 5.2-3.5 9-8 9Z"
            stroke="#5d1f28"
            strokeWidth="1.3"
          />
          <circle cx="32" cy="34" r="3" fill="#c89b4b" />
          <path d="M32 25v4M26 34h-3M41 34h-3M32 41v4" stroke="#5d1f28" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "sangeet":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          <path d="M22 44V20l22-5v24" stroke="#5d1f28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18" cy="45" r="5" fill="#e3a7a1" stroke="#5d1f28" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="5" fill="#f2c46d" stroke="#5d1f28" strokeWidth="1.5" />
          <path d="M22 25l22-5" stroke="#c89b4b" strokeWidth="1.6" />
          <path d="M49 14l1.5 3.5 3.5 1.5-3.5 1.5L49 24l-1.5-3.5-3.5-1.5 3.5-1.5Z" fill="#c89b4b" />
        </svg>
      );
    case "vivah":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          {/* Sacred Kalash & Phere Flame */}
          <path
            d="M22 48h20c2-5 1-11-3-14h-14c-4 3-5 9-3 14Z"
            fill="#f2c46d"
            stroke="#5d1f28"
            strokeWidth="1.6"
          />
          <path d="M24 34h16l2-5H22l2 5Z" fill="#f2d6d3" stroke="#5d1f28" strokeWidth="1.5" />
          <path
            d="M32 13c3.5 4.2 5.5 8 5.5 11a5.5 5.5 0 0 1-11 0c0-3 2-6.8 5.5-11Z"
            fill="#d9644a"
            stroke="#5d1f28"
            strokeWidth="1.4"
          />
          <path d="M19 27c2-4 5-6 7-6M45 27c-2-4-5-6-7-6" stroke="#4f7c54" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "reception":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          {/* Clinking Champagne Flutes */}
          <path
            d="M17 18l8 16a5 5 0 0 1-9 3l1-19Z"
            fill="#f7e6e4"
            stroke="#5d1f28"
            strokeWidth="1.5"
          />
          <path d="M21 38v11M16 49h10" stroke="#5d1f28" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M47 18l-8 16a5 5 0 0 0 9 3l-1-19Z"
            fill="#f2c46d"
            stroke="#5d1f28"
            strokeWidth="1.5"
          />
          <path d="M43 38v11M38 49h10" stroke="#5d1f28" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M32 11v4M27 13l2 3M37 13l-2 3" stroke="#c89b4b" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export type DressSketchTheme = "haldi" | "sangeet" | "vivah" | null;

const SKETCH_PALETTES = {
  none: {
    washLeft: "rgba(93, 31, 40, 0.08)",
    washRight: "rgba(227, 145, 142, 0.18)",
    washBottom: "rgba(200, 155, 75, 0.12)",
    ink: "#43141b",
    safa: "transparent",
    sherwani: "transparent",
    groomTrim: "#43141b",
    trousers: "transparent",
    dupatta: "transparent",
    choli: "transparent",
    lehenga: "transparent",
    lehengaPleat: "#43141b",
    skin: "transparent",
    accentGold: "#c89b4b",
  },
  haldi: {
    washLeft: "rgba(240, 128, 48, 0.24)",
    washRight: "rgba(234, 127, 158, 0.30)",
    washBottom: "rgba(245, 203, 66, 0.38)",
    ink: "#5c2e0e",
    safa: "#f08030",
    sherwani: "#f9dc74",
    groomTrim: "#e06a8d",
    trousers: "#f7ebd5",
    dupatta: "rgba(247, 198, 178, 0.56)",
    choli: "#ea7f9e",
    lehenga: "#f5cb42",
    lehengaPleat: "#d96226",
    skin: "#f6dcc3",
    accentGold: "#f08030",
  },
  sangeet: {
    washLeft: "rgba(17, 17, 17, 0.18)",
    washRight: "rgba(192, 196, 204, 0.42)",
    washBottom: "rgba(212, 175, 55, 0.34)",
    ink: "#111111",
    safa: "#d4af37",
    sherwani: "#141414",
    groomTrim: "#e5c76b",
    trousers: "#0f0f0f",
    dupatta: "rgba(201, 205, 212, 0.42)",
    choli: "#c9cdd4",
    lehenga: "#181818",
    lehengaPleat: "#d4af37",
    skin: "#f4dac2",
    accentGold: "#d4af37",
  },
  vivah: {
    washLeft: "rgba(183, 197, 173, 0.34)",
    washRight: "rgba(220, 203, 181, 0.42)",
    washBottom: "rgba(245, 242, 233, 0.65)",
    ink: "#4a4b3f",
    safa: "#B7C5AD",
    sherwani: "#F5F2E9",
    groomTrim: "#9d866b",
    trousers: "#DCCBB5",
    dupatta: "rgba(245, 242, 233, 0.62)",
    choli: "#DCCBB5",
    lehenga: "#B7C5AD",
    lehengaPleat: "#F5F2E9",
    skin: "#f5dac2",
    accentGold: "#DCCBB5",
  },
} as const;

export function DressCodeCoupleSketch({
  theme = null,
}: {
  theme?: DressSketchTheme;
}) {
  const p = SKETCH_PALETTES[theme ?? "none"];
  const filled = theme !== null;

  return (
    <svg
      className={filled ? `dress-sketch is-filled dress-sketch--${theme}` : "dress-sketch"}
      viewBox="0 0 280 230"
      fill="none"
      aria-hidden="true"
    >
      {/* Soft watercolor brushstroke washes behind the lower silhouettes */}
      <ellipse className="sketch-wash" cx="102" cy="182" rx="44" ry="26" fill={p.washLeft} />
      <ellipse className="sketch-wash" cx="176" cy="184" rx="52" ry="28" fill={p.washRight} />
      <ellipse className="sketch-wash" cx="144" cy="196" rx="68" ry="16" fill={p.washBottom} />

      {/* Flowing bride dupatta veil (behind body, hugging exact outer ink curves) */}
      <path
        className="sketch-fill"
        d="M156 50 c-6 18 -10 44 -4 72 L176 144 L205 140 c4 -44 -6 -78 -22 -92 Q170 43 156 50 Z"
        fill={p.dupatta}
      />

      {/* Groom filled garment layers */}
      <path
        className="sketch-fill"
        d="M92 142 H114 L117 208 H89 Z"
        fill={p.trousers}
      />
      <path
        className="sketch-fill"
        d="M95 64 L77 78 L69 126 L85 130 L91 94 L117 94 L123 116 L135 116 L131 78 L117 64 Q106 72 95 64 Z"
        fill={p.sherwani}
      />
      <path
        className="sketch-fill"
        d="M89 72 c12 10 22 10 28 0 v72 l-26 -2 V72 Z"
        fill={p.sherwani}
      />

      {/* Bride filled garment layers */}
      <path
        className="sketch-fill"
        d="M158 70 c8 7 16 7 24 0 l4 24 c-10 4 -20 4 -30 0 l2 -24 Z"
        fill={p.choli}
      />
      <path
        className="sketch-fill"
        d="M156 94 c-18 32 -24 68 -22 104 26 8 56 8 78 -2 -4 -38 -12 -72 -26 -102 Z"
        fill={p.lehenga}
      />

      {/* Heads tinted subtly when a theme is active */}
      <circle className="sketch-fill" cx="106" cy="48" r="14" fill={p.skin} />
      <circle className="sketch-fill" cx="170" cy="54" r="13" fill={p.skin} />

      {/* Groom safa/turban rendered above head skin fill */}
      <path
        className="sketch-fill"
        d="M93 43 c4 -7 22 -8 27 1 c-2 -9 -8 -10 -14 -10 c-7 0 -12 3 -13 9 Z"
        fill={p.safa}
      />

      {/* Continuous-line editorial couple ink outlines */}
      <g
        className="sketch-ink"
        stroke={p.ink}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Groom head & safa/turban */}
        <circle cx="106" cy="48" r="14" />
        <path d="M93 43c4-7 22-8 27 1" />
        {filled ? <circle cx="106" cy="39" r="2.1" fill={p.accentGold} stroke="none" /> : null}
        {/* Groom sherwani shoulders & coat */}
        <path d="M95 64l-18 14-8 48 16 4 6-36" />
        <path d="M117 64l14 14 4 38" />
        <path d="M89 72c12 10 22 10 28 0v72l-26-2V72Z" />
        <path
          className="sketch-trim"
          d="M106 78v64"
          stroke={p.groomTrim}
          strokeDasharray="2 5"
          strokeWidth={filled ? "2.1" : "1.6"}
        />
        {/* Groom trousers & shoes */}
        <path d="M92 144l-3 64M114 144l3 64" />
        <path d="M83 208h10M114 208h11" />

        {/* Bride head, maang tikka & flowing veil/dupatta */}
        <circle cx="170" cy="54" r="13" />
        <path d="M170 41v5" />
        {filled ? <circle cx="170" cy="47.5" r="1.9" fill={p.accentGold} stroke="none" /> : null}
        <path d="M156 50c-6 18-10 44-4 72" />
        <path d="M183 48c16 14 26 48 22 92" />
        {/* Bride choli & flared lehenga skirt */}
        <path d="M158 70c8 7 16 7 24 0l4 24c-10 4-20 4-30 0l2-24Z" />
        <path d="M156 94c-18 32-24 68-22 104 26 8 56 8 78-2-4-38-12-72-26-102" />
        <path
          className="sketch-trim"
          d="M154 114c12 24 22 52 24 84"
          stroke={p.lehengaPleat}
          opacity={filled ? "0.62" : "0.5"}
        />
        <path
          className="sketch-trim"
          d="M172 110c10 24 18 52 20 82"
          stroke={p.lehengaPleat}
          opacity={filled ? "0.62" : "0.5"}
        />
        {filled ? (
          <path
            className="sketch-trim"
            d="M134 191 c26 8 55 8 76 -1"
            stroke={p.accentGold}
            strokeWidth="2.2"
            strokeDasharray="3 4"
            opacity="0.88"
          />
        ) : null}

        {/* Joined hands */}
        <path d="M135 116c6 4 12 4 18-2" />
      </g>

      {/* Subtle sequin sparkles around the couple for Sangeet */}
      {theme === "sangeet" ? (
        <g className="sketch-sparkles" aria-hidden="true">
          <path
            className="sketch-sparkle"
            d="M64 56 L66 62 L72 64 L66 66 L64 72 L62 66 L56 64 L62 62 Z"
            fill="#d4af37"
          />
          <path
            className="sketch-sparkle sketch-sparkle--d2"
            d="M214 68 L215.6 73 L220.6 74.6 L215.6 76.2 L214 81.2 L212.4 76.2 L207.4 74.6 L212.4 73 Z"
            fill="#c9cdd4"
          />
          <path
            className="sketch-sparkle sketch-sparkle--d3"
            d="M142 30 L143.3 34 L147.3 35.3 L143.3 36.6 L142 40.6 L140.7 36.6 L136.7 35.3 L140.7 34 Z"
            fill="#d4af37"
          />
          <path
            className="sketch-sparkle sketch-sparkle--d2"
            d="M192 162 L193.2 165.5 L196.7 166.7 L193.2 167.9 L192 171.4 L190.8 167.9 L187.3 166.7 L190.8 165.5 Z"
            fill="#f0f2f5"
          />
          <circle className="sketch-sparkle sketch-sparkle--d3" cx="152" cy="144" r="1.5" fill="#e5c76b" />
          <circle className="sketch-sparkle" cx="170" cy="158" r="1.4" fill="#c9cdd4" />
          <circle className="sketch-sparkle sketch-sparkle--d2" cx="182" cy="128" r="1.4" fill="#e5c76b" />
          <circle className="sketch-sparkle" cx="99" cy="108" r="1.3" fill="#d4af37" />
        </g>
      ) : null}
    </svg>
  );
}
