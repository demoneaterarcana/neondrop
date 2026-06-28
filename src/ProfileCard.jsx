import { useCallback, useRef } from 'react'
import './ProfileCard.css'

export default function ProfileCard({
  avatarUrl,
  name,
  title,
  handle,
  status,
  contactText = 'Открыть',
  innerGradient = 'linear-gradient(145deg, rgba(96,73,110,.55), rgba(113,196,255,.24))',
  behindGlowColor = 'rgba(107, 244, 255, .52)',
  onContactClick
}) {
  const wrapRef = useRef(null)

  const move = useCallback((event) => {
    const node = wrapRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    node.style.setProperty('--pointer-x', `${x}%`)
    node.style.setProperty('--pointer-y', `${y}%`)
    node.style.setProperty('--rotate-x', `${(50 - y) / 9}deg`)
    node.style.setProperty('--rotate-y', `${(x - 50) / 8}deg`)
  }, [])

  const leave = useCallback(() => {
    const node = wrapRef.current
    if (!node) return
    node.style.setProperty('--pointer-x', '50%')
    node.style.setProperty('--pointer-y', '35%')
    node.style.setProperty('--rotate-x', '0deg')
    node.style.setProperty('--rotate-y', '0deg')
  }, [])

  return (
    <article
      ref={wrapRef}
      className="pc-card-wrapper"
      style={{ '--inner-gradient': innerGradient, '--behind-glow-color': behindGlowColor }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      <div className="pc-behind" />
      <div className="pc-card-shell">
        <div className="pc-card">
          <div className="pc-shine" />
          <div className="pc-glare" />
          <img className="avatar" src={avatarUrl} alt={name} loading="lazy" />
          <div className="pc-details">
            <h3>{name}</h3>
            <p>{title}</p>
          </div>
          <div className="pc-user-info">
            <div className="pc-user-details">
              <img className="pc-mini-avatar" src={avatarUrl} alt="" loading="lazy" />
              <div className="pc-user-text">
                <span className="pc-handle">{handle}</span>
                <span className="pc-status">{status}</span>
              </div>
            </div>
            <button className="pc-contact-btn" type="button" onClick={onContactClick}>{contactText}</button>
          </div>
        </div>
      </div>
    </article>
  )
}
