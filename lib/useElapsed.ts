import { useCallback, useEffect, useRef } from 'react'

/** Returns a function giving the milliseconds since the form appeared. */
export function useElapsed() {
  const shownAt = useRef(Infinity)
  useEffect(() => {
    shownAt.current = performance.now()
  }, [])
  return useCallback(() => Math.max(0, Math.round(performance.now() - shownAt.current)), [])
}
