import { useEffect, useRef, useState } from 'react'
import './HeaderNav.css'

const sections = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'trajetoria', label: 'Currículo' },
]

function HeaderNav() {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const locked = useRef(false)
  const lockTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const ids = ['home', ...sections.map((s) => s.id)]

    const observer = new IntersectionObserver(
      (entries) => {
        if (locked.current) return

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'home' ? null : entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      observer.disconnect()
      window.clearTimeout(lockTimer.current)
    }
  }, [])

  const handleClick = (id: string | null) => {
    setActiveSection(id)

    locked.current = true
    window.clearTimeout(lockTimer.current)
    lockTimer.current = window.setTimeout(() => {
      locked.current = false
    }, 900)
  }

  return (
    <header className="header">
      <a href="#home" className="header__logo" onClick={() => handleClick(null)}>
        ES
      </a>

      <nav className="header__nav" aria-label="Navegação principal">
        {sections.map((section, index) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`header__link header__link--${index} ${
              activeSection === section.id ? 'header__link--active' : ''
            }`}
            aria-current={activeSection === section.id ? 'true' : undefined}
            onClick={() => handleClick(section.id)}
          >
            {section.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default HeaderNav