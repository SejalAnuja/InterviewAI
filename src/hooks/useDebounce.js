/**
 * useDebounce
 *
 * Delays propagation of a rapidly-changing value.
 * Primary use case: search bar inputs — wait until user
 * stops typing before triggering a filter/API call.
 *
 * Usage:
 *   const [search, setSearch] = useState('');
 *   const debouncedSearch     = useDebounce(search, 300);
 *
 *   useEffect(() => {
 *     // This only fires 300ms after the user stops typing
 *     filterResults(debouncedSearch);
 *   }, [debouncedSearch]);
 */

import { useState, useEffect } from 'react';

const useDebounce = (value, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
