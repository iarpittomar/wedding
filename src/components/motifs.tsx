import type { CSSProperties } from "react";

type MotifProps = {
  className?: string;
};

export function Diya({ className }: MotifProps) {
  return (
    <svg className={className} viewBox="0 0 80 88" aria-hidden="true">
      <path
        d="M40 3c1.2 10 12 20 12 34a12 12 0 0 1-24 0C28 23 38.8 13 40 3z"
        fill="#E39B2B"
      />
      <path
        d="M40 16c.6 6 6.2 11 6.2 18.2a6.2 6.2 0 0 1-12.4 0C33.8 27 39.4 22 40 16z"
        fill="#F8E7B8"
      />
      <path d="M40 46v6" stroke="#2A1814" strokeWidth="1.2" />
      <path
        d="M7 58c2 14 14 20 33 19 20 1 32-5 34-19-8 5-20 8-34 8S15 63 7 58z"
        fill="#6E1E2A"
      />
      <path
        d="M4 56c16 9 56 9 73-3"
        fill="none"
        stroke="#C4A35A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M22 57c4-6 10-9 18-9s14 3 18 9"
        fill="none"
        stroke="#C4A35A"
        strokeWidth="0.8"
        opacity="0.8"
      />
    </svg>
  );
}

export function Mandala({ className }: MotifProps) {
  const dots = Array.from({ length: 32 }, (_, index) => {
    const angle = (index / 32) * Math.PI * 2 - Math.PI / 2;
    return {
      cx: 100 + Math.cos(angle) * 90,
      cy: 100 + Math.sin(angle) * 90,
      r: index % 2 === 0 ? 1.15 : 0.7,
    };
  });

  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" strokeWidth="0.35" />
      <circle cx="100" cy="100" r="63" fill="none" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="41" fill="none" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="15" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="100" cy="100" r="2.4" fill="currentColor" />
      {Array.from({ length: 16 }, (_, index) => (
        <ellipse
          key={`outer-${index}`}
          cx="100"
          cy="73"
          rx="5.5"
          ry="15"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.55"
          transform={`rotate(${index * 22.5} 100 100)`}
        />
      ))}
      {Array.from({ length: 8 }, (_, index) => (
        <ellipse
          key={`inner-${index}`}
          cx="100"
          cy="51"
          rx="3.4"
          ry="9"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.45"
          transform={`rotate(${index * 45 + 22.5} 100 100)`}
        />
      ))}
      {dots.map((dot, index) => (
        <circle key={`dot-${index}`} cx={dot.cx} cy={dot.cy} r={dot.r} fill="currentColor" />
      ))}
    </svg>
  );
}

export function Paisley({ className }: MotifProps) {
  return (
    <svg className={className} viewBox="0 0 90 150" aria-hidden="true">
      <path
        d="M46 6c18 6 32 24 32 46 0 28-12 50-26 68-8 10-16 22-24 18-12-6-14-28-8-48 4-16 2-24-4-34C8 42 12 22 26 12c6-4 14-8 20-6z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path
        d="M46 22c12 6 20 18 20 32 0 18-8 34-16 46-4 6-8 12-12 9-6-4-6-16-2-28 3-10 1-16-3-22-6-10-4-20 4-26 3-2 6-4 9-3z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      <path
        d="M44 38c6 8 8 16 4 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      <circle cx="42" cy="70" r="2.2" fill="currentColor" />
      <circle cx="40" cy="86" r="1.3" fill="none" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="38" cy="100" r="1" fill="currentColor" />
      <path
        d="M34 112c4 4 10 6 14 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Flourish({ className }: MotifProps) {
  return (
    <svg className={className} viewBox="0 0 180 18" aria-hidden="true">
      <path d="M2 9h62" stroke="currentColor" strokeWidth="0.8" />
      <path d="M116 9h62" stroke="currentColor" strokeWidth="0.8" />
      <path
        d="M72 9c4-6 8-6 12 0 4 6 8 6 12 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <circle cx="90" cy="9" r="2" fill="currentColor" />
    </svg>
  );
}

function Marigold() {
  return (
    <g transform="translate(24 52)">
      {Array.from({ length: 10 }, (_, index) => (
        <ellipse
          key={index}
          rx="4.4"
          ry="12"
          cy="-7"
          transform={`rotate(${index * 36})`}
          fill="#E39B2B"
        />
      ))}
      <circle r="5" fill="#6E1E2A" />
      <circle r="2.3" fill="#C4A35A" />
    </g>
  );
}

function MangoLeaf() {
  return (
    <g transform="translate(24 34)">
      <path d="M0 0c8 8 11 20 0 38C-11 20-8 8 0 0z" fill="#3E6B4F" />
      <path d="M0 5v28" stroke="#F7F1E6" strokeWidth="0.7" opacity="0.7" />
    </g>
  );
}

function ToranDrop({ index }: { index: number }) {
  const flower = index % 2 === 0;
  return (
    <svg
      className={index % 3 === 0 ? "toran__drop toran__drop--tall" : "toran__drop"}
      viewBox="0 0 48 100"
      aria-hidden="true"
    >
      <circle cx="24" cy="5" r="2.1" fill="currentColor" />
      <path d={flower ? "M24 7v24" : "M24 7v16"} stroke="currentColor" strokeWidth="0.9" />
      {flower ? <Marigold /> : <MangoLeaf />}
    </svg>
  );
}

export function Toran({ className }: MotifProps) {
  return (
    <div className={className ? `toran ${className}` : "toran"} aria-hidden="true">
      <svg className="toran__cord" viewBox="0 0 1200 28" preserveAspectRatio="none">
        <path
          d="M0 8c80 14 160 14 240 0s160-14 240 0 160 14 240 0 160-14 240 0 160 14 240 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="toran__row">
        {Array.from({ length: 14 }, (_, index) => (
          <ToranDrop key={index} index={index} />
        ))}
      </div>
    </div>
  );
}

const PETALS = [
  { left: "5%", delay: "-2s", duration: "17s", size: "0.95rem", drift: "28px" },
  { left: "14%", delay: "-9s", duration: "20s", size: "0.7rem", drift: "-20px" },
  { left: "78%", delay: "-4s", duration: "16s", size: "1.05rem", drift: "-26px" },
  { left: "88%", delay: "-12s", duration: "22s", size: "0.72rem", drift: "18px" },
  { left: "68%", delay: "-6s", duration: "19s", size: "0.62rem", drift: "22px" },
];

export function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {PETALS.map((petal, index) => (
        <svg
          key={index}
          className="petal"
          viewBox="0 0 24 40"
          style={
            {
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              width: petal.size,
              "--drift": petal.drift,
            } as CSSProperties
          }
        >
          <path d="M12 1c7 8 10 18 0 38C2 19 5 9 12 1z" fill="currentColor" />
          <path d="M12 7c.2 8 .2 18 0 28" stroke="#6E1E2A" strokeWidth="0.6" opacity="0.35" />
        </svg>
      ))}
    </div>
  );
}
