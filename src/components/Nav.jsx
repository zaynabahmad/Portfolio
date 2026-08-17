import { useEffect, useState } from 'react'

export default function Nav({ page, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-bg/85 backdrop-blur-md border-b border-panel-border' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 sm:px-8 h-16">
        <button
          onClick={() => onNavigate('home')}
          className="font-display font-semibold text-text tracking-tight text-xl"
        >
          Zaynap Ahmad
        </button>
        <div className="flex items-center gap-1 font-mono text-base">
          <button
            onClick={() => onNavigate('home')}
            className={`px-4 py-2 rounded-full transition-colors ${
              page === 'home' ? 'text-accent' : 'text-muted hover:text-text'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('projects')}
            className={`px-4 py-2 rounded-full transition-colors ${
              page === 'projects' ? 'text-accent' : 'text-muted hover:text-text'
            }`}
          >
            Projects
          </button>
        </div>
      </nav>
    </header>
  )
}
