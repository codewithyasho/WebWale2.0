// Synthesized subtle Masterji-style UI micro-sounds via Web Audio API.
// Respects user mute toggle and avoids any missing static audio asset requests.

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

try {
  const stored = localStorage.getItem('webwale-sound');
  if (stored === 'off') soundEnabled = false;
} catch {
  // Ignore storage restrictions
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function setSoundEnabled(next: boolean) {
  soundEnabled = next;
  try {
    localStorage.setItem('webwale-sound', next ? 'on' : 'off');
  } catch {
    // Ignore storage restrictions
  }
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined' || !soundEnabled) return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSoftClick(pitch = 620) {
  const ctx = getContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.45, now + 0.035);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  } catch {
    // Ignore audio play errors
  }
}

export function playThemeDrip() {
  playSoftClick(780);
}
