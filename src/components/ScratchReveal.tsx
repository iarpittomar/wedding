import { useCallback, useEffect, useRef, useState } from "react";
import { weddingAudio } from "../audio";
import { ScallopedOvalFrame } from "./ornaments";

type ScratchRevealProps = {
  imageSrc: string;
  imageAlt: string;
  prompt: string;
  revealLabel: string;
  revealedCaption: string;
};

export function ScratchReveal({
  imageSrc,
  imageAlt,
  prompt,
  revealLabel,
  revealedCaption,
}: ScratchRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratchingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const [scratching, setScratching] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const paintCover = useCallback((text: string) => {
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

    // Pearlescent champagne & rose-gold frosted foil gradient
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, "#ebd29b");
    grad.addColorStop(0.28, "#f5e8ce");
    grad.addColorStop(0.55, "#d8b46d");
    grad.addColorStop(0.8, "#f2e1c1");
    grad.addColorStop(1, "#c89b4b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle shimmer speckle texture
    for (let i = 0; i < 480; i += 1) {
      const px = Math.random() * rect.width;
      const py = Math.random() * rect.height;
      const r = Math.random() * 1.4 + 0.3;
      ctx.fillStyle =
        i % 3 === 0 ? "rgba(255, 253, 249, 0.5)" : "rgba(147, 104, 36, 0.22)";
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center diamond hairline & prompt copy
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    ctx.strokeStyle = "rgba(93, 31, 40, 0.32)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 48, cy - 22);
    ctx.lineTo(cx + 48, cy - 22);
    ctx.moveTo(cx - 48, cy + 22);
    ctx.lineTo(cx + 48, cy + 22);
    ctx.stroke();

    ctx.fillStyle = "#5d1f28";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '600 12px "Outfit", -apple-system, sans-serif';
    ctx.fillText(text.toUpperCase(), cx, cy);
  }, []);

  useEffect(() => {
    if (revealed) return;
    paintCover(prompt);
  }, [paintCover, prompt, revealed]);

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
    const step = 16; // sample every 16th pixel for speed

    for (let i = 3; i < data.length; i += 4 * step) {
      total += 1;
      if (data[i] < 120) cleared += 1;
    }

    if (total > 0 && cleared / total >= 0.42) {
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

  function eraseStroke(from: { x: number; y: number }, to: { x: number; y: number }) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 42;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    // Extra soft outer stamp
    ctx.beginPath();
    ctx.arc(to.x, to.y, 21, 0, Math.PI * 2);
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
    if (strokeCountRef.current % 12 === 0) {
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

  const wrapClass = [
    "scratch-frame",
    scratching ? "is-scratching" : "",
    revealed ? "is-clear" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="scratch-block">
      <div className={wrapClass}>
        <ScallopedOvalFrame />
        <div className="scratch-frame__viewport">
          <img
            className="scratch-frame__image"
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
          />
          <canvas
            ref={canvasRef}
            className="scratch-frame__canvas"
            aria-label={prompt}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
          />
        </div>
      </div>

      {revealed ? (
        <p className="scratch-caption" role="status">
          {revealedCaption}
        </p>
      ) : (
        <button
          type="button"
          className="scratch-reveal-btn"
          onClick={handleManualReveal}
        >
          {revealLabel}
        </button>
      )}
    </div>
  );
}
