// Work in the clasp artwork's coordinates, with the ceiling anchor at (0, 0).
export const WIDTH = 360
const ARM = WIDTH * .62 // Center of mass to eyelet
const INERTIA = (WIDTH ** 2 + (WIDTH * 1.4) ** 2) / 12
const GRAVITY = 11000
const STIFFNESS = 1250
const CLIP = 88

export const defaults = {
  gravity: 1, damping: 1, stiffness: 1, mass: 1,
  wind: false, speed: 30, direction: -1,
}
export const GUST_MS = 1200

// Wind pressure rises with speed. Limit the force relative to the weight
// so even the lightest badge in low gravity stays within reach.
export function windForce(settings, now, gustAt = null) {
  const { wind, speed, direction, mass, gravity } = settings
  const t = now / 1000
  const breeze = wind ? .8 + .15 * Math.sin(t * 2.1) + .08 * Math.sin(t * 3.7) : 0
  const age = gustAt === null ? 1 : Math.max(0, (now - gustAt) / GUST_MS)
  const gust = age < 1 ? Math.sin(Math.PI * age) ** 4 : 0
  const pressure = (speed / 48) ** 2 / (mass * gravity)
  const strength = (.35 * breeze + .65 * gust) * (1 - Math.exp(-pressure))
  return direction * GRAVITY * gravity * strength
}

export const clamp = (x, limit) => Math.max(-limit, Math.min(limit, x))

export function restingBadge(height) {
  return {
    height, x: 0, y: height, angle: 0, drop: 0,
    vx: 0, vy: 0, spin: 0, bend: 0, bendSpeed: 0, foldSide: 1,
  }
}

export function fallingBadge(height) {
  return { ...restingBadge(height), drop: height + WIDTH * .8, x: -28, angle: .075 }
}

function eyelet(body) {
  const x = body.x + ARM * Math.sin(body.angle)
  const y = body.y - ARM * Math.cos(body.angle)
  return { x, y, length: Math.hypot(x, y) }
}

// The strap can pull, but a slack strap never pushes. Apply the force at
// the eyelet so the badge can rotate independently of the line to the anchor.
function swing(body, dt, settings, wind) {
  const gravity = GRAVITY * settings.gravity
  const spring = settings.stiffness / settings.mass
  const eye = eyelet(body)
  const length = Math.max(eye.length, 1)
  const nx = eye.x / length
  const ny = eye.y / length
  const extension = eye.length - (body.height - ARM)
  const lever = ARM * (nx * Math.cos(body.angle) + ny * Math.sin(body.angle))
  const speed = nx * body.vx + ny * body.vy + lever * body.spin
  // Preload balances the weight at rest. Limit the kick after a long pull.
  const elastic = gravity + STIFFNESS * spring * extension
  const tension = elastic <= 0 ? 0 : Math.max(0, Math.min(4 * gravity, elastic) + 44 * Math.sqrt(spring) * speed)
  // Friction in the swivel resists twisting relative to the swing.
  const swingRate = (body.x * body.vy - body.y * body.vx) / (body.x ** 2 + body.y ** 2)
  const friction = 6 * (body.spin - swingRate)
  const drag = settings.damping / Math.sqrt(settings.mass)
  body.vx += (wind - tension * nx - 1.55 * drag * body.vx) * dt
  body.vy += (gravity - tension * ny - 1.55 * drag * body.vy) * dt
  body.spin -= (tension * lever / INERTIA + 2.8 * drag * body.spin + friction) * dt
  body.x += body.vx * dt
  body.y += body.vy * dt
  body.angle += body.spin * dt
}

// Model the ribbon's first bending mode. Its lower end lags the eyelet
// during a flick, straightens under load, and folds sideways when lifted.
function flex(body, dt, settings, wind) {
  const eye = eyelet(body)
  const slack = Math.max(0, body.height - ARM - eye.length)
  const direction = -Math.atan2(eye.x, eye.y)
  const sideways = body.vx * Math.cos(direction) + body.vy * Math.sin(direction)
    + ARM * body.spin * Math.cos(body.angle - direction)
  if (slack < 2 && Math.abs(eye.x) > 8) body.foldSide = -Math.sign(eye.x)
  const fold = body.foldSide * Math.sqrt(slack / WIDTH)
  const target = clamp(.26 * direction + fold - sideways * .00022 + .5 * wind / GRAVITY, .55)
  body.bendSpeed += (300 * settings.stiffness * (target - body.bend)
    - 24 * Math.sqrt(settings.stiffness) * body.bendSpeed) * dt
  body.bend += body.bendSpeed * dt
}

export function advance(body, elapsed, held, settings = defaults, wind = 0) {
  // Substep the stiff tether even on slower displays.
  const steps = Math.max(1, Math.ceil(elapsed * 240))
  const dt = elapsed / steps
  for (let i = 0; i < steps; i++) {
    // Feed the whole ribbon down from above the viewport. When it catches,
    // the same velocity loads the strap spring and starts the first swing.
    if (body.drop > 0 && !held) {
      body.vy = Math.min(2200, body.vy + GRAVITY * settings.gravity * dt)
      body.drop = Math.max(0, body.drop - body.vy * dt)
      continue
    }
    if (held) {
      const target = -Math.atan2(held.x, held.y) * .83
      body.spin += (185 * (target - body.angle) - 23 * body.spin) * dt
      body.angle += body.spin * dt
      placeInHand(body, held)
    } else {
      swing(body, dt, settings, wind)
    }
    flex(body, dt, settings, wind)
  }
}

// Keep the grabbed point under the pointer as the badge turns.
export function placeInHand(body, grip) {
  const angle = body.angle - grip.angle
  const sin = Math.sin(angle)
  const shift = 1 - Math.cos(angle)
  body.x = grip.x + grip.offsetX * shift + grip.offsetY * sin
  body.y = Math.max(ARM + CLIP + 26, grip.y + grip.offsetY * shift - grip.offsetX * sin)
}

export function isSettled(body) {
  return body.drop === 0 && Math.abs(body.x) < .15 && Math.abs(body.y - body.height) < .15
    && Math.abs(body.angle) < .0006 && Math.abs(body.spin) < .003
    && Math.hypot(body.vx, body.vy) < 1 && Math.abs(body.bend) < .002
}

export function strapGeometry(body) {
  const eye = eyelet(body)
  const angle = -Math.atan2(eye.x, eye.y) + body.bend
  // Draw in the clasp's frame. The top is always the inverse transform
  // of the fixed anchor, and the final tangent runs into the metal loop.
  const ax = -eye.length * Math.sin(body.bend)
  const ay = -eye.length * Math.cos(body.bend)
  const span = Math.hypot(ax, ay + CLIP)
  const handle = Math.max(14, span * .44)
  const tx = Math.sin(angle)
  const ty = Math.cos(angle)
  const path = `M${ax - tx * 32} ${ay - ty * 32} L${ax} ${ay} ` +
    `C${ax + tx * handle} ${ay + ty * handle}, 0 ${-CLIP - handle}, 0 ${-CLIP} L0 -74`
  return { x: eye.x, y: eye.y, angle, path }
}
