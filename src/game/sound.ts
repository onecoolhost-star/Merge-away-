let audioCtx: AudioContext | null = null;
let isMuted = false;

function getCtx(): AudioContext | null {
  if (isMuted) return null;
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0,
  endFreq?: number
) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function setSoundMuted(muted: boolean) {
  isMuted = muted;
}

export const sound = {
  select() {
    playTone(390, 0.06, 'triangle', 0.045, 0, 440);
  },
  swap() {
    playTone(300, 0.08, 'sine', 0.045, 0, 260);
    playTone(380, 0.08, 'sine', 0.04, 0.045, 420);
  },
  spawn() {
    playTone(280, 0.11, 'triangle', 0.075, 0, 560);
  },
  merge(level: number) {
    const scale = [392, 440, 493.88, 523.25, 587.33, 659.25, 783.99, 880];
    const base = scale[Math.min(level - 1, scale.length - 1)];
    playTone(base, 0.16, 'triangle', 0.09, 0);
    playTone(base * 1.25, 0.22, 'sine', 0.07, 0.065);
    if (level >= 5) {
      playTone(base * 1.5, 0.3, 'sine', 0.06, 0.13);
    }
  },
  unlockWeb() {
    playTone(460, 0.12, 'triangle', 0.07, 0, 620);
    playTone(690, 0.22, 'sine', 0.06, 0.08);
  },
  collectCoin() {
    playTone(880, 0.09, 'sine', 0.065, 0);
    playTone(1174.66, 0.18, 'sine', 0.065, 0.06);
  },
  collectEnergy() {
    playTone(523.25, 0.12, 'triangle', 0.075, 0, 783.99);
    playTone(1046.5, 0.18, 'sine', 0.06, 0.07);
  },
  orderComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.28, 'triangle', 0.08, idx * 0.07);
    });
  },
  levelUp() {
    const notes = [392, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.35, 'triangle', 0.085, idx * 0.085);
    });
  },
  error() {
    playTone(190, 0.14, 'sawtooth', 0.035, 0, 140);
  },
  bubblePop() {
    playTone(540, 0.08, 'sine', 0.075, 0, 980);
    playTone(1120, 0.11, 'triangle', 0.045, 0.04, 1400);
  },
  giftOpen() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.22, 'sine', 0.065, idx * 0.055);
    });
  },
  starGain() {
    playTone(740, 0.1, 'triangle', 0.065, 0, 987.77);
    playTone(1174.66, 0.18, 'sine', 0.06, 0.055);
  },
  diceRoll() {
    playTone(420, 0.05, 'triangle', 0.06, 0);
    playTone(510, 0.05, 'triangle', 0.06, 0.06);
    playTone(620, 0.06, 'triangle', 0.065, 0.12);
    playTone(780, 0.12, 'sine', 0.075, 0.19, 980);
  },
  wheelSpin() {
    const ticks = [0, 0.08, 0.17, 0.27, 0.39, 0.54, 0.72, 0.94, 1.2, 1.52, 1.9, 2.35];
    ticks.forEach((delay, i) => {
      playTone(480 + (i % 4) * 70, 0.04, 'triangle', 0.04, delay, 320);
    });
  },
};
