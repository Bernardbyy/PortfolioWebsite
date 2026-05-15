import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-900/90 backdrop-blur-md border-b border-dark-600/60'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" className="text-xl font-bold gradient-text font-mono tracking-tight">
            bernard.
          </a>

          <div className="flex items-center gap-3">
            <a
              href="#projects"
              className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors px-3 py-1.5"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-sm font-medium px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors duration-200"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
