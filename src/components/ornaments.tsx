import type { ScheduleIconId } from "../content";

export function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 30" fill="currentColor" aria-hidden="true">
      <path d="M16 27.6C16 27.6 3.5 19.6 3.5 10.6C3.5 6.4 6.8 3.2 10.8 3.2C13.2 3.2 15.1 4.4 16 6.2C16.9 4.4 18.8 3.2 21.2 3.2C25.2 3.2 28.5 6.4 28.5 10.6C28.5 19.6 16 27.6 16 27.6Z" />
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

export function DressCodeCoupleSketch() {
  return (
    <svg
      className="dress-sketch"
      viewBox="0 0 280 230"
      fill="none"
      aria-hidden="true"
    >
      {/* Soft watercolor brushstroke washes behind the lower silhouettes */}
      <ellipse cx="102" cy="182" rx="44" ry="26" fill="rgba(93, 31, 40, 0.14)" />
      <ellipse cx="176" cy="184" rx="52" ry="28" fill="rgba(227, 145, 142, 0.34)" />
      <ellipse cx="144" cy="196" rx="68" ry="16" fill="rgba(200, 155, 75, 0.22)" />

      {/* Continuous-line editorial couple in sherwani & lehenga */}
      <g stroke="#43141b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {/* Groom head & safa/turban hint */}
        <circle cx="106" cy="48" r="14" />
        <path d="M93 43c4-7 22-8 27 1" />
        {/* Groom sherwani shoulders & coat */}
        <path d="M95 64l-18 14-8 48 16 4 6-36" />
        <path d="M117 64l14 14 4 38" />
        <path d="M89 72c12 10 22 10 28 0v72l-26-2V72Z" />
        <path d="M106 78v64" strokeDasharray="2 5" />
        {/* Groom trousers & shoes */}
        <path d="M92 144l-3 64M114 144l3 64" />
        <path d="M83 208h10M114 208h11" />

        {/* Bride head, maang tikka & flowing veil/dupatta */}
        <circle cx="170" cy="54" r="13" />
        <path d="M170 41v5" />
        <path d="M156 50c-6 18-10 44-4 72" />
        <path d="M183 48c16 14 26 48 22 92" />
        {/* Bride choli & flared lehenga skirt */}
        <path d="M158 70c8 7 16 7 24 0l4 24c-10 4-20 4-30 0l2-24Z" />
        <path d="M156 94c-18 32-24 68-22 104 26 8 56 8 78-2-4-38-12-72-26-102" />
        <path d="M154 114c12 24 22 52 24 84" opacity="0.5" />
        <path d="M172 110c10 24 18 52 20 82" opacity="0.5" />

        {/* Joined hands */}
        <path d="M135 116c6 4 12 4 18-2" />
      </g>
    </svg>
  );
}
