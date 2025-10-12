import { useEffect, useRef } from "react";

type TimerType = ReturnType<typeof setTimeout>;
type CallbackFunctionType = (...args: any[]) => void;

export function useDebounce<Func extends CallbackFunctionType>(
  func: Func,
  delay = 1000
) {
  const timer = useRef<TimerType>(null);

  useEffect(
    () => () => {
      if (!timer.current) {
        return;
      }
      clearTimeout(timer.current);
    },
    []
  );

  const debouncedFunction = ((...args) => {
    const newTimer = setTimeout(() => {
      func(...args);
    }, delay);
    clearTimeout(timer.current || 0);
    timer.current = newTimer;
  }) as Func;

  return debouncedFunction;
}
