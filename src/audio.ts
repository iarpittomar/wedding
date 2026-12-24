import { content } from "./content";

/**
 * Audio controller supporting a custom MP3/audio file at content.audio.customTrackSrc
 * (default: /audio/wedding-song.m4a) with smooth fade-in/looping, plus a graceful
 * synthesized chime fallback if no audio file has been added yet.
 */
class AmbientAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private fadeTimer: number | null = null;
  private track: HTMLAudioElement | null = null;
  private customTrackFailed = false;
  private playing = false;
  private noteIndex = 0;

  private readonly scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

  private ensureContext(): AudioContext | null {
    if (this.ctx) {
      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      return this.ctx;
    }
    const AudioCtx =
      window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.ctx.destination);
      return this.ctx;
    } catch {
      return null;
    }
  }

  private ensureTrack(): HTMLAudioElement | null {
    if (this.customTrackFailed) return null;
    if (this.track) return this.track;

    const audio = new Audio(content.audio.customTrackSrc);
    audio.loop = true;
    audio.preload = "none";
    audio.volume = 0;
    audio.addEventListener("error", () => {
      this.customTrackFailed = true;
      if (this.playing) {
        this.clearFade();
        this.startSynthLoop();
      }
    });
    this.track = audio;
    return audio;
  }

  private clearFade() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeInTrack(audio: HTMLAudioElement) {
    this.clearFade();
    const target = Math.min(1, Math.max(0.05, content.audio.volume));
    audio.volume = 0.02;
    this.fadeTimer = window.setInterval(() => {
      if (!this.playing || audio.paused) {
        this.clearFade();
        return;
      }
      const next = Math.min(target, audio.volume + 0.04);
      audio.volume = next;
      if (next >= target) {
        this.clearFade();
      }
    }, 60);
  }

  private startSynthLoop() {
    if (this.loopTimer !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.scheduleNote();
    this.loopTimer = window.setInterval(() => {
      if (this.playing) this.scheduleNote();
    }, 1800);
  }

  private stopSynthLoop() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  public startAmbient() {
    if (this.playing) return;
    this.playing = true;

    const audio = this.ensureTrack();
    if (audio) {
      const playAttempt = audio.play();
      if (playAttempt && typeof playAttempt.then === "function") {
        playAttempt
          .then(() => {
            if (this.playing && !this.customTrackFailed) {
              this.stopSynthLoop();
              this.fadeInTrack(audio);
            }
          })
          .catch(() => {
            this.customTrackFailed = true;
            if (this.playing) {
              this.startSynthLoop();
            }
          });
      } else {
        this.fadeInTrack(audio);
      }
      return;
    }

    this.startSynthLoop();
  }

  public stopAmbient() {
    this.playing = false;
    this.clearFade();
    if (this.track && !this.track.paused) {
      this.track.pause();
    }
    this.stopSynthLoop();
  }

  public isPlaying() {
    return this.playing;
  }

  public toggleAmbient(): boolean {
    if (this.playing) {
      this.stopAmbient();
      return false;
    }
    this.startAmbient();
    return true;
  }

  private scheduleNote() {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const pattern = [0, 2, 4, 3, 5, 4, 2, 1];
    const freq = this.scale[pattern[this.noteIndex % pattern.length]];
    this.noteIndex += 1;

    const now = ctx.currentTime + 0.02;
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    sub.type = "triangle";
    sub.frequency.setValueAtTime(freq * 0.5, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc.connect(gain);
    sub.connect(gain);
    gain.connect(master);

    osc.start(now);
    sub.start(now);
    osc.stop(now + 2.5);
    sub.stop(now + 2.5);
  }

  public playOpenChime() {
    const ctx = this.ensureContext();
    const master = this.masterGain;
    if (!ctx || !master) return;

    const notes = [392.0, 493.88, 587.33, 783.99];
    const base = ctx.currentTime + 0.02;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = base + i * 0.11;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + 1.45);
    });
  }

  public playSlotSpin() {
    const ctx = this.ensureContext();
    const master = this.masterGain;
    if (!ctx || !master) return;

    const base = ctx.currentTime + 0.01;
    for (let i = 0; i < 8; i += 1) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = base + i * 0.12;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(420 + (i % 3) * 90, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.07, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + 0.08);
    }

    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = base + 1.15 + idx * 0.12;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.0);
      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + 1.05);
    });
  }

  public playSoftChime() {
    const ctx = this.ensureContext();
    const master = this.masterGain;
    if (!ctx || !master) return;

    const base = ctx.currentTime + 0.02;
    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = base + idx * 0.11;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.09, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.0);
      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + 1.05);
    });
  }
}

export const weddingAudio = new AmbientAudioController();
