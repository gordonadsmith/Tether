import { useCallback, useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";

interface StreakData {
  current: number;
  longest: number;
  lastActiveDate: string; // YYYY-MM-DD
}

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const yesterday = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export function useStreak() {
  const [data, setData] = useLocalStorage<StreakData>("tether:streak-data", {
    current: 0,
    longest: 0,
    lastActiveDate: "",
  });

  // On mount, check if the streak has broken (missed a day)
  useEffect(() => {
    const t = today();
    const y = yesterday();
    if (data.lastActiveDate !== t && data.lastActiveDate !== y && data.current > 0) {
      // Streak broken — reset current but keep longest
      setData(prev => ({ ...prev, current: 0 }));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /** Call this whenever the user completes a task */
  const recordActivity = useCallback(() => {
    const t = today();
    setData(prev => {
      if (prev.lastActiveDate === t) {
        // Already counted today
        return prev;
      }
      const newCurrent = prev.lastActiveDate === yesterday()
        ? prev.current + 1  // Consecutive day
        : 1;                 // Fresh start
      return {
        current: newCurrent,
        longest: Math.max(prev.longest, newCurrent),
        lastActiveDate: t,
      };
    });
  }, [setData]);

  return {
    current: data.current,
    longest: data.longest,
    isActiveToday: data.lastActiveDate === today(),
    recordActivity,
  };
}
