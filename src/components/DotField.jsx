import { memo, useEffect, useRef } from 'react'
import './DotField.css'

const TWO_PI = Math.PI * 2

const DotField = memo(
  ({
    dotRadius = 1.5,
    dotSpacing = 14,
    cursorRadius = 500,
    bulgeStrength = 67,
    glowRadius = 160,
    sparkle = false,
    waveAmplitude = 0,
    gradientFrom = 'rgba(168, 85, 247, 0.35)',
    gradientTo = 'rgba(180, 151, 207, 0.25)',
    glowColor = '#120F17',
    ...rest
  }) => {
    const canvasRef = useRef(null)
    const glowRef = useRef(null)
    const dotsRef = useRef([])
    const mouseRef = useRef({ x: -9999, y: -9999, prevX: -9999, prevY: -9999, speed: 0 })
    const rafRef = useRef(null)
    const sizeRef = useRef({ w: 0, h: 0, offsetX: 0, offsetY: 0 })
    const glowOpacity = useRef(0)
    const glowIdRef = useRef(`dot-field-glow-${Math.random().toString(36).slice(2, 9)}`)

    useEffect(() => {
      const canvas = canvasRef.current
      const glowEl = glowRef.current
      if (!canvas) return undefined
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduceMotion || window.innerWidth < 720) return undefined
      const ctx = canvas.getContext('2d', { alpha: true })
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      function buildDots(w, h) {
        const step = dotRadius + dotSpacing
        const cols = Math.floor(w / step)
        const rows = Math.floor(h / step)
        const padX = (w % step) / 2
        const padY = (h % step) / 2
        const dots = []
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const ax = padX + col * step + step / 2
            const ay = padY + row * step + step / 2
            dots.push({ ax, ay, sx: ax, sy: ay })
          }
        }
        dotsRef.current = dots
      }

      function resize() {
        const rect = canvas.parentElement.getBoundingClientRect()
        canvas.width = rect.width * dpr
        canvas.height = rect.height * dpr
        canvas.style.width = `${rect.width}px`
        canvas.style.height = `${rect.height}px`
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        sizeRef.current = { w: rect.width, h: rect.height, offsetX: rect.left + window.scrollX, offsetY: rect.top + window.scrollY }
        buildDots(rect.width, rect.height)
      }

      function onMouseMove(e) {
        const s = sizeRef.current
        mouseRef.current.x = e.pageX - s.offsetX
        mouseRef.current.y = e.pageY - s.offsetY
      }

      function tick(frame = 0) {
        const dots = dotsRef.current
        const m = mouseRef.current
        const { w, h } = sizeRef.current
        const dx = m.prevX - m.x
        const dy = m.prevY - m.y
        m.speed += (Math.sqrt(dx * dx + dy * dy) - m.speed) * 0.5
        m.prevX = m.x
        m.prevY = m.y
        const engagement = Math.min(m.speed / 5, 1)
        glowOpacity.current += (engagement - glowOpacity.current) * 0.08

        if (glowEl) {
          glowEl.setAttribute('cx', m.x)
          glowEl.setAttribute('cy', m.y)
          glowEl.style.opacity = glowOpacity.current
        }

        ctx.clearRect(0, 0, w, h)
        const grad = ctx.createLinearGradient(0, 0, w, h)
        grad.addColorStop(0, gradientFrom)
        grad.addColorStop(1, gradientTo)
        ctx.fillStyle = grad
        ctx.beginPath()
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i]
          const mx = m.x - d.ax
          const my = m.y - d.ay
          const dist = Math.sqrt(mx * mx + my * my)
          if (dist < cursorRadius && engagement > 0.01) {
            const push = (1 - dist / cursorRadius) ** 2 * bulgeStrength * engagement
            const angle = Math.atan2(my, mx)
            d.sx += (d.ax - Math.cos(angle) * push - d.sx) * 0.15
            d.sy += (d.ay - Math.sin(angle) * push - d.sy) * 0.15
          } else {
            d.sx += (d.ax - d.sx) * 0.1
            d.sy += (d.ay - d.sy) * 0.1
          }
          const drawX = d.sx + Math.cos(d.ay * 0.03 + frame * 0.014) * waveAmplitude
          const drawY = d.sy + Math.sin(d.ax * 0.03 + frame * 0.02) * waveAmplitude
          const rad = sparkle && i % 31 === frame % 31 ? dotRadius * 0.95 : dotRadius / 2
          ctx.moveTo(drawX + rad, drawY)
          ctx.arc(drawX, drawY, rad, 0, TWO_PI)
        }
        ctx.fill()
        rafRef.current = requestAnimationFrame(() => tick(frame + 1))
      }

      resize()
      window.addEventListener('resize', resize)
      window.addEventListener('mousemove', onMouseMove, { passive: true })
      rafRef.current = requestAnimationFrame(tick)
      return () => {
        cancelAnimationFrame(rafRef.current)
        window.removeEventListener('resize', resize)
        window.removeEventListener('mousemove', onMouseMove)
      }
    }, [dotRadius, dotSpacing, cursorRadius, bulgeStrength, gradientFrom, gradientTo, sparkle, waveAmplitude])

    return (
      <div className="dot-field-container" {...rest}>
        <canvas ref={canvasRef} className="dot-field-canvas" />
        <svg className="dot-field-glow" aria-hidden="true">
          <defs>
            <radialGradient id={glowIdRef.current}>
              <stop offset="0%" stopColor={glowColor} />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <circle ref={glowRef} cx="-9999" cy="-9999" r={glowRadius} fill={`url(#${glowIdRef.current})`} />
        </svg>
      </div>
    )
  },
)

DotField.displayName = 'DotField'
export default DotField
