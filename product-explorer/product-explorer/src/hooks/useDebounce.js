import { useState, useEffect } from "react";

/**
 * useDebounce: returns `value` only after it has stopped changing for `delay` ms.
 * Each time `value` changes, a timer is started. If the value changes again
 * before the timer finishes, the cleanup function cancels the old timer.
 * So only the LAST value (after the user stops typing) gets through.
 */
export default function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer); // cleanup cancels the previous timer
  }, [value, delay]);

  return debounced;
}
