import { useEffect, useRef, useState } from 'react'

export function useThrottle(value, interval = 300) {
  const [throttledValue, setThrottledValue] = useState(value)
  const lastUpdated = useRef(0)

  useEffect(() => {
    const now = Date.now()
    if (now >= lastUpdated.current + interval) {
      lastUpdated.current = now
      setThrottledValue(value)
    } else {
      const timer = setTimeout(() => {
        lastUpdated.current = Date.now()
        setThrottledValue(value)
      }, interval)
      return () => clearTimeout(timer)
    }
  }, [value, interval])

  return throttledValue
}
