/**
 * Synthesized Sound Effects via Web Audio API
 * Provides tactile audio feedback for keyboard input, errors, bulls/cows, and victory.
 */

class SoundController {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  constructor() {
    try {
      const saved = localStorage.getItem('bulls_cows_muted');
      if (saved !== null) {
        this.muted = JSON.parse(saved);
      }
    } catch {
      this.muted = false;
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem('bulls_cows_muted', JSON.stringify(this.muted));
    } catch {}
    return this.muted;
  }

  private playTone(
    frequency: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume: number = 0.08,
    delay: number = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime + delay);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.02);
  }

  public playKey() {
    this.playTone(520, 0.055, 'triangle', 0.05);
  }

  public playBackspace() {
    this.playTone(300, 0.06, 'triangle', 0.05);
  }

  public playError() {
    this.playTone(190, 0.12, 'sawtooth', 0.05, 0);
    this.playTone(150, 0.15, 'sawtooth', 0.05, 0.09);
  }

  public playGuessSubmit(bulls: number, cows: number) {
    if (bulls === 4) {
      this.playWin();
      return;
    }
    if (bulls > 0) {
      this.playTone(587.33, 0.12, 'triangle', 0.08, 0);
      this.playTone(783.99, 0.16, 'triangle', 0.07, 0.08);
    } else if (cows > 0) {
      this.playTone(440, 0.12, 'sine', 0.07, 0);
      this.playTone(523.25, 0.14, 'sine', 0.06, 0.08);
    } else {
      this.playTone(260, 0.12, 'sine', 0.05, 0);
    }
  }

  public playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.playTone(freq, 0.22, 'triangle', 0.08, i * 0.09);
    });
  }

  public playLoss() {
    this.playTone(329.63, 0.2, 'sine', 0.06, 0);
    this.playTone(261.63, 0.28, 'sine', 0.06, 0.16);
  }
}

export const soundController = new SoundController();
