class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume: number = 0.12,
    delay: number = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick(): void {
    this.playTone(540, 0.06, 'triangle', 0.08);
  }

  public playPlaceBlock(): void {
    this.playTone(420, 0.07, 'sine', 0.1);
    this.playTone(630, 0.08, 'triangle', 0.07, 0.03);
  }

  public playRemoveBlock(): void {
    this.playTone(340, 0.07, 'sine', 0.08);
  }

  public playHint(): void {
    this.playTone(587.33, 0.12, 'sine', 0.09);
    this.playTone(783.99, 0.16, 'sine', 0.09, 0.08);
  }

  public playCorrect(combo: number = 1): void {
    const base = Math.min(combo - 1, 5) * 35;
    this.playTone(523.25 + base, 0.14, 'triangle', 0.13, 0);
    this.playTone(659.25 + base, 0.14, 'triangle', 0.13, 0.07);
    this.playTone(783.99 + base, 0.24, 'sine', 0.14, 0.14);
  }

  public playWrong(): void {
    this.playTone(230, 0.16, 'triangle', 0.11, 0);
    this.playTone(185, 0.22, 'triangle', 0.1, 0.1);
  }

  public playVictory(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.24, 'triangle', 0.13, idx * 0.09);
    });
  }
}

export const soundEngine = new SoundEngine();
