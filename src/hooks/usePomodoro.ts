import { useState, useEffect, useRef, useCallback } from "react";
import { POMO_WORK, POMO_SHORT, POMO_LONG } from "../constants";
import { useLocalStorage } from "./useLocalStorage";
import { sounds } from "../utils";

export type PomoPhase = "work" | "short" | "long";

interface UsePomodoroOpts {
  onWorkComplete?: () => void;
}

export function usePomodoro({ onWorkComplete }: UsePomodoroOpts = {}) {
  const [time, setTime]       = useState(POMO_WORK);
  const [running, setRunning] = useState(false);
  const [phase, setPhase]     = useState<PomoPhase>("work");
  const intervalRef = useRef<number | null>(null);

  // Lifetime count persists
  const [count, setCount] = useLocalStorage<number>("tether:pomoCount", 0);

  // Track whether this is a "Just 5 min" session
  const [isFiveMin, setIsFiveMin] = useState(false);

  // When a 5-min session completes, pause here instead of auto-cycling
  const [fiveMinDone, setFiveMinDone] = useState(false);

  // Track the starting duration for accurate progress ring
  const [startDuration, setStartDuration] = useState(POMO_WORK);

  const onWorkRef = useRef(onWorkComplete);
  onWorkRef.current = onWorkComplete;

  useEffect(() => {
    if (running && time > 0) {
      intervalRef.current = window.setInterval(() => setTime(t => t - 1), 1000);
    } else if (time === 0 && running) {
      setRunning(false);
      sounds.ring(); // Play chime when timer hits zero

      if (phase === "work") {
        setCount(c => c + 1);
        onWorkRef.current?.();

        // If this was a 5-min quick start, pause for the prompt
        if (isFiveMin) {
          setFiveMinDone(true);
          // Don't auto-cycle — wait for user decision
          return;
        }

        // Normal pomodoro: cycle to break
        if ((count + 1) % 4 === 0) { setPhase("long"); setTime(POMO_LONG); setStartDuration(POMO_LONG); }
        else { setPhase("short"); setTime(POMO_SHORT); setStartDuration(POMO_SHORT); }
      } else {
        setPhase("work");
        setTime(POMO_WORK);
        setStartDuration(POMO_WORK);
      }
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, time, phase, count, setCount, isFiveMin]);

  const toggle = useCallback(() => setRunning(r => !r), []);

  const reset = useCallback(() => {
    setRunning(false);
    setTime(POMO_WORK);
    setPhase("work");
    setIsFiveMin(false);
    setFiveMinDone(false);
    setStartDuration(POMO_WORK);
  }, []);

  const skip = useCallback(() => {
    setRunning(false);
    setIsFiveMin(false);
    setFiveMinDone(false);
    if (phase === "work") { setPhase("short"); setTime(POMO_SHORT); setStartDuration(POMO_SHORT); }
    else { setPhase("work"); setTime(POMO_WORK); setStartDuration(POMO_WORK); }
  }, [phase]);

  /** Start a 5-min quick session */
  const startFiveMin = useCallback(() => {
    setPhase("work");
    setTime(5 * 60);
    setStartDuration(5 * 60);
    setIsFiveMin(true);
    setFiveMinDone(false);
    setRunning(true);
  }, []);

  /** User chose to continue with a full 25-min session after 5-min */
  const continueFull = useCallback(() => {
    setIsFiveMin(false);
    setFiveMinDone(false);
    setPhase("work");
    setTime(POMO_WORK);
    setStartDuration(POMO_WORK);
    setRunning(true);
  }, []);

  /** User chose to stop after 5-min — go to short break */
  const dismissFiveMin = useCallback(() => {
    setIsFiveMin(false);
    setFiveMinDone(false);
    setPhase("short");
    setTime(POMO_SHORT);
    setStartDuration(POMO_SHORT);
  }, []);

  const progress = startDuration > 0 ? ((startDuration - time) / startDuration) * 100 : 0;
  const phaseColor = phase === "work" ? "var(--accent)" : phase === "short" ? "var(--success)" : "var(--accent-2)";
  const phaseLabel = phase === "work"
    ? (isFiveMin ? "Quick Focus" : "Focus Time")
    : phase === "short" ? "Short Break" : "Long Break";

  return {
    time, running, phase, count,
    progress, phaseColor, phaseLabel,
    isFiveMin, fiveMinDone,
    toggle, reset, skip, startFiveMin,
    continueFull, dismissFiveMin,
  };
}