import { useEffect, useMemo, useRef, useState } from 'react'

export default function AnimatedContent({
  children,
  distance = 100,
  direction = 'vertical',
  reverse = false,
  duration = 0.8,
  initialOpacity = 0,
  scale = 1,
  threshold = 0.1,
  delay = 0,
  className = '',
  ...props
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  const style = useMemo(() => {
    const axis = direction === 'horizontal' && window.innerWidth > 720 ? 'X' : 'Y'
    const signedDistance = reverse ? -distance : distance
    return {
      opacity: visible ? 1 : initialOpacity,
      transform: visible ? 'translate3d(0,0,0) scale(1)' : `translate${axis}(${signedDistance}px) scale(${scale})`,
      transition: `opacity ${duration}s ease ${delay}s, transform ${duration}s cubic-bezier(.16,1,.3,1) ${delay}s`,
      willChange: visible ? 'auto' : 'opacity, transform',
    }
  }, [delay, direction, distance, duration, initialOpacity, reverse, scale, visible])

  return (
    <div ref={ref} className={className} style={style} {...props}>
      {children}
    </div>
  )
}
