import { useEffect, useRef } from 'react'

export default function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  startWhen = true,
  separator = '',
  onStart,
  onEnd,
}) {
  const ref = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const startValue = direction === 'down' ? to : from
    const endValue = direction === 'down' ? from : to

    const format = (value) => {
      const rounded = Math.round(value)
      const formatted = Intl.NumberFormat('en-US', { useGrouping: Boolean(separator) }).format(rounded)
      return separator ? formatted.replace(/,/g, separator) : formatted
    }

    el.textContent = format(startValue)

    if (!startWhen || reduceMotion) {
      el.textContent = format(endValue)
      return undefined
    }

    const run = () => {
      onStart?.()
      const startedAt = performance.now() + delay * 1000
      const total = duration * 1000
      const tick = (time) => {
        if (time < startedAt) {
          rafRef.current = requestAnimationFrame(tick)
          return
        }
        const progress = Math.min((time - startedAt) / total, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        el.textContent = format(startValue + (endValue - startValue) * eased)
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick)
        } else {
          onEnd?.()
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run()
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [delay, direction, duration, from, onEnd, onStart, separator, startWhen, to])

  return <span className={className} ref={ref} />
}
