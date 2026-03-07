import { useState, useCallback, useRef } from "react";

/**
 * Like useState, but persists to localStorage.
 *
 * IMPORTANT: Writes happen synchronously inside the setter,
 * not in a useEffect. This ensures data is saved even if the
 * tab is closed immediately after a state change.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {

  // Read from localStorage once on first render
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item) as T;
      }
    } catch {
      // Corrupt data — fall through to initialValue
    }
    // Write the initial value so it's visible in storage immediately
    try {
      localStorage.setItem(key, JSON.stringify(initialValue));
    } catch { /* storage full */ }
    return initialValue;
  });

  // Keep a ref to the latest value for the beforeunload safety net
  const valueRef = useRef(storedValue);

  // Wrapped setter that writes to localStorage synchronously
  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const nextValue =
          value instanceof Function ? value(prev) : value;

        // Write synchronously — before React batches or the tab can close
        try {
          localStorage.setItem(key, JSON.stringify(nextValue));
        } catch {
          // Storage full or unavailable
        }

        valueRef.current = nextValue;
        return nextValue;
      });
    },
    [key]
  );

  return [storedValue, setValue];
}
