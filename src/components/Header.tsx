import { useTheme } from '@/context/ThemeContext'
import { Download } from 'lucide-react'
import type { CSSProperties } from 'react'
import { useEffect, useState } from 'react'
import '../styles/menu.css'
import Illustration from './Illustration'

const ROOMS = [
  { id: 'hero', label: 'Home', thumb: '/surreal/fogroad-monolith.webp' },
  {
    id: 'outlift',
    label: 'Outlift',
    thumb: '/surreal/pool_indoor-outlift.webp',
  },
  { id: 'projects', label: 'Projects', thumb: '/surreal/pier-remnant.webp' },
  {
    id: 'experiences',
    label: 'Experiences',
    thumb: '/surreal/corridor-nomad.webp',
  },
  { id: 'tech', label: 'Skills', thumb: '/surreal/spiral-monolith.webp' },
  { id: 'about', label: 'About Me', thumb: '/surreal/fogtrees-nomad.webp' },
  { id: 'closing', label: "Let's Talk", thumb: '/surreal/clouds-remnant.webp' },
]

function useActiveRoom() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    )
    ROOMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return active
}

export default function Header() {
  const { theme } = useTheme()
  const active = useActiveRoom()
  const [isOpen, setIsOpen] = useState<boolean>(false)

  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  return (
    <>
      <nav className={`nav-absolute ${theme}`}>
        <button
          className="menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open the site directory"
          aria-expanded={isOpen}
          aria-controls="site-directory"
        >
          <Illustration name="menu" className="menu-icon" />
        </button>
      </nav>

      <div
        className={`menu-backdrop ${isOpen ? 'open' : ''}`}
        onClick={closeMenu}
      />

      <aside
        id="site-directory"
        className={`menu-overlay ${theme} ${isOpen ? 'open' : ''}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="menu-top">
          <p className="menu-heading">Directory</p>
          <button
            className="close-btn"
            onClick={closeMenu}
            aria-label="Close the site directory"
          >
            <Illustration name="close" className="menu-icon" />
          </button>
        </div>

        <nav className="menu-nav" aria-label="Sections">
          {ROOMS.map((room, index) => (
            <a
              key={room.id}
              href={`#${room.id}`}
              className={`menu-link ${active === room.id ? 'is-active' : ''}`}
              aria-current={active === room.id ? 'location' : undefined}
              onClick={closeMenu}
              style={{ '--i': index } as CSSProperties}
            >
              <span className="menu-thumb">
                <img src={room.thumb} alt="" loading="lazy" />
              </span>
              <span className="menu-label">{room.label}</span>
            </a>
          ))}
        </nav>

        <div className="menu-footer">
          <a href="/Evan-Baron-CV.pdf" download className="menu-cv">
            <Download size={18} aria-hidden="true" />
            Download Résumé
          </a>
          <div className="menu-socials">
            <a
              href="mailto:evan.baron@outlook.fr"
              aria-label="Email Evan Baron"
            >
              <Illustration name="mail" className="menu-social-icon" />
            </a>
            <a
              href="https://github.com/EvanBaron"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Illustration name="github" className="menu-social-icon" />
            </a>
            <a
              href="https://www.linkedin.com/in/evan-baron-89ba57302/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Illustration name="linkedin" className="menu-social-icon" />
            </a>
          </div>
        </div>
      </aside>
    </>
  )
}
