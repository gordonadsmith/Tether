/** Generate a short random id */
export const uid = () => Math.random().toString(36).slice(2, 10);

/** Format seconds into MM:SS */
export const fmtTime = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

/** * UI Sound Engine using Web Audio API
 * Uses a singleton AudioContext to prevent hitting browser limits
 */
let audioCtx: AudioContext | null = null;

const getAudioContext = () => {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  // Browsers suspend audio until user interaction. We must resume it.
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

const playTone = (freq: number, type: OscillatorType, duration: number, vol = 0.15) => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    // Soft attack and exponential decay for a clean "UI tap" sound
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.warn("Audio play failed:", e);
  }
};

export const sounds = {
  // A soft, short pop for checking off subtasks
  pop: () => playTone(600, "sine", 0.1, 0.08),
  
  // A satisfying double-tone for completing a full task
  done: () => {
    playTone(500, "sine", 0.1, 0.1);
    setTimeout(() => playTone(750, "sine", 0.2, 0.1), 100);
  },
  
  // A warm, engaging tone for starting a focus session
  start: () => {
    playTone(350, "triangle", 0.15, 0.1);
    setTimeout(() => playTone(450, "triangle", 0.2, 0.1), 100);
  },
  
  // A gentle, uplifting 3-note chime when a Pomodoro timer ends
  ring: () => {
    playTone(523.25, "sine", 0.4, 0.1); // C5
    setTimeout(() => playTone(659.25, "sine", 0.4, 0.1), 200); // E5
    setTimeout(() => playTone(783.99, "sine", 0.6, 0.1), 400); // G5
  },
  
  // A magical ascending arpeggio for claiming a reward
  reward: () => {
    playTone(440, "sine", 0.1, 0.1);
    setTimeout(() => playTone(554.37, "sine", 0.1, 0.1), 100);
    setTimeout(() => playTone(659.25, "sine", 0.2, 0.1), 200);
    setTimeout(() => playTone(880, "sine", 0.4, 0.1), 300);
  }
};