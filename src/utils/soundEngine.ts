/**
 * Minimal Web Audio API Cinematic Ambient Drone Generator
 *
 * - Disabled by default until the visitor explicitly clicks Sound On.
 * - Zero external MP3 assets required (works 100% offline).
 * - Produces a subtle, restrained sub-bass atmospheric hum reminiscent of a dark sci-fi studio reel.
 */

class CinematicSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private lfo: OscillatorNode | null = null;
  private isPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    if (this.isPlaying) return true;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 1.8);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(165, ctx.currentTime);
    filter.Q.setValueAtTime(2.2, ctx.currentTime);

    // Subtle slow breathing filter modulation
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.09, ctx.currentTime);
    lfoGain.gain.setValueAtTime(48, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    // Warm dark fifth drone (C1 + G1 + subtle detuned C2)
    const freqs = [41.2, 61.74, 82.41];
    const oscs = freqs.map((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'sine' : i === 1 ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime(i === 2 ? 6 : i === 1 ? -4 : 0, ctx.currentTime);
      gain.gain.setValueAtTime(i === 0 ? 0.55 : i === 1 ? 0.22 : 0.08, ctx.currentTime);
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      return osc;
    });

    lfo.start();
    filter.connect(master);
    master.connect(ctx.destination);

    this.masterGain = master;
    this.oscillators = oscs;
    this.lfo = lfo;
    this.isPlaying = true;
    return true;
  }

  public stop(): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const master = this.masterGain;
    const oscs = this.oscillators;
    const lfo = this.lfo;

    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    this.isPlaying = false;
    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // ignore
        }
      });
      try {
        lfo?.stop();
        lfo?.disconnect();
        master.disconnect();
      } catch {
        // ignore
      }
    }, 750);

    this.oscillators = [];
    this.lfo = null;
    this.masterGain = null;
  }

  public playTick(pitch = 420): void {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.6, ctx.currentTime + 0.06);

    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.065);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public getState(): boolean {
    return this.isPlaying;
  }
}

export const soundEngine = new CinematicSoundEngine();
