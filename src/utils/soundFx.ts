// Lightweight Web Audio API 16-bit cozy chiptune synthesizer

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  enabled: boolean,
  freq: number,
  duration = 0.09,
  type: OscillatorType = 'triangle',
  volume = 0.08,
  delay = 0
) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export const soundFx = {
  click: (enabled: boolean) => playTone(enabled, 520, 0.06, 'triangle', 0.06),
  pickup: (enabled: boolean) => {
    playTone(enabled, 587.33, 0.08, 'triangle', 0.07, 0);
    playTone(enabled, 880, 0.12, 'triangle', 0.07, 0.07);
  },
  error: (enabled: boolean) => {
    playTone(enabled, 220, 0.1, 'sawtooth', 0.05, 0);
    playTone(enabled, 175, 0.12, 'sawtooth', 0.04, 0.08);
  },
  cameraShutter: (enabled: boolean) => {
    playTone(enabled, 900, 0.04, 'square', 0.05, 0);
    playTone(enabled, 440, 0.07, 'triangle', 0.06, 0.04);
  },
  victory: (enabled: boolean) => {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) =>
      playTone(enabled, n, 0.16, 'triangle', 0.08, idx * 0.09)
    );
  },
  achievement: (enabled: boolean) => {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, idx) =>
      playTone(enabled, n, 0.14, 'sine', 0.08, idx * 0.075)
    );
  },
};
