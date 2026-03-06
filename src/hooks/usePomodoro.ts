import { useState, useEffect, useRef, useCallback } from "react";
import { POMO_WORK, POMO_SHORT, POMO_LONG } from "../constants";
import { useLocalStorage } from "./useLocalStorage";

export type PomoPhase = "work" | "short" | "long";

interface UsePomodoroOpts {
  /** Called when a work phase completes (for awarding points) */
  onWorkComplete?: () => void;
}

export function usePomodoro({ onWorkComplete }: UsePomodoroOpts = {}) {
  // Timer state is ephemeral — resets on page reload (you don't resume mid-timer)
  const [time, setTime]       = useState(POMO_WORK);
  const [running, setRunning] = useState(false);
  const [phase, setPhase]     = useState<PomoPhase>("work");
  const intervalRef = useRef<number | null>(null);

  // Lifetime count persists across sessions
  const [count, setCount] = useLocalStorage<number>("tether:pomoCount", 0);

  // Stable reference to the callback
  const onWorkRef = useRef(onWorkComplete);
  onWorkRef.current = onWorkComplete;

  useEffect(() => {
    if (running && time > 0) {
      intervalRef.current = window.setInterval(() => setTime(t => t - 1), 1000);
    } else if (time === 0 && running) {
      setRunning(false);
      if (phase === "work") {
        setCount(c => c + 1);
        onWorkRef.current?.();
        if ((count + 1) % 4 === 0) { setPhase("long"); setTime(POMO_LONG); }
        else { setPhase("short"); setTime(POMO_SHORT); }
      } else {
        setPhase("work");
        setTime(POMO_WORK);
      }
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, time, phase, count, setCount]);

  const toggle = useCallback(() => setRunning(r => !r), []);

  const reset = useCallback(() => {
    setRunning(false);
    setTime(POMO_WORK);
    setPhase("work");
  }, []);

  const skip = useCallback(() => {
    setRunning(false);
    if (phase === "work") { setPhase("short"); setTime(POMO_SHORT); }
    else { setPhase("work"); setTime(POMO_WORK); }
  }, [phase]);

  const total = phase === "work" ? POMO_WORK : phase === "short" ? POMO_SHORT : POMO_LONG;
  const progress = ((total - time) / total) * 100;
  const phaseColor = phase === "work" ? "var(--accent)" : phase === "short" ? "var(--success)" : "var(--accent-2)";
  const phaseLabel = phase === "work" ? "Focus Time" : phase === "short" ? "Short Break" : "Long Break";

  return {
    time, running, phase, count,
    progress, phaseColor, phaseLabel,
    toggle, reset, skip,
  };
}
