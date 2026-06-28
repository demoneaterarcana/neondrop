import React, { Children, cloneElement, forwardRef, isValidElement, useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import './CardSwap.css'

export const Card = forwardRef(({ customClass, ...rest }, ref) => (
  <div ref={ref} {...rest} className={`card ${customClass ?? ''} ${rest.className ?? ''}`.trim()} />
))
Card.displayName = 'Card'

const makeSlot = (i, distX, distY, total) => ({
  x: i * distX,
  y: -i * distY,
  z: -i * distX * 1.5,
  zIndex: total - i
})

const placeNow = (el, slot, skew) => {
  gsap.set(el, {
    x: slot.x,
    y: slot.y,
    z: slot.z,
    xPercent: -50,
    yPercent: -50,
    skewY: skew,
    transformOrigin: 'center center',
    zIndex: slot.zIndex,
    force3D: true
  })
}

export default function CardSwap({
  width = 500,
  height = 400,
  cardDistance = 50,
  verticalDistance = 62,
  delay = 3600,
  pauseOnHover = true,
  onCardClick,
  skewAmount = 4,
  children
}) {
  const childArr = useMemo(() => Children.toArray(children), [children])
  const refs = useMemo(() => childArr.map(() => React.createRef()), [childArr.length])
  const order = useRef(Array.from({ length: childArr.length }, (_, i) => i))
  const intervalRef = useRef()
  const tlRef = useRef(null)
  const container = useRef(null)

  useEffect(() => {
    const total = refs.length
    refs.forEach((r, i) => placeNow(r.current, makeSlot(i, cardDistance, verticalDistance, total), skewAmount))

    const swap = () => {
      if (order.current.length < 2) return
      const [front, ...rest] = order.current
      const elFront = refs[front].current
      const tl = gsap.timeline()
      tlRef.current = tl

      tl.to(elFront, { y: '+=520', duration: 1.2, ease: 'power3.inOut' })
      tl.addLabel('promote', '-=0.82')
      rest.forEach((idx, i) => {
        const slot = makeSlot(i, cardDistance, verticalDistance, refs.length)
        tl.set(refs[idx].current, { zIndex: slot.zIndex }, 'promote')
        tl.to(refs[idx].current, { x: slot.x, y: slot.y, z: slot.z, duration: 1.1, ease: 'expo.out' }, `promote+=${i * 0.08}`)
      })
      const backSlot = makeSlot(refs.length - 1, cardDistance, verticalDistance, refs.length)
      tl.call(() => gsap.set(elFront, { zIndex: backSlot.zIndex }), undefined, 'promote+=0.25')
      tl.to(elFront, { x: backSlot.x, y: backSlot.y, z: backSlot.z, duration: 1.1, ease: 'expo.out' }, 'promote+=0.25')
      tl.call(() => {
        order.current = [...rest, front]
      })
    }

    swap()
    intervalRef.current = window.setInterval(swap, delay)

    if (pauseOnHover && container.current) {
      const node = container.current
      const pause = () => {
        tlRef.current?.pause()
        clearInterval(intervalRef.current)
      }
      const resume = () => {
        tlRef.current?.play()
        intervalRef.current = window.setInterval(swap, delay)
      }
      node.addEventListener('mouseenter', pause)
      node.addEventListener('mouseleave', resume)
      return () => {
        node.removeEventListener('mouseenter', pause)
        node.removeEventListener('mouseleave', resume)
        clearInterval(intervalRef.current)
      }
    }

    return () => clearInterval(intervalRef.current)
  }, [cardDistance, delay, pauseOnHover, refs, skewAmount, verticalDistance])

  return (
    <div ref={container} className="card-swap-container" style={{ width, height }}>
      {childArr.map((child, i) =>
        isValidElement(child)
          ? cloneElement(child, {
              key: i,
              ref: refs[i],
              style: { width, height, ...(child.props.style ?? {}) },
              onClick: (event) => {
                child.props.onClick?.(event)
                onCardClick?.(i)
              }
            })
          : child
      )}
    </div>
  )
}
