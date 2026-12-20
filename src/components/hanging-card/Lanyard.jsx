import { useLayoutEffect, useRef } from 'react'
import { cancelFrame, frame, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { WIDTH, advance, clamp, fallingBadge, isSettled, placeInHand, restingBadge, strapGeometry, windForce } from './badgePhysics'
import Hardware from './Hardware'

// Retain direct tracking within reach, then gradually increase resistance.
function stretch(value, limit, extra) {
  const excess = Math.max(0, Math.abs(value) - limit)
  return clamp(value, limit) + Math.sign(value) * extra * excess / (extra + excess)
}

// Estimate momentum from pointer samples, independently of the display rate.
// Pausing before letting go should remove the throw but preserve rotation.
function trackVelocity(state, grip, now) {
  const carry = Math.exp(-Math.max(0, now - grip.last - 16) / 25)
  const rx = grip.x + grip.offsetX - state.x
  const ry = grip.y + grip.offsetY - state.y
  state.vx = clamp(grip.vx * carry + ry * state.spin, WIDTH * 3.4)
  state.vy = clamp(grip.vy * carry - rx * state.spin, WIDTH * 2)
}

export default function Lanyard({ children, settings }) {
  const badge = useRef(null)
  const drag = useRef(null)
  const dragged = useRef(false)
  const body = useRef(null)
  const wake = useRef(null)
  const controls = useRef(settings)
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(reduced ? 0 : -window.innerHeight)
  const rotate = useMotionValue(0)
  const clasp = useRef(null)
  const path = useMotionValue('')

  useLayoutEffect(() => {
    function draw() {
      const state = body.current
      const { scale, drop } = state
      const rig = strapGeometry(state)
      x.set(state.x * scale)
      y.set((state.y - state.height - drop) * scale)
      rotate.set(state.angle * 180 / Math.PI)
      clasp.current.style.transform = `translate(${rig.x * scale}px, ${(rig.y - drop) * scale}px) rotate(${rig.angle}rad) scale(${scale})`
      path.set(rig.path)
    }

    function tick({ delta, timestamp }) {
      const state = body.current
      const grip = drag.current
      const options = controls.current
      const blowing = options.wind || options.gustAt !== null
      const wind = blowing ? state.windScale * windForce(options, timestamp, options.gustAt) : 0
      const dt = Math.min(delta, 50) / 1000
      if (reduced) {
        if (!grip) {
          const decay = Math.exp(-dt * 36)
          const lean = clamp(wind * .008, 36)
          state.x = lean + (state.x - lean) * decay
          state.y = state.height + (state.y - state.height) * decay
        }
      } else if (!grip || dragged.current) {
        if (grip) trackVelocity(state, grip, timestamp)
        advance(state, dt, grip, options, wind)
      }
      if (!blowing && !grip && isSettled(state)) {
        Object.assign(state, restingBadge(state.height))
        cancelFrame(tick)
      }
      draw()
    }

    const node = badge.current
    const measure = () => {
      const scale = node.offsetWidth / WIDTH
      const height = (node.offsetTop + node.offsetHeight / 2) / scale
      // Keep the badge within reach when a tall phone has little lateral space.
      const windScale = Math.min(1, node.parentElement.clientWidth / node.parentElement.clientHeight)
      if (body.current) body.current.windScale = windScale
      if (body.current?.scale === scale && body.current.height === height) return
      cancelFrame(tick)
      if (drag.current) dragged.current = true
      drag.current = null
      const initial = !body.current && !reduced ? fallingBadge(height) : restingBadge(height)
      body.current = { ...initial, scale, windScale }
      draw()
      if (initial.drop || controls.current.wind || controls.current.gustAt !== null) wake.current()
    }
    wake.current = () => frame.update(tick, true)
    const observer = new ResizeObserver(measure)
    measure()
    observer.observe(node)
    observer.observe(node.parentElement)
    return () => {
      cancelFrame(tick)
      observer.disconnect()
      body.current = null
    }
  }, [x, y, rotate, path, reduced])

  // Live changes must not restart an ongoing swing or release a held card.
  useLayoutEffect(() => {
    if (settings.resetId !== controls.current.resetId && !drag.current) {
      Object.assign(body.current, restingBadge(body.current.height))
    }
    controls.current = settings
    wake.current()
  }, [settings])

  function grab(event) {
    if (drag.current || event.button !== 0 || !event.isPrimary) return
    const target = event.target.closest('a, button') ?? event.currentTarget
    target.setPointerCapture(event.pointerId)
    dragged.current = false
    const state = body.current
    const rect = badge.current.getBoundingClientRect()
    // On narrow screens the panel scales the entire scene around the anchor.
    const scene = badge.current.parentElement
    const scale = state.scale * scene.getBoundingClientRect().width / scene.offsetWidth
    state.vx = state.vy = state.spin = 0
    drag.current = {
      id: event.pointerId,
      scale,
      startX: state.x,
      startY: state.y - state.height,
      x: state.x,
      y: state.y,
      vx: 0,
      vy: 0,
      offsetX: (event.clientX - rect.left - rect.width / 2) / scale,
      offsetY: (event.clientY - rect.top - rect.height / 2) / scale,
      angle: state.angle,
      left: event.clientX,
      top: event.clientY,
      last: event.timeStamp,
    }
  }

  function move(event) {
    const grip = drag.current
    if (grip?.id !== event.pointerId) return
    // Remember crossing the threshold even if the drag ends where it started.
    if (!dragged.current) {
      const distance = Math.hypot(event.clientX - grip.left, event.clientY - grip.top)
      if (distance < (event.pointerType === 'touch' ? 8 : 5)) return
      dragged.current = true
    }
    const state = body.current
    const room = state.height - .7 * WIDTH
    const dx = grip.startX + (event.clientX - grip.left) / grip.scale
    const dy = grip.startY + (event.clientY - grip.top) / grip.scale
    const reach = Math.min(badge.current.parentElement.clientWidth * .35 / grip.scale, WIDTH * .84)
    const horizontal = Math.max(Math.abs(grip.startX), reach)
    const vertical = Math.max(Math.abs(grip.startY), room * .5)
    const prevX = grip.x
    const prevY = grip.y
    grip.x = stretch(dx, horizontal, Math.max(1, reach + WIDTH * .35 - horizontal))
    grip.y = state.height + stretch(dy, vertical, Math.max(1, room * .88 - vertical))
    placeInHand(state, grip)
    const dt = Math.max(1, event.timeStamp - grip.last) / 1000
    const weight = 1 - Math.exp(-dt * 30)
    grip.vx += ((grip.x - prevX) / dt - grip.vx) * weight
    grip.vy += ((grip.y - prevY) / dt - grip.vy) * weight
    grip.last = event.timeStamp
    wake.current()
  }

  function release(event) {
    if (drag.current?.id !== event.pointerId) return
    const state = body.current
    if (!reduced && dragged.current && event.type === 'pointerup') {
      trackVelocity(state, drag.current, event.timeStamp)
    } else {
      state.vx = state.vy = state.spin = 0
    }
    drag.current = null
    wake.current()
  }

  function guardClick(event) {
    // Keyboard and assistive clicks have no pointer gesture.
    if (event.detail === 0 || !dragged.current) return
    event.preventDefault()
    event.stopPropagation()
  }

  function nudge(event) {
    const keys = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }
    const direction = keys[event.key]
    if (!direction || drag.current || event.repeat) return
    event.preventDefault()
    const state = body.current
    if (reduced) {
      state.x = direction[0] * 10
      state.y = state.height + direction[1] * 10
    } else {
      state.vx = clamp(state.vx + direction[0] * WIDTH * 2.6, WIDTH * 3.4)
      state.vy = clamp(state.vy + direction[1] * WIDTH * 2, WIDTH * 2)
    }
    wake.current()
  }

  return (
    <>
      <motion.article
        ref={badge}
        className="badge"
        aria-label="Profile badge"
        style={{ x, y, rotate }}
        onClickCapture={guardClick}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onKeyDown={nudge}
      >
        {children}
      </motion.article>
      <span id="instructions" className="sr-only">Press Enter or Space to flip. Drag the badge or use the arrow keys to swing it.</span>
      <svg className="lanyard" aria-hidden="true">
        <g ref={clasp}>
          <Hardware path={path} />
        </g>
      </svg>
    </>
  )
}
