import { useEffect, useMemo, useRef } from 'react'
import './TargetCursor.css'

export default function TargetCursor({
  targetSelector = '.cursor-target',
  hideDefaultCursor = true,
  cursorColor = '#ffffff',
  cursorColorOnTarget = '#b7ff3c',
}) {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const cornersRef = useRef([])
  const rafRef = useRef(null)
  const mouseRef = useRef({ x: -100, y: -100 })
  const cursorPosRef = useRef({ x: -100, y: -100 })
  const activeTargetRef = useRef(null)

  const isDisabled = useMemo(() => {
    if (typeof window === 'undefined') return true
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    return reducedMotion || touch || window.innerWidth < 900
  }, [])

  useEffect(() => {
    if (isDisabled || !cursorRef.current) return undefined

    const originalCursor = document.body.style.cursor
    if (hideDefaultCursor) document.body.style.cursor = 'none'

    const cursor = cursorRef.current
    const dot = dotRef.current
    const corners = Array.from(cursor.querySelectorAll('.target-cursor-corner'))
    cornersRef.current = corners

    function setTargetState(target) {
      activeTargetRef.current = target
      cursor.style.setProperty('--cursor-color', target ? cursorColorOnTarget : cursorColor)
      dot.style.transform = target ? 'translate(-50%, -50%) scale(1.45)' : 'translate(-50%, -50%) scale(1)'
      cursor.classList.toggle('is-targeting', Boolean(target))
    }

    function handleMove(event) {
      mouseRef.current = { x: event.clientX, y: event.clientY }
      const nextTarget = event.target.closest(targetSelector)
      if (nextTarget !== activeTargetRef.current) setTargetState(nextTarget)
    }

    function handleScroll() {
      if (!activeTargetRef.current) return
      const { x, y } = mouseRef.current
      const element = document.elementFromPoint(x, y)
      const nextTarget = element?.closest(targetSelector) || null
      if (nextTarget !== activeTargetRef.current) setTargetState(nextTarget)
    }

    function tick() {
      const current = cursorPosRef.current
      const target = mouseRef.current
      current.x += (target.x - current.x) * 0.22
      current.y += (target.y - current.y) * 0.22
      cursor.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`

      const activeTarget = activeTargetRef.current
      if (activeTarget) {
        const rect = activeTarget.getBoundingClientRect()
        const x = current.x
        const y = current.y
        const positions = [
          [rect.left - x - 5, rect.top - y - 5],
          [rect.right - x - 9, rect.top - y - 5],
          [rect.right - x - 9, rect.bottom - y - 9],
          [rect.left - x - 5, rect.bottom - y - 9],
        ]
        corners.forEach((corner, index) => {
          corner.style.transform = `translate3d(${positions[index][0]}px, ${positions[index][1]}px, 0)`
        })
      } else {
        const rest = [
          [-18, -18],
          [6, -18],
          [6, 6],
          [-18, 6],
        ]
        corners.forEach((corner, index) => {
          corner.style.transform = `translate3d(${rest[index][0]}px, ${rest[index][1]}px, 0)`
        })
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    cursor.style.setProperty('--cursor-color', cursorColor)
    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('scroll', handleScroll)
      document.body.style.cursor = originalCursor
    }
  }, [cursorColor, cursorColorOnTarget, hideDefaultCursor, isDisabled, targetSelector])

  if (isDisabled) return null

  return (
    <div ref={cursorRef} className="target-cursor-wrapper" aria-hidden="true">
      <div ref={dotRef} className="target-cursor-dot" />
      <div className="target-cursor-corner corner-tl" />
      <div className="target-cursor-corner corner-tr" />
      <div className="target-cursor-corner corner-br" />
      <div className="target-cursor-corner corner-bl" />
    </div>
  )
}
