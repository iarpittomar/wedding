import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { content } from "../content";
import { hasRevealedNote, rememberNoteRevealed } from "../invitationSession";
import { useInView } from "../useInView";

const REVEAL_THRESHOLD = 0.48;
const MEASURE_INTERVAL_MS = 90;

type Point = {
  x: number;
  y: number;
};

export function ScratchNote() {
  const { note } = content;
  const { ref: sectionRef, inView } = useInView<HTMLElement>();
  const [initiallyRevealed] = useState(() => hasRevealedNote());
  const [revealed, setRevealed] = useState(initiallyRevealed);
  const [announced, setAnnounced] = useState(false);

  const surfaceRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<Point | null>(null);
  const lastMeasureRef = useRef(0);
  const sizeRef = useRef({ width: 0, height: 0 });
  const revealedRef = useRef(revealed);

  useEffect(() => {
    revealedRef.current = revealed;
  }, [revealed]);

  const completeReveal = useCallback((moveFocus: boolean) => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    drawingRef.current = false;
    lastPointRef.current = null;
    rememberNoteRevealed();
    setRevealed(true);
    setAnnounced(true);
    if (moveFocus) {
      requestAnimationFrame(() => {
        bodyRef.current?.focus({ preventScroll: true });
      });
    }
  }, []);

  useEffect(() => {
    if (initiallyRevealed || revealed) return;
    const surface = surfaceRef.current;
    const canvas = canvasRef.current;
    if (!surface || !canvas) return;

    function syncCanvas() {
      if (revealedRef.current || !surface || !canvas) return;
      const rect = surface.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      if (width < 2 || height < 2) return;
      if (
        Math.abs(width - sizeRef.current.width) <= 2 &&
        Math.abs(height - sizeRef.current.height) <= 2
      ) {
        return;
      }
      sizeRef.current = { width, height };
      paintGoldFoil(canvas, width, height);
    }

    syncCanvas();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncCanvas);
      return () => window.removeEventListener("resize", syncCanvas);
    }

    const observer = new ResizeObserver(syncCanvas);
    observer.observe(surface);
    return () => observer.disconnect();
  }, [initiallyRevealed, revealed]);

  function getPoint(event: PointerEvent<HTMLCanvasElement>): Point | null {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  }

  function scratchTo(point: Point) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = getFoilContext(canvas);
    if (!ctx) return;

    const width = sizeRef.current.width || canvas.clientWidth;
    const radius = Math.max(22, Math.min(34, width * 0.055));
    const prev = lastPointRef.current ?? point;

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = radius * 2;
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    lastPointRef.current = point;
  }

  function checkCleared(force = false) {
    if (revealedRef.current) return;
    const now = performance.now();
    if (!force && now - lastMeasureRef.current < MEASURE_INTERVAL_MS) return;
    lastMeasureRef.current = now;

    const canvas = canvasRef.current;
    if (!canvas) return;
    if (measureClearedRatio(canvas) >= REVEAL_THRESHOLD) {
      completeReveal(false);
    }
  }

  function onPointerDown(event: PointerEvent<HTMLCanvasElement>) {
    if (revealedRef.current || event.button > 0) return;
    const point = getPoint(event);
    if (!point) return;
    drawingRef.current = true;
    lastPointRef.current = point;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* Synthetic or cancelled pointers may not support capture. */
    }
    scratchTo(point);
    checkCleared(false);
  }

  function onPointerMove(event: PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current || revealedRef.current) return;
    const point = getPoint(event);
    if (!point) return;
    scratchTo(point);
    checkCleared(false);
  }

  function onPointerUp(event: PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      /* Ignore release errors when pointer capture already ended. */
    }
    checkCleared(true);
  }

  return (
    <section
      ref={sectionRef}
      className={inView ? "scratch-section is-in" : "scratch-section"}
      aria-labelledby="scratch-note-title"
    >
      <div className={revealed ? "scratch-card is-revealed" : "scratch-card"}>
        <div className="scratch-card__head">
          <h2 id="scratch-note-title" className="scratch-card__prompt">
            {note.prompt}
          </h2>
          {!revealed ? <p className="scratch-card__hint">{note.hint}</p> : null}
        </div>

        <div ref={surfaceRef} className="scratch-card__surface">
          <div
            ref={bodyRef}
            className="scratch-card__body"
            tabIndex={-1}
            aria-hidden={!revealed}
          >
            <p className="scratch-card__message">{note.message}</p>
            <p className="scratch-card__signoff">{note.signOff}</p>
          </div>

          {!initiallyRevealed ? (
            <canvas
              ref={canvasRef}
              className={revealed ? "scratch-card__foil is-revealed" : "scratch-card__foil"}
              aria-hidden="true"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
            />
          ) : null}
        </div>

        {!revealed ? (
          <div className="scratch-card__actions">
            <button
              type="button"
              className="submit submit--quiet scratch-card__button"
              onClick={() => completeReveal(true)}
            >
              {note.revealButton}
            </button>
          </div>
        ) : null}

        <p className="sr-only" role="status">
          {announced ? `${note.message} ${note.signOff}` : ""}
        </p>
      </div>
    </section>
  );
}

function getFoilContext(canvas: HTMLCanvasElement) {
  return canvas.getContext("2d", { willReadFrequently: true });
}

function paintGoldFoil(canvas: HTMLCanvasElement, width: number, height: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));

  const ctx = getFoilContext(canvas);
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#d7b96d");
  gradient.addColorStop(0.28, "#ead392");
  gradient.addColorStop(0.54, "#c4a35a");
  gradient.addColorStop(0.78, "#e3c77a");
  gradient.addColorStop(1, "#b18d3d");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Subtle diagonal metallic sheen bands.
  ctx.save();
  for (let x = -height; x < width + height; x += 26) {
    ctx.strokeStyle =
      Math.floor(x / 26) % 2 === 0 ? "rgba(255, 250, 243, 0.14)" : "rgba(140, 110, 47, 0.08)";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height * 0.6, height);
    ctx.stroke();
  }
  ctx.restore();

  // Fine foil grain.
  ctx.save();
  const grainCount = Math.min(1800, Math.round((width * height) / 48));
  for (let i = 0; i < grainCount; i += 1) {
    const gx = ((i * 73) % 997) / 997 * width;
    const gy = ((i * 137) % 991) / 991 * height;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255, 250, 243, 0.18)" : "rgba(76, 18, 28, 0.06)";
    ctx.fillRect(gx, gy, 1.4, 1.4);
  }
  ctx.restore();

  // Inner embossed gold border.
  const inset = 8;
  if (width > inset * 4 && height > inset * 4) {
    ctx.strokeStyle = "rgba(140, 110, 47, 0.55)";
    ctx.lineWidth = 1;
    ctx.strokeRect(inset + 0.5, inset + 0.5, width - inset * 2 - 1, height - inset * 2 - 1);

    ctx.strokeStyle = "rgba(255, 250, 243, 0.42)";
    ctx.strokeRect(inset + 3.5, inset + 3.5, width - inset * 2 - 7, height - inset * 2 - 7);
  }
}

function measureClearedRatio(canvas: HTMLCanvasElement): number {
  const ctx = getFoilContext(canvas);
  if (!ctx || canvas.width === 0 || canvas.height === 0) return 0;

  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const stride = 16 * 4;
  let cleared = 0;
  let sampled = 0;

  for (let i = 3; i < data.length; i += stride) {
    sampled += 1;
    if (data[i] < 128) cleared += 1;
  }

  return sampled === 0 ? 0 : cleared / sampled;
}
