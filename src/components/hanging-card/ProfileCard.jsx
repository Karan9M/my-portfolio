// Adapted from the supplied React Bits ProfileCard (JavaScript + CSS).
import Image from 'next/image'
import { useRef, useState } from 'react'
import { motion, useSpring, useTransform, useReducedMotion } from 'motion/react'
import { IconBrandPython, IconBrandJavascript, IconDatabase } from '@tabler/icons-react'
import ContactDetails from './ContactDetails'

const icons = { Python: IconBrandPython, JavaScript: IconBrandJavascript, SQL: IconDatabase }
const spring = { stiffness: 150, damping: 19 }
const normalize = (offset, size) => Math.max(-1, Math.min(1, 2 * offset / size - 1))

function Face({ back = false, hidden, children }) {
  return (
    <div className={`profile-card__body ${back ? 'back' : 'front'}`} inert={hidden}>
      <span className="profile-card__sheen" />
      <span className="profile-card__holo">
        <span className="profile-card__holo-glow" />
        <span className="profile-card__holo-shift" />
      </span>
      <span className="eyelet" />
      <svg className="star" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M20 0V40M0 20H40M6 6L34 34M6 34L34 6" stroke="currentColor" strokeWidth="6" />
      </svg>
      {children}
      <span className="profile-card__glare" />
      <span className="profile-card__shade" />
      <span className="rim" />
    </div>
  )
}

export default function ProfileCard({
  name, title, skills, avatarUrl, tiltStrength = 7, parallax = 4, holo = 0.34, glare = 0.4,
}) {
  const root = useRef(null)
  const flipButton = useRef(null)
  const [flipped, setFlipped] = useState(false)
  const reduced = useReducedMotion()
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)
  const light = useSpring(0, { stiffness: 90, damping: 18 })
  const reach = useTransform(() => Math.min(1, Math.hypot(x.get(), y.get())))
  const style = {
    '--pc-pointer-x': useTransform(x, [-1, 1], ['0%', '100%']),
    '--pc-pointer-y': useTransform(y, [-1, 1], ['0%', '100%']),
    '--pc-band-x': useTransform(x, [-1, 1], ['35%', '65%']),
    '--pc-band-y': useTransform(y, [-1, 1], ['35%', '65%']),
    '--pc-shift-x': useTransform(x, v => `${v * parallax}px`),
    '--pc-shift-y': useTransform(y, v => `${v * parallax}px`),
    '--pc-reach': reach,
    '--pc-tilt': useTransform(() => light.get() * reach.get()),
    '--pc-active': light,
    '--pc-glare': glare,
    '--pc-holo': holo,
    rotateX: useTransform(y, v => v * tiltStrength),
    rotateY: useTransform(x, v => -v * tiltStrength),
  }

  function aim(event) {
    if (reduced || !event.isPrimary) return
    const rect = root.current.getBoundingClientRect()
    x.set(normalize(event.clientX - rect.left, rect.width))
    y.set(normalize(event.clientY - rect.top, rect.height))
    light.set(1)
  }

  function release() {
    x.set(0)
    y.set(0)
    light.set(0)
  }

  function onKeyDown(event) {
    if (event.key === 'Escape' && flipped) {
      flipButton.current.focus({ preventScroll: true })
      setFlipped(false)
    }
  }

  return (
    <div ref={root} className="profile-card" onKeyDown={onKeyDown}
      onPointerDown={aim} onPointerMove={aim}
      onPointerLeave={release} onPointerUp={release} onPointerCancel={release}>
      <button
        ref={flipButton}
        type="button"
        className="flip-target"
        aria-label={flipped ? 'Show profile' : 'Show contact details'}
        aria-describedby="instructions"
        onClick={() => setFlipped(value => !value)}
      />
      <motion.div className="card-tilt" style={style}>
        <motion.div
          className="card-turn"
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={reduced ? { duration: 0 } : { type: 'spring', duration: .56, bounce: 0 }}
        >
          <Face hidden={flipped}>
            <div className="printed-name">{name}</div>
            <Image className="profile-card__photo" alt="" src={avatarUrl} width={1090} height={1443}
              sizes="364px" priority draggable={false} />
            <p className="role">{title}</p>
            <ul className="skills" aria-label="Technical skills">
              {skills.map(skill => {
                const Icon = icons[skill]
                return (
                  <li key={skill}>
                    <Icon size="1.25em" strokeWidth={1.7} aria-hidden="true" />
                    {skill}
                  </li>
                )
              })}
            </ul>
          </Face>
          <Face back hidden={!flipped}>
            <ContactDetails />
          </Face>
        </motion.div>
      </motion.div>
    </div>
  )
}
