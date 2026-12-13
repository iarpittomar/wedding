import type { IllustrationId } from "../content";

export function GalleryPlate({ id }: { id: IllustrationId }) {
  switch (id) {
    case "mehndi":
      return <MehndiPlate />;
    case "palace":
      return <PalacePlate />;
    case "diya":
      return <DiyaPlate />;
    case "jaimala":
      return <JaimalaPlate />;
    case "marigold":
      return <MarigoldPlate />;
  }
}

function PlateFrame() {
  return (
    <rect
      x="14"
      y="14"
      width="272"
      height="352"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
    />
  );
}

function Bloom({
  cx,
  cy,
  r = 7,
  fill = "#E39B2B",
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
}) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {Array.from({ length: 8 }, (_, index) => (
        <ellipse
          key={index}
          rx={r * 0.42}
          ry={r}
          cy={-r * 0.35}
          transform={`rotate(${index * 45})`}
          fill={fill}
        />
      ))}
      <circle r={r * 0.38} fill="#6E1E2A" />
      <circle r={r * 0.16} fill="#C4A35A" />
    </g>
  );
}

function MehndiPlate() {
  return (
    <svg className="plate" viewBox="0 0 300 380" aria-hidden="true">
      <PlateFrame />
      <g fill="#FBF7F0" stroke="#6E1E2A" strokeWidth="1.35" strokeLinejoin="round">
        <path d="M120 190c-24 6-40 28-38 48 2 16 16 26 30 20 14-6 22-24 20-44-1-8-6-18-12-24z" />
        <path d="M122 178h78c16 10 26 40 22 78-4 34-22 54-46 58-30 4-60-10-72-40-12-32-8-72 18-96z" />
        <rect x="118" y="62" width="20" height="136" rx="10" />
        <rect x="142" y="44" width="22" height="154" rx="11" />
        <rect x="168" y="56" width="20" height="142" rx="10" />
        <rect x="192" y="78" width="18" height="118" rx="9" />
      </g>
      <g fill="none" stroke="#6E1E2A" strokeWidth="0.8">
        <circle cx="162" cy="236" r="22" />
        <circle cx="162" cy="236" r="11" />
        {Array.from({ length: 8 }, (_, index) => (
          <ellipse
            key={index}
            cx="162"
            cy="224"
            rx="2.6"
            ry="7"
            transform={`rotate(${index * 45} 162 236)`}
          />
        ))}
        <path d="M128 86c2 28 2 58 0 92M153 64c2 34 2 70 0 112M178 78c1 30 1 64 0 100M201 98c1 24 1 50 0 78" />
        <path d="M132 268c12 10 22 10 30 0M168 270c10 8 20 8 28 0" />
        <path d="M136 300c16 8 36 8 54 0" stroke="#C4A35A" />
        <path d="M142 310c12 5 26 5 40 0" />
      </g>
      <circle cx="162" cy="236" r="3.2" fill="#E39B2B" />
      {[
        [128, 96],
        [128, 124],
        [153, 74],
        [153, 108],
        [178, 88],
        [178, 120],
        [201, 108],
        [201, 136],
        [92, 230],
        [86, 248],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.7" fill="#E39B2B" />
      ))}
    </svg>
  );
}

function PalacePlate() {
  return (
    <svg className="plate" viewBox="0 0 300 380" aria-hidden="true">
      <PlateFrame />
      <path d="M46 292h208" stroke="#C4A35A" strokeWidth="1.2" />
      <path d="M62 308h176M78 322h144" stroke="currentColor" strokeWidth="0.8" />
      <g fill="#FBF6EC" stroke="#6E1E2A" strokeWidth="1.15">
        <rect x="58" y="168" width="28" height="124" />
        <rect x="214" y="168" width="28" height="124" />
        <path d="M72 168c0-22 14-36 14-36s14 14 14 36" />
        <path d="M214 168c0-22 14-36 14-36s14 14 14 36" />
        <path d="M98 292V196a52 52 0 0 1 104 0v96" />
        <path d="M150 96c26 0 42 20 42 40h-84c0-20 16-40 42-40z" />
      </g>
      <path d="M118 292V206a32 32 0 0 1 64 0v86" fill="#6E1E2A" />
      <circle cx="150" cy="92" r="3.2" fill="#C4A35A" />
      <path d="M146 78v10" stroke="#C4A35A" strokeWidth="1" />
      <g fill="#C4A35A">
        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 3 }, (_, column) => (
            <circle
              key={`${row}-${column}`}
              cx={138 + column * 12}
              cy={214 + row * 14}
              r="1.15"
            />
          )),
        )}
      </g>
      <path
        d="M86 188c22 10 106 10 128 0"
        fill="none"
        stroke="#E39B2B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Bloom cx={72} cy={154} r={6} />
      <Bloom cx={228} cy={154} r={6} />
    </svg>
  );
}

