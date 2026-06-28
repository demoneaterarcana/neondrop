import { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react'
import './RotatingText.css'

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

const RotatingText = forwardRef((props, ref) => {
  const {
    texts = [],
    rotationInterval = 2000,
    loop = true,
    auto = true,
    onNext,
    mainClassName,
    splitLevelClassName,
    elementLevelClassName,
    ...rest
  } = props

  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState('enter')

  const changeTo = useCallback(
    (nextIndex) => {
      if (!texts.length || nextIndex === index) return
      setPhase('exit')
      window.setTimeout(() => {
        setIndex(nextIndex)
        setPhase('enter')
        onNext?.(nextIndex)
      }, 160)
    },
    [index, onNext, texts.length],
  )

  const next = useCallback(() => {
    const nextIndex = index === texts.length - 1 ? (loop ? 0 : index) : index + 1
    changeTo(nextIndex)
  }, [changeTo, index, loop, texts.length])

  const previous = useCallback(() => {
    const previousIndex = index === 0 ? (loop ? texts.length - 1 : index) : index - 1
    changeTo(previousIndex)
  }, [changeTo, index, loop, texts.length])

  useImperativeHandle(ref, () => ({ next, previous, jumpTo: changeTo, reset: () => changeTo(0) }), [changeTo, next, previous])

  useEffect(() => {
    if (!auto || texts.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = window.setInterval(next, rotationInterval)
    return () => window.clearInterval(id)
  }, [auto, next, rotationInterval, texts.length])

  const text = texts[index] || ''
  const words = text.split(' ')

  return (
    <span className={cn('text-rotate', `is-${phase}`, mainClassName)} {...rest}>
      <span className="text-rotate-sr-only">{text}</span>
      <span className="text-rotate-visible" aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span className={cn('text-rotate-word', splitLevelClassName)} key={`${word}-${wordIndex}`}>
            {Array.from(word).map((char, charIndex) => (
              <span
                className={cn('text-rotate-element', elementLevelClassName)}
                key={`${char}-${charIndex}`}
                style={{ '--rotate-index': wordIndex * 8 + charIndex }}
              >
                {char}
              </span>
            ))}
            {wordIndex < words.length - 1 && <span className="text-rotate-space"> </span>}
          </span>
        ))}
      </span>
    </span>
  )
})

RotatingText.displayName = 'RotatingText'
export default RotatingText
