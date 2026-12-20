import { useEffect, useRef, useState } from 'react'
import { IconBrandLinkedin, IconBrandX, IconBrandGithub, IconBrandInstagram } from '@tabler/icons-react'
import { FileText, ArrowUpRight, Copy, Check } from 'lucide-react'
import { DATA } from '@/data/resume'

const { email, social } = DATA.contact
const links = [
  { label: 'LinkedIn', handle: 'karan9m', href: social.LinkedIn.url, icon: IconBrandLinkedin },
  { label: 'X', handle: '@karandotcom', href: social.X.url, icon: IconBrandX },
  { label: 'GitHub', handle: 'karan9m', href: social.GitHub.url, icon: IconBrandGithub },
  { label: 'Instagram', handle: '@9__karan', href: 'https://instagram.com/9__karan', icon: IconBrandInstagram },
  { label: 'Resume', handle: 'PDF', href: '/resume/Karan_Mavadiya_Product_Engineer.pdf', icon: FileText },
]

export default function ContactDetails() {
  const [status, setStatus] = useState('')
  const timer = useRef(null)
  const address = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied')
    } catch {
      window.getSelection()?.selectAllChildren(address.current)
      setStatus('Select and copy manually')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 2000)
  }

  const CopyIcon = status === 'Copied' ? Check : Copy
  return (
    <section className="contacts" aria-label="Contact details">
      <h2>Let’s<br />connect</h2>
      <div className="email-row">
        <a ref={address} href={`mailto:${email}`} draggable={false}>{email}</a>
        <button type="button" onClick={copyEmail} aria-label="Copy email address">
          <CopyIcon size="1.15em" aria-hidden="true" />
        </button>
        <span className="copy-status" role="status">{status}</span>
      </div>
      <ul>
        {links.map(({ label, handle, href, icon: Icon }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" draggable={false}>
              <Icon size="1.25em" strokeWidth={1.8} aria-hidden="true" />
              {label}
              <span>{handle}</span>
              <ArrowUpRight size="1.1em" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
