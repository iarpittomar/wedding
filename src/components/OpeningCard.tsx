import { useEffect, useRef, useState, type AnimationEvent } from "react";
import { content } from "../content";
import { rememberOpened } from "../invitationSession";

type OpeningCardProps = {
  onStart: () => void;
  onDone: () => void;
};

const OPEN_FALLBACK_MS = 3200;

export function OpeningCard({ onStart, onDone }: OpeningCardProps) {
  const [opening, setOpening] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const finished = useRef(false);
  const started = useRef(false);
  const onDoneRef = useRef(onDone);
  const { bride, groom, joining, monogram } = content.couple;

  useEffect(() => {
    onDoneRef.current = onDone;
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function complete() {
    if (finished.current) return;
    finished.current = true;
    onDoneRef.current();
  }

  useEffect(() => {
    if (!opening) return;
    const id = window.setTimeout(() => {
      if (finished.current) return;
      finished.current = true;
      onDoneRef.current();
    }, OPEN_FALLBACK_MS);
    return () => window.clearTimeout(id);
  }, [opening]);

  function openEnvelope() {
    if (started.current) return;
    started.current = true;
    rememberOpened();
    onStart();
    if (reduceMotion) {
      complete();
      return;
    }
    if (soundOn) playOpenCue();
    setOpening(true);
  }

  function finish(event: AnimationEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.animationName !== "opening-fade") return;
    complete();
  }

  return (
    <div className={opening ? "opening is-opening" : "opening"} onAnimationEnd={finish}>
      <div
        className="opening__panel"
        role="dialog"
        aria-modal="true"
        aria-label={`Invitation for ${bride.full} and ${groom.full}`}
      >
        <p className="opening__blessing" lang="hi">
          {content.opening.blessing}
        </p>
        <p className="opening__line">{content.opening.line}</p>
        <div className="envelope">
          <div className="envelope__body" aria-hidden="true">
            <div className="envelope__letter">
              <p className="envelope__monogram">
                <span>{monogram[0]}</span>
                <span className="envelope__amp">{joining}</span>
                <span>{monogram[1]}</span>
              </p>
            </div>
            <div className="envelope__lip" />
          </div>
          <div className="envelope__flap" aria-hidden="true">
            <span className="envelope__flap-face envelope__flap-face--front" />
            <span className="envelope__flap-face envelope__flap-face--back" />
          </div>
          <button
            type="button"
            className="envelope__seal"
            aria-label={content.opening.seal}
            onClick={openEnvelope}
            autoFocus
          >
            <span className="envelope__wax" />
            <span className="envelope__seal-half envelope__seal-half--left" />
            <span className="envelope__seal-half envelope__seal-half--right" />
            <span className="envelope__seal-type">
              <span>{monogram[0]}</span>
              <span className="envelope__seal-amp">{joining}</span>
              <span>{monogram[1]}</span>
            </span>
          </button>
          {reduceMotion ? null : (
            <button
              type="button"
              className="envelope__sound"
              aria-pressed={soundOn}
              onClick={() => setSoundOn((on) => !on)}
            >
              {soundOn ? content.opening.soundOn : content.opening.soundOff}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function playOpenCue() {
  const ctor =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!ctor) return;

  let ctx: AudioContext;
  try {
    ctx = new ctor();
  } catch {
    return;
  }

  try {
    void ctx.resume();
    const start = ctx.currentTime + 0.02;
    playRustle(ctx, start);
    playChime(ctx, start + 0.34);
  } catch {
    void ctx.close();
    return;
  }

  window.setTimeout(() => {
    void ctx.close();
  }, 2400);
}

function playRustle(ctx: AudioContext, time: number) {
  const duration = 0.34;
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    const progress = i / length;
    const envelope = Math.sin(Math.PI * progress);
    const crackle = Math.random() < 0.18 ? 1 : 0.22;
    data[i] = (Math.random() * 2 - 1) * envelope * crackle;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 700;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.2, time + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start(time);
  source.stop(time + duration + 0.02);
}

function playChime(ctx: AudioContext, time: number) {
  const partials = [
    { freq: 784, level: 0.045, delay: 0 },
    { freq: 1174.66, level: 0.026, delay: 0.08 },
    { freq: 1568, level: 0.014, delay: 0.16 },
  ];

  for (const partial of partials) {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    const start = time + partial.delay;
    osc.frequency.setValueAtTime(partial.freq, start);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(partial.level, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 1.25);
  }
}
