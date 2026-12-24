import { useCallback, useEffect, useRef, useState } from "react";
import { weddingAudio } from "../audio";
import { content, type Lang } from "../content";

type ConfettiPiece = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  angle: number;
  spin: number;
  tilt: number;
  tiltSpeed: number;
  shape: "rect" | "circle";
  alpha: number;
};

const CONFETTI_COLORS = [
  "#e8c87a",
  "#d4af37",
  "#f7e7be",
  "#e8b4ae",
  "#8d2932",
  "#fffaf2",
];

export function ClosingSection({ lang }: { lang: Lang }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement>(null);
  const confettiRafRef = useRef<number | null>(null);
  const scratchingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const [scratching, setScratching] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const eyebrow = content.closing.eyebrow[lang];
  const scratchPrompt = content.closing.scratchPrompt[lang];
  const revealLabel = content.closing.revealAction[lang];
  const revealedCaption = content.closing.revealedCaption[lang];

  const paintCover = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    // Full-width pearlescent champagne & antique-gold shimmer foil
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, "#e8cb8e");
    grad.addColorStop(0.24, "#f6ebd4");
    grad.addColorStop(0.5, "#d4ae64");
    grad.addColorStop(0.76, "#f4e5c8");
    grad.addColorStop(1, "#c49645");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const glow = ctx.createRadialGradient(
      cx,
      cy,
      20,
      cx,
      cy,
      Math.max(rect.width, rect.height) * 0.52,
    );
    glow.addColorStop(0, "rgba(255, 253, 249, 0.36)");
    glow.addColorStop(1, "rgba(147, 104, 36, 0.14)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle shimmer speckle texture scaled cleanly to area
    const specks = Math.min(1600, Math.round((rect.width * rect.height) / 560));
    for (let i = 0; i < specks; i += 1) {
      const px = Math.random() * rect.width;
      const py = Math.random() * rect.height;
      const r = Math.random() * 1.5 + 0.35;
      ctx.fillStyle =
        i % 3 === 0 ? "rgba(255, 253, 249, 0.55)" : "rgba(128, 86, 26, 0.2)";
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle inner antique-gold border frame
    const inset = rect.width >= 640 ? 28 : 16;
    ctx.strokeStyle = "rgba(93, 31, 40, 0.22)";
    ctx.lineWidth = 1;
    ctx.strokeRect(
      inset,
      inset,
      rect.width - inset * 2,
      rect.height - inset * 2,
    );

    // Center eyebrow + hairline rules + balanced two-line scratch prompt
    ctx.fillStyle = "rgba(93, 31, 40, 0.78)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font =
      lang === "hi"
        ? '500 13px "Noto Sans Devanagari", sans-serif'
        : '500 12px "Outfit", -apple-system, sans-serif';
    ctx.fillText(lang === "hi" ? eyebrow : eyebrow.toUpperCase(), cx, cy - 58);

    ctx.strokeStyle = "rgba(93, 31, 40, 0.34)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 72, cy - 36);
    ctx.lineTo(cx + 72, cy - 36);
    ctx.moveTo(cx - 72, cy + 52);
    ctx.lineTo(cx + 72, cy + 52);
    ctx.stroke();

    const words = scratchPrompt.trim().split(/\s+/);
    const splitIndex = lang === "hi" ? Math.ceil(words.length / 2) + 1 : 3;
    const line1 =
      words.length > 2 ? words.slice(0, Math.min(splitIndex, words.length - 1)).join(" ") : scratchPrompt;
    const line2 =
      words.length > 2 ? words.slice(Math.min(splitIndex, words.length - 1)).join(" ") : "";

    ctx.fillStyle = "#43141b";
    ctx.font =
      lang === "hi"
        ? '500 26px "Tiro Devanagari Hindi", "Noto Serif Devanagari", serif'
        : 'italic 400 32px "Instrument Serif", Georgia, serif';

    if (line2) {
      const lineGap = lang === "hi" ? 36 : 34;
      ctx.fillText(line1, cx, cy - 8);
      ctx.fillText(line2, cx, cy - 8 + lineGap);
    } else {
      ctx.fillText(line1, cx, cy + 8);
    }
  }, [eyebrow, lang, scratchPrompt]);

  useEffect(() => {
    if (revealed) return;
    paintCover();

    function handleResize() {
      if (!scratchingRef.current && strokeCountRef.current === 0) {
        paintCover();
      }
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [paintCover, revealed]);

  const launchConfetti = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pieces: ConfettiPiece[] = [];
    const total = Math.min(110, Math.max(70, Math.round(rect.width / 8)));

    for (let i = 0; i < total; i += 1) {
      const origin = i % 3;
      const startX =
        origin === 0
          ? rect.width * 0.14
          : origin === 1
            ? rect.width * 0.86
            : rect.width * (0.28 + Math.random() * 0.44);
      const startY =
        origin === 2 ? rect.height * 0.12 : rect.height * 0.68;
      const speed = 5 + Math.random() * 7;
      const angleRad =
        origin === 0
          ? -Math.PI / 2 + 0.18 + Math.random() * 0.55
          : origin === 1
            ? -Math.PI / 2 - 0.18 - Math.random() * 0.55
            : -Math.PI / 2 + (Math.random() - 0.5) * 1.1;

      pieces.push({
        x: startX,
        y: startY,
        vx: Math.cos(angleRad) * speed,
        vy: Math.sin(angleRad) * speed - (origin === 2 ? 0.8 : 2.2),
        width: 6 + Math.random() * 6,
        height: 4 + Math.random() * 5,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.22,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: 0.08 + Math.random() * 0.14,
        shape: i % 5 === 0 ? "circle" : "rect",
        alpha: 1,
      });
    }

    if (confettiRafRef.current !== null) {
      window.cancelAnimationFrame(confettiRafRef.current);
    }

    const startTime = performance.now();
    const duration = 3400;

    function tick(now: number) {
      if (!ctx) return;
      const elapsed = now - startTime;
      const fadeProgress = Math.max(0, (elapsed - 1900) / (duration - 1900));

      ctx.clearRect(0, 0, rect.width, rect.height);

      let alive = 0;
      for (const p of pieces) {
        p.vy += 0.16; // gentle gravity
        p.vx *= 0.99; // light air drag
        p.x += p.vx + Math.sin(p.tilt) * 0.45;
        p.y += p.vy;
        p.angle += p.spin;
        p.tilt += p.tiltSpeed;
        p.alpha = Math.max(0, 1 - fadeProgress);

        if (p.alpha <= 0.01 || p.y > rect.height + 24) continue;
        alive += 1;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;

        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.width * 0.36, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const flutter = 0.3 + Math.abs(Math.cos(p.tilt)) * 0.7;
          ctx.fillRect(
            -p.width / 2,
            (-p.height * flutter) / 2,
            p.width,
            p.height * flutter,
          );
        }

        ctx.restore();
      }

      if (alive > 0 && elapsed < duration) {
        confettiRafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
        confettiRafRef.current = null;
      }
    }

    confettiRafRef.current = window.requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => {
      if (confettiRafRef.current !== null) {
        window.cancelAnimationFrame(confettiRafRef.current);
      }
    };
  }, []);

  const checkProgress = useCallback(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    const step = 32;

    for (let i = 3; i < data.length; i += 4 * step) {
      total += 1;
      if (data[i] < 120) cleared += 1;
    }

    if (total > 0 && cleared / total >= 0.38) {
      setRevealed(true);
      setScratching(false);
      weddingAudio.playSoftChime();
      launchConfetti();
    }
  }, [launchConfetti, revealed]);

  function getLocalPoint(event: React.PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  }

  function eraseStroke(
    from: { x: number; y: number },
    to: { x: number; y: number },
  ) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 68;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(to.x, to.y, 34, 0, Math.PI * 2);
    ctx.fill();
  }

  function handlePointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    if (revealed) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    scratchingRef.current = true;
    setScratching(true);
    const point = getLocalPoint(event);
    lastPointRef.current = point;
    eraseStroke(point, point);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!scratchingRef.current || revealed) return;
    const point = getLocalPoint(event);
    const prev = lastPointRef.current ?? point;
    eraseStroke(prev, point);
    lastPointRef.current = point;
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 10 === 0) {
      checkProgress();
    }
  }

  function handlePointerEnd() {
    if (!scratchingRef.current) return;
    scratchingRef.current = false;
    lastPointRef.current = null;
    setScratching(false);
    checkProgress();
  }

  function handleManualReveal() {
    if (revealed) return;
    setRevealed(true);
    weddingAudio.playSoftChime();
    launchConfetti();
  }

  const stageClass = [
    "celebration-cover",
    "closing-scratch",
    scratching ? "is-scratching" : "",
    revealed ? "is-clear" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id="closing" className="screen screen--maroon closing-full">
      <div className={stageClass}>
        <div className="closing-scratch__backdrop" aria-hidden="true" />
        <img
          className="celebration-cover__image closing-scratch__image"
          src="/art/coverBig.jpg"
          alt={
            lang === "hi"
              ? "बलुआ पत्थर के मेहराब के नीचे सफेद कबूतरों संग हाथ थामे दिलिक्षा और अर्पित"
              : "Diliksha and Arpit standing hand in hand beneath a sandstone arch with white doves"
          }
          loading="lazy"
        />
        <div className="celebration-cover__scrim" aria-hidden="true" />

        <div className="celebration-cover__content" aria-hidden={!revealed}>
          <p className="celebration-cover__eyebrow">{eyebrow}</p>
          <h2 className="celebration-cover__title">{revealedCaption}</h2>
          <p className="celebration-cover__body">
            {content.closing.subtitle[lang]}
          </p>
          <span className="celebration-cover__rule" aria-hidden="true" />
          <p className="closing-full__couple">
            {lang === "hi" ? "जयपुर में मिलते हैं" : "See you in Jaipur"}
          </p>
          <p className="closing-full__date">
            {lang === "hi"
              ? `१३ एवं १४ ${content.date.fullUpper.hi}`
              : `13th, 14th ${content.date.fullUpper.en}`}
          </p>
        </div>

        {/* Full-width interactive scratch-off foil layer */}
        <canvas
          ref={canvasRef}
          className="celebration-cover__canvas"
          aria-label={scratchPrompt}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        />

        {/* Celebratory confetti burst overlay rendered after reveal */}
        <canvas
          ref={confettiCanvasRef}
          className="closing-confetti"
          aria-hidden="true"
        />

        {!revealed ? (
          <button
            type="button"
            className="celebration-cover__reveal-btn"
            onClick={handleManualReveal}
          >
            {revealLabel}
          </button>
        ) : null}
      </div>

      <footer className="site-footer site-footer--dark">
        <span>{content.closing.credit[lang]}</span>
        <a
          href="#top"
          className="back-to-top"
          aria-label={content.closing.backToTop[lang]}
          title={content.closing.backToTop[lang]}
        >
          ↑
        </a>
      </footer>
    </section>
  );
}
