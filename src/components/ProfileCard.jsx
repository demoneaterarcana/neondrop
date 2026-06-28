import { memo, useCallback, useEffect, useMemo, useRef } from 'react'
import './ProfileCard.css'

function ProfileCardComponent({
  avatarUrl,
  iconUrl,
  innerGradient = 'linear-gradient(145deg,#222 0%,#7dffcb33 100%)',
  fallbackUrl,
  behindGlowEnabled = true,
  behindGlowColor = 'rgba(183,255,60,0.42)',
  className = '',
  enableTilt = true,
  name = 'Drop Item',
  title = 'Limited release',
  handle = 'neondrop',
  status = 'In stock',
  contactText = 'View',
  onContactClick,
}) {
  const wrapRef = useRef(null)
  const rafRef = useRef(null)
  const pointerRef = useRef({ x: 50, y: 50 })

  const canTilt = useMemo(() => {
    if (!enableTilt || typeof window === 'undefined') return false
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    return !reducedMotion && !touch && window.innerWidth >= 900
  }, [enableTilt])

  const handleMove = useCallback(
    (event) => {
      if (!canTilt || !wrapRef.current) return
      const rect = wrapRef.current.getBoundingClientRect()
      pointerRef.current = {
        x: ((event.clientX - rect.left) / rect.width) * 100,
        y: ((event.clientY - rect.top) / rect.height) * 100,
      }
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        const { x, y } = pointerRef.current
        wrapRef.current?.style.setProperty('--pointer-x', `${x}%`)
        wrapRef.current?.style.setProperty('--pointer-y', `${y}%`)
        wrapRef.current?.style.setProperty('--rotate-x', `${(50 - y) / 10}deg`)
        wrapRef.current?.style.setProperty('--rotate-y', `${(x - 50) / 10}deg`)
        rafRef.current = null
      })
    },
    [canTilt],
  )

  const resetTilt = useCallback(() => {
    if (!wrapRef.current) return
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    wrapRef.current.style.setProperty('--rotate-x', '0deg')
    wrapRef.current.style.setProperty('--rotate-y', '0deg')
  }, [])

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <div
      ref={wrapRef}
      className={`pc-card-wrapper ${className}`.trim()}
      style={{ '--inner-gradient': innerGradient, '--behind-glow-color': behindGlowColor, '--icon': iconUrl ? `url(${iconUrl})` : 'none' }}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
    >
      {behindGlowEnabled && <div className="pc-behind" />}
      <section className="pc-card cursor-target">
        <div className="pc-shine" />
        <img
          className="avatar"
          src={avatarUrl}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            if (fallbackUrl && !event.currentTarget.dataset.fallbackApplied) {
              event.currentTarget.dataset.fallbackApplied = 'true'
              event.currentTarget.src = fallbackUrl
            }
          }}
        />
        <div className="pc-details">
          <span>@{handle}</span>
          <h3>{name}</h3>
          <p>{title}</p>
        </div>
        <div className="pc-user-info">
          <span>{status}</span>
          <button className="pc-contact-btn" type="button" onClick={onContactClick}>
            {contactText}
          </button>
        </div>
      </section>
    </div>
  )
}

const ProfileCard = memo(ProfileCardComponent)
export default ProfileCard
