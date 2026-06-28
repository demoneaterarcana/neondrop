import { useEffect, useMemo, useRef, useState } from 'react'

export default function SplitText({
  text = '',
  className = '',
  delay = 40,
  duration = 0.8,
  splitType = 'chars',
  threshold = 0.1,
  textAlign = 'left',
  tag = 'p',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const parts = useMemo(() => (splitType === 'words' ? text.split(' ') : Array.from(text)), [text, splitType])
  const Tag = tag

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

  return (
    <Tag
      ref={ref}
      className={`split-parent ${visible ? 'is-visible' : ''} ${className}`}
      style={{ textAlign, '--split-duration': `${duration}s`, '--split-delay-step': `${delay}ms` }}
    >
      {parts.map((part, index) => (
        <span className="split-piece" key={`${part}-${index}`} style={{ '--split-index': index }}>
          {splitType === 'words' && index > 0 ? ' ' : ''}
          {part === ' ' ? '\u00a0' : part}
        </span>
      ))}
    </Tag>
  )
}
