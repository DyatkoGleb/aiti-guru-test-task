import { useState, useEffect, useMemo } from 'react';
import { debounce } from '@/shared/utils/debounce';

export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  const debouncedSet = useMemo(
    () =>
      debounce((v: T) => {
        setDebouncedValue(v);
      }, delay),
    [delay],
  );

  useEffect(() => {
    debouncedSet(value);
  }, [value, debouncedSet]);

  return debouncedValue;
}
