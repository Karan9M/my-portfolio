import assert from 'node:assert/strict'
import test from 'node:test'
import { advance, defaults, fallingBadge, GUST_MS, isSettled, restingBadge, strapGeometry, windForce, WIDTH } from '../src/components/hanging-card/badgePhysics.js'

test('the badge drops from above the screen, loads the strap and swings to rest', () => {
  for (const height of [370, 430, 545]) for (const hz of [30, 60, 144]) {
    const badge = fallingBadge(height)
    assert.ok(badge.y - badge.drop < -WIDTH * .7)
    let bounce = 0
    let swing = 0
    for (let frame = 0; frame < hz; frame++) {
      const previous = badge.drop
      advance(badge, 1 / hz)
      assert.ok(badge.drop >= 0 && badge.drop <= previous)
      bounce = Math.max(bounce, badge.y - height)
      swing = Math.max(swing, badge.x)
    }
    assert.equal(badge.drop, 0)
    assert.ok(bounce > 10 && bounce < 45)
    assert.ok(swing > 5)
    advance(badge, 8)
    assert.ok(isSettled(badge))
  }
})

test('lifting adds slack and a sideways pull bends the strap without moving the grabbed point', () => {
  const badge = restingBadge(430)
  const grip = { x: 0, y: 354, angle: 0, offsetX: 36, offsetY: 112 }
  advance(badge, 1, grip)
  assert.ok(Math.abs(badge.bend) > .2)
  grip.x = 185
  grip.y = 430
  advance(badge, 1, grip)
  assert.ok(Math.abs(badge.bend) > .05)
  const sin = Math.sin(badge.angle)
  const cos = Math.cos(badge.angle)
  const x = badge.x + grip.offsetX * cos - grip.offsetY * sin
  const y = badge.y + grip.offsetX * sin + grip.offsetY * cos
  assert.ok(Math.abs(x - grip.x - grip.offsetX) < .001)
  assert.ok(Math.abs(y - grip.y - grip.offsetY) < .001)
})

test('a sideways release swings past center with diminishing arcs', () => {
  const badge = restingBadge(430)
  const grip = { x: 200, y: 430, angle: 0, offsetX: 0, offsetY: 0 }
  advance(badge, 1, grip)
  const turns = []
  for (let i = 0; i < 600; i++) {
    const vx = badge.vx
    advance(badge, 1 / 60)
    if (vx * badge.vx < 0) turns.push(badge.x)
  }
  assert.ok(turns[0] < -40 && turns[1] > 10 && turns[2] < 0)
  assert.ok(Math.abs(turns[0]) > turns[1] && turns[1] > Math.abs(turns[2]))
  assert.ok(isSettled(badge))
})

test('the clasp remains attached and the ceiling anchor fixed during a throw', () => {
  for (const height of [370, 430, 545]) {
    const badge = { ...restingBadge(height), vx: 1050, vy: -400 }
    for (let i = 0; i < 300; i++) {
      advance(badge, 1 / 30)
      const { x, y, angle, path } = strapGeometry(badge)
      const [ax, ay] = path.split(' L')[1].split(' ').slice(0, 2).map(Number)
      const dx = x + ax * Math.cos(angle) - ay * Math.sin(angle)
      const dy = y + ax * Math.sin(angle) + ay * Math.cos(angle)
      assert.ok(Math.hypot(dx, dy) < .001)
      assert.ok(Math.abs(Math.hypot(x - badge.x, y - badge.y) - 360 * .62) < .001)
    }
    assert.ok(isSettled(badge))
  }
})

test('a fast flick carries farther than a slow one at different refresh rates', () => {
  function excursion(vx, hz) {
    const badge = { ...restingBadge(430), vx }
    let peak = 0
    for (let i = 0; i < hz; i++) {
      advance(badge, 1 / hz)
      peak = Math.max(peak, badge.x)
    }
    return peak
  }
  assert.ok(excursion(800, 60) > excursion(400, 60) * 1.5)
  assert.ok(Math.abs(excursion(800, 30) - excursion(800, 144)) < 2)
})

test('gusts start and end at zero and can be added to steady wind', () => {
  const peak = GUST_MS / 2
  assert.equal(Math.abs(windForce(defaults, peak)), 0)
  assert.equal(Math.abs(windForce(defaults, 0, 0)), 0)
  assert.equal(Math.abs(windForce(defaults, GUST_MS, 0)), 0)
  const held = { ...defaults, wind: true }
  const steady = windForce(held, peak)
  assert.ok(steady < 0)
  assert.ok(windForce(held, peak, 0) < steady)
  assert.ok(windForce(held, peak, 0) < windForce(defaults, peak, 0))
  assert.equal(windForce(held, 2000, 0), windForce(held, 2000))
})

test('reversing wind reverses force, and heavier badges resist it', () => {
  const wind = { ...defaults, wind: true, direction: 1 }
  const normal = windForce(wind, 100)
  assert.ok(normal > 0)
  assert.equal(windForce({ ...wind, direction: -1 }, 100), -normal)
  assert.ok(windForce({ ...wind, speed: 60 }, 100) > normal)
  assert.ok(windForce({ ...wind, mass: 2 }, 100) < normal)
})

test('gravity, stiffness and damping change the response of a moving badge', () => {
  function simulate(initial, options, duration) {
    const badge = { ...restingBadge(430), ...initial }
    advance(badge, duration, null, { ...defaults, ...options })
    return badge
  }
  const falling = gravity => simulate({ y: 360 }, { gravity }, .05).y
  const stretched = stiffness => simulate({ y: 440 }, { stiffness }, .025).y
  const thrown = damping => simulate({ vx: 700 }, { damping }, .3).x
  assert.ok(falling(2) > falling(.25))
  assert.ok(stretched(2.5) < stretched(.25))
  assert.ok(thrown(3) < thrown(.2))
})

test('extreme settings remain stable after repeated gusts and a wind reversal', () => {
  for (const gravity of [.25, 2]) for (const mass of [.5, 2]) {
    for (const damping of [.2, 3]) for (const stiffness of [.25, 2.5]) {
      const settings = { ...defaults, wind: true, speed: 80, gravity, mass, damping, stiffness }
      const badge = restingBadge(430)
      for (let i = 0; i < 160; i++) {
        const time = i * 50
        if (i === 80) settings.direction = 1
        advance(badge, .05, null, settings, windForce(settings, time, time - time % 2000))
        assert.ok(Number.isFinite(badge.x) && Math.abs(badge.angle) < Math.PI)
      }
      advance(badge, 10)
      assert.ok(isSettled(badge))
    }
  }
})
