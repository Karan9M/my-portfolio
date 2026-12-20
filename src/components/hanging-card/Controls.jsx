import { useEffect, useState } from 'react'
import { SlidersHorizontal, Wind, ArrowLeft, ArrowRight, RotateCcw, X } from 'lucide-react'
import { defaults, GUST_MS } from './badgePhysics'

const sliders = [
  { id: 'gravity', label: 'Gravity', min: .25, max: 2, unit: ' g' },
  { id: 'damping', label: 'Damping', min: .2, max: 3 },
  { id: 'stiffness', label: 'Stiffness', min: .25, max: 2.5 },
  { id: 'mass', label: 'Badge mass', min: .5, max: 2 },
]

function Icon({ icon: Glyph, size = 18 }) {
  return <Glyph size={size} strokeWidth={1.8} aria-hidden="true" />
}

function Slider({ id, label, value, min, max, step = .05, unit = '×', onChange }) {
  const text = value.toFixed(step === 1 ? 0 : 2) + unit
  return (
    <label className="slider">
      {label}<span aria-hidden="true">{text}</span>
      <input
        type="range" min={min} max={max} step={step} value={value}
        aria-valuetext={text}
        style={{ '--fill': `${100 * (value - min) / (max - min)}%` }}
        onChange={event => onChange(id, event.target.valueAsNumber)}
      />
    </label>
  )
}

export default function Controls({ ref, open, onClose, settings, setSettings }) {
  const [tab, setTab] = useState('physics')
  const { wind, direction, speed, gustAt } = settings

  function update(key, value) {
    setSettings(previous => ({ ...previous, [key]: value }))
  }

  function reset() {
    setSettings(previous => ({ ...defaults, gustAt: null, resetId: previous.resetId + 1 }))
  }

  useEffect(() => {
    if (gustAt === null) return
    const timer = setTimeout(() => {
      setSettings(previous => ({ ...previous, gustAt: null }))
    }, GUST_MS)
    return () => clearTimeout(timer)
  }, [gustAt, setSettings])

  const windSwitch = (
    <button type="button" className="wind-switch" role="switch" aria-label="Continuous wind"
      title="Continuous wind" aria-checked={wind} onClick={() => update('wind', !wind)} />
  )

  return (
    <aside id="badge-controls" ref={ref} tabIndex={-1} aria-label="Physics and wind controls" inert={!open}
      data-tab={tab} onKeyDown={event => { if (event.key === 'Escape') onClose() }}>
      <div className="panel-bar">
        <div className="panel-tabs">
          <button type="button" aria-pressed={tab === 'physics'} onClick={() => setTab('physics')}>
            <Icon icon={SlidersHorizontal} />Physics
          </button>
          <button type="button" aria-pressed={tab === 'wind'} onClick={() => setTab('wind')}>
            <Icon icon={Wind} />Wind
          </button>
        </div>
        <button className="panel-icon" type="button" aria-label="Reset all controls" title="Reset all controls" onClick={reset}>
          <Icon icon={RotateCcw} size={17} />
        </button>
        <button className="panel-icon" type="button" aria-label="Close controls" title="Close controls" onClick={onClose}>
          <Icon icon={X} size={17} />
        </button>
      </div>
      <div className="physics-settings">
        {sliders.map(slider => (
          <Slider key={slider.id} {...slider} value={settings[slider.id]} onChange={update} />
        ))}
      </div>
      <div className="wind-settings">
        <div className="wind-heading">
          <span>Continuous wind</span>
          {windSwitch}
        </div>
        <Slider id="speed" label="Wind speed" min={5} max={80} step={1} unit=" km/h" value={speed} onChange={update} />
        <div className="wind-actions">
          <div className="direction" role="group" aria-label="Wind direction">
            {[-1, 1].map(sign => {
              const label = sign === -1 ? 'Blow left' : 'Blow right'
              return (
                <button key={sign} type="button" aria-pressed={direction === sign} aria-label={label}
                  title={label} onClick={() => update('direction', sign)}>
                  <Icon icon={sign === -1 ? ArrowLeft : ArrowRight} size={19} />
                </button>
              )
            })}
          </div>
          <button className="gust" data-direction={direction} type="button" title="Send a short gust" onClick={() => update('gustAt', performance.now())}>
            <Icon icon={Wind} size={18} />Blow wind
            {gustAt !== null && <i key={gustAt} style={{ animationDuration: `${GUST_MS}ms` }} />}
          </button>
        </div>
      </div>
    </aside>
  )
}

export function WindTrails({ settings: { wind, speed, direction, gustAt } }) {
  if (!wind && gustAt === null) return null
  return (
    <svg className="wind-trails" viewBox="0 0 1200 650" preserveAspectRatio="none"
      aria-hidden="true" style={{ transform: `scaleX(${direction})`, '--period': `${2.4 - speed * .02}s` }}>
      <path d="M-50 126 Q240 128 390 158 T760 144 T1250 120" />
      <path d="M-50 206 Q210 142 510 211 T960 191 T1250 164" />
      <path d="M-50 218 Q210 154 510 223 T960 203 T1250 176" />
      <path d="M-50 335 Q140 286 310 319 C455 348 372 405 349 363 S470 301 600 315 T1250 355" />
      <path d="M-50 397 Q420 477 660 404 T1250 419" />
      <path d="M-50 479 Q190 458 510 515 T950 513 T1250 484" />
      <path d="M-50 495 Q190 474 510 531 T950 529 T1250 500" />
    </svg>
  )
}