function Lamp({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0-34c1 8 8 14 8 24a8 8 0 0 1-16 0c0-10 7-16 8-24z" fill="#E39B2B" />
      <path d="M0-26c.4 4 4 7 4 12a4 4 0 0 1-8 0c0-5 3.6-8 4-12z" fill="#F8E7B8" />
      <path
        d="M-22-2c1.4 10 10 14 22 13 13 1 21-3 23-13-6 4-14 6-23 6s-17-2-22-6z"
        fill="#6E1E2A"
      />
      <path
        d="M-24-4c11 6 37 6 48-2"
        fill="none"
        stroke="#C4A35A"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </g>
  );
}

function DiyaPlate() {
  const lamps = [58, 108, 158, 208, 252];
  return (
    <svg className="plate" viewBox="0 0 300 380" aria-hidden="true">
      <PlateFrame />
      <path d="M36 246h228" stroke="#C4A35A" strokeWidth="1" />
      <path d="M48 268h204M64 288h172" stroke="currentColor" strokeWidth="0.7" />
      {lamps.map((x, index) => (
        <Lamp key={x} x={x} y={index % 2 === 0 ? 214 : 206} />
      ))}
      <g fill="#E39B2B" opacity="0.85">
        <circle cx="46" cy="300" r="2" />
        <circle cx="150" cy="312" r="1.6" />
        <circle cx="248" cy="298" r="2" />
      </g>
    </svg>
  );
}

function Varmala({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <path
        d={`M${cx - 62} ${cy + 10}c22 74 102 74 124 0`}
        fill="none"
        stroke="#C4A35A"
        strokeWidth="1.3"
      />
      {Array.from({ length: 12 }, (_, index) => {
        const t = index / 11;
        const angle = Math.PI * (0.1 + t * 0.8);
        return (
          <Bloom
            key={index}
            cx={cx + Math.cos(angle) * 66}
            cy={cy + Math.sin(angle) * 86}
            r={index % 3 === 1 ? 8 : 6.4}
            fill={index % 2 === 0 ? "#E39B2B" : "#C4A35A"}
          />
        );
      })}
    </g>
  );
}

function JaimalaPlate() {
  return (
    <svg className="plate" viewBox="0 0 300 380" aria-hidden="true">
      <PlateFrame />
      <Varmala cx={108} cy={118} />
      <Varmala cx={192} cy={136} />
      <circle cx="150" cy="186" r="5" fill="none" stroke="#6E1E2A" strokeWidth="1" />
      <circle cx="150" cy="186" r="1.6" fill="#6E1E2A" />
    </svg>
  );
}

function MarigoldPlate() {
  const blooms = Array.from({ length: 8 }, (_, index) => {
    const t = index / 7;
    return {
      x: 42 + t * 216,
      y: 168 + Math.sin(t * Math.PI) * 36,
    };
  });

  return (
    <svg className="plate" viewBox="0 0 300 380" aria-hidden="true">
      <PlateFrame />
      <path
        d="M36 150c40 28 188 28 228 0"
        fill="none"
        stroke="#C4A35A"
        strokeWidth="1.2"
      />
      {blooms.map((bloom, index) => (
        <g key={bloom.x}>
          <path
            d={`M${bloom.x} 150c6 8 8 16 0 ${bloom.y - 158}`}
            fill="none"
            stroke="#3E6B4F"
            strokeWidth="0.8"
          />
          <Bloom cx={bloom.x} cy={bloom.y} r={index % 2 ? 8 : 6.5} />
        </g>
      ))}
      <path
        d="M78 286c24-16 48-16 72 0s48 16 72 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
}
