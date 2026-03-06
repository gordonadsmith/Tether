import { useState, useEffect, useCallback } from "react";

/**
 * Like useState, but persists to localStorage.
 * Reads the saved value on mount, writes on every change.
 * Falls back to `initialValue` if nothing is stored or parsing fails.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Write to localStorage whenever the value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Storage full or unavailable — fail silently
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
