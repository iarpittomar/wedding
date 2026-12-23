import { useCallback, useEffect, useRef, useState } from "react";
import { weddingAudio } from "../audio";
import { content, type Lang } from "../content";

export function ClosingSection({ lang }: { lang: Lang }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

    // Center eyebrow + hairline rules + SCRATCH TO REVEAL prompt
    ctx.fillStyle = "rgba(93, 31, 40, 0.78)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '500 12px "Outfit", -apple-system, sans-serif';
    ctx.fillText(eyebrow.toUpperCase(), cx, cy - 38);

    ctx.strokeStyle = "rgba(93, 31, 40, 0.34)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 72, cy - 16);
    ctx.lineTo(cx + 72, cy - 16);
    ctx.moveTo(cx - 72, cy + 24);
    ctx.lineTo(cx + 72, cy + 24);
    ctx.stroke();

    ctx.fillStyle = "#43141b";
    ctx.font = 'italic 400 32px "Instrument Serif", Georgia, serif';
    ctx.fillText(scratchPrompt, cx, cy + 5);
  }, [eyebrow, scratchPrompt]);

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
    }
  }, [revealed]);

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
          alt="Diliksha and Arpit standing hand in hand beneath a sandstone arch with white doves"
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
          <p className="closing-full__couple">See you in Jaipur</p>
          <p className="closing-full__date">
            13th, 14th {content.date.fullUpper[lang]}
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
