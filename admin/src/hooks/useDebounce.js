import { useState, useEffect } from 'react';

/**
 * Custom hook to debounce rapidly updating state variables (e.g. search queries)
 * @param {any} value - The input value to debounce
 * @param {number} delay - Delay in milliseconds (default 500)
 * @returns {any} The debounced value
 */
export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
