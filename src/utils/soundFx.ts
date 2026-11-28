let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, durationSec: number, type: OscillatorType, gainPeak = 0.08, delay = 0): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Audio playback ignored if blocked by browser autoplay policy
  }
}

export function playCorrectFx(streak: number, enabled: boolean): void {
  if (!enabled) return;
  const base = Math.min(880, 520 + streak * 35);
  playTone(base, 0.11, 'triangle', 0.08, 0);
  playTone(base * 1.25, 0.14, 'triangle', 0.07, 0.06);
}

export function playWrongFx(enabled: boolean): void {
  if (!enabled) return;
  playTone(210, 0.16, 'sine', 0.07, 0);
  playTone(165, 0.18, 'sine', 0.06, 0.07);
}

export function playRoundEndFx(won: boolean, enabled: boolean): void {
  if (!enabled) return;
  if (won) {
    playTone(523.25, 0.12, 'triangle', 0.08, 0);
    playTone(659.25, 0.12, 'triangle', 0.08, 0.09);
    playTone(783.99, 0.22, 'triangle', 0.09, 0.18);
  } else {
    playTone(440, 0.14, 'triangle', 0.07, 0);
    playTone(523.25, 0.18, 'triangle', 0.07, 0.1);
  }
}
