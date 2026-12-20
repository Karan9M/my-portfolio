import { motion } from 'motion/react'

export default function Hardware({ path }) {
  return (
    <>
      <defs>
        <linearGradient id="metal">
          <stop stopColor="#161717" />
          <stop offset=".09" stopColor="#848586" />
          <stop offset=".19" stopColor="#efefee" />
          <stop offset=".3" stopColor="#8a8b8a" />
          <stop offset=".43" stopColor="#424445" />
          <stop offset=".64" stopColor="#1a1c1e" />
          <stop offset=".88" stopColor="#96989a" />
          <stop offset="1" stopColor="#242627" />
        </linearGradient>
        <linearGradient id="edge" x2="0" y2="1">
          <stop stopColor="#e0e0df" />
          <stop offset=".28" stopColor="#434343" />
          <stop offset=".6" stopColor="#19191a" />
          <stop offset=".93" stopColor="#9a9b9c" />
          <stop offset="1" stopColor="#333" />
        </linearGradient>
        <pattern id="weave" patternUnits="userSpaceOnUse" width="4" height="3">
          <path stroke="#fff" strokeOpacity=".14" strokeWidth=".75" d="M-1 3 1 0M1 3 3 0M3 3 5 0" />
          <path stroke="#000" strokeOpacity=".55" d="M0 3H4" />
        </pattern>
        <motion.path id="strap" d={path} />
        <path id="loop" d="M-19 -88H19Q29 -88 29 -77V-72Q29 -57 12 -57H-12Q-29 -57 -29 -72V-77Q-29 -88 -19 -88Z"/>
        <path id="hook" d="M2 -37C1 -28 9 -17 9 -7Q9 5 1 5Q-5 5 -5 0"/>
      </defs>

      <g fill="none">
        <use href="#loop" stroke="#050506" strokeWidth="7"/>
        <use href="#loop" stroke="url(#edge)" strokeWidth="5"/>
        <use href="#loop" stroke="url(#metal)" strokeWidth="2.6"/>
        <use href="#strap" stroke="#060607" strokeWidth="42"/>
        <use href="#strap" stroke="#373739" strokeWidth="40"/>
        <use href="#strap" stroke="#18181a" strokeWidth="38"/>
        <use href="#strap" stroke="#070708" strokeWidth="32"/>
        <use href="#strap" stroke="#18181a" strokeWidth="30"/>
      </g>
      <text fill="#eeeeea" fontFamily="var(--font-display), sans-serif" fontWeight="900" fontSize="12.8"
        textAnchor="end" dy="4.6" letterSpacing="-.25">
        <textPath href="#strap" startOffset="100%" dx="-12">
          <tspan fill="#bbb">✳</tspan>　KARAN MAVADIYA　<tspan fill="#bbb">✳</tspan>　KARAN MAVADIYA　
        </textPath>
      </text>
      <use href="#strap" fill="none" stroke="url(#weave)" strokeWidth="39"/>
      <rect x="-20" y="-81" width="40" height="10" rx="2" fill="#0e0e0f"/>
      <path d="M-19 -79H19M-18 -76H18" stroke="#353537" strokeDasharray="2 1"/>
      <path d="M-19 -72H19" stroke="#000" strokeWidth="2"/>

      <g stroke="#080809" strokeLinejoin="round" fill="url(#metal)">
        <rect x="-12" y="-61" width="24" height="12" rx="4"/>
        <rect x="-7" y="-50" width="14" height="10" rx="2"/>
        <rect x="-10" y="-45" width="20" height="5" rx="2"/>
        <path d="M-3 -41Q-13 -31 -10 -17L-8 -12L-5 -12Q-10 -29 5 -35L6 -40Z"/>
        <path d="M-9 -25L-13 -18L-15 -19L-11 -30Z"/>
        <path d="M-7 -13L-4 0" stroke="url(#metal)" strokeWidth="3"/>
      </g>
      <g fill="none" strokeLinecap="round">
        <use href="#hook" stroke="#070708" strokeWidth="8"/>
        <use href="#hook" stroke="url(#edge)" strokeWidth="5.5"/>
        <use href="#hook" stroke="url(#metal)" strokeWidth="2"/>
      </g>
    </>
  )
}
