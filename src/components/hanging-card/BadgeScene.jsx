'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { SlidersHorizontal, Hand, FlipHorizontal2 } from 'lucide-react'
import { DATA } from '@/data/resume'
import Controls, { WindTrails } from './Controls'
import { defaults } from './badgePhysics'
import ProfileCard from './ProfileCard'
import Lanyard from './Lanyard'

export default function BadgeScene() {
  const [open, setOpen] = useState(false)
  const [settings, setSettings] = useState({ ...defaults, gustAt: null, resetId: 0 })
  const trigger = useRef(null)
  const panel = useRef(null)
  const wasOpen = useRef(open)

  useLayoutEffect(() => {
    const button = trigger.current
    const surface = panel.current
    const stage = surface.parentElement
    const card = stage.querySelector('.badge')
    // Layout offsets ignore the in-flight transform, including on a quick reversal.
    function measure() {
      const sx = button.offsetWidth / surface.offsetWidth
      const sy = button.offsetHeight / surface.offsetHeight
      const dx = button.offsetLeft - surface.offsetLeft
      const dy = button.offsetTop - surface.offsetTop
      surface.style.setProperty('--origin', `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`)
      surface.style.setProperty('--pill', `${button.offsetHeight / (2 * sx)}px / 50%`)
      // Fit the card above the panel without reserving space for the hidden hint.
      const bottom = card.offsetTop + card.offsetHeight
      const gap = Math.min(42, surface.offsetTop * .08)
      stage.style.setProperty('--compact-scale', Math.min(1, (surface.offsetTop - gap) / bottom))
    }
    const observer = new ResizeObserver(measure)
    measure()
    for (const element of [button, surface, stage, card]) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (open === wasOpen.current) return
    wasOpen.current = open
    const element = open ? panel.current : trigger.current
    element.focus({ preventScroll: true })
  }, [open])

  return (
    <MotionConfig reducedMotion="user">
      <div className="badge-stage" data-controls={open}>
        <button
          ref={trigger}
          className="controls-trigger" title="Physics and wind controls"
          type="button"
          aria-label="Physics and wind controls"
          aria-expanded={open}
          inert={open}
          aria-controls="badge-controls"
          onClick={() => setOpen(!open)}
        >
          <SlidersHorizontal size={18} strokeWidth={1.8} />
        </button>
        <div className="scene">
          <WindTrails settings={settings} />
          <Lanyard settings={settings}>
            <ProfileCard
              name={DATA.name}
              title="Full-Stack Engineer"
              skills={['Python', 'JavaScript', 'SQL']}
              avatarUrl="/karan-badge.png"
            />
          </Lanyard>
          <p className="hint" aria-hidden="true">
            <FlipHorizontal2 size={15} strokeWidth={1.7} />
            <span className="flip-hint">to flip</span>
            <span>·</span>
            <Hand size={15} strokeWidth={1.7} />
            Drag to play
          </p>
        </div>
        <Controls ref={panel} open={open} onClose={() => setOpen(false)} settings={settings} setSettings={setSettings} />
      </div>
    </MotionConfig>
  )
}
