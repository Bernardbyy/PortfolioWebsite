import { useEffect, useState } from 'react'

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

export default function ProjectModal({ project, onClose }) {
  const [zoomed, setZoomed] = useState(null)

  // Lock body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  // Escape closes the zoomed image first, then the modal
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (zoomed) setZoomed(null)
      else onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, zoomed])

  const { modal } = project

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center p-4 sm:p-8 overflow-y-auto"
      style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      {/* Modal panel — stop click propagation so clicking inside doesn't close */}
      <div
        className="relative w-full max-w-3xl my-auto bg-dark-800 border border-dark-600 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-200 transition-colors p-1 z-10"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="p-8 pb-6 border-b border-dark-600">
          <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-primary-700/20 text-primary-300 border border-primary-700/30 mb-4 inline-block">
            {project.industry}
          </span>
          <h2 className="text-2xl font-bold text-slate-100 mb-5 leading-snug pr-6">
            {project.title}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1.5">The Challenge</p>
              <p className="text-slate-400 text-sm leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <p className="text-xs font-mono text-primary-400 uppercase tracking-wider mb-1.5">The Outcome</p>
              <p className="text-slate-300 text-sm leading-relaxed">{project.result}</p>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-primary-600/15 text-primary-300 border border-primary-500/25 mt-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-400 inline-block" />
                {project.metric}
              </span>
            </div>
          </div>
        </div>

        {/* Walkthrough */}
        <div className="p-8">
          <h3 className="text-slate-200 font-semibold mb-6">
            How it works
          </h3>

          <div className="space-y-10">
            {modal.walkthrough.map((step, i) => (
              <div key={i}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-6 h-6 rounded-full bg-primary-600/30 border border-primary-500/40 text-primary-300 text-xs font-mono flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-slate-300 text-sm font-medium">{step.caption}</p>
                </div>
                <img
                  src={step.image}
                  alt={step.caption}
                  onClick={() => setZoomed(step.image)}
                  className="w-full rounded-lg border border-dark-500 object-cover cursor-zoom-in transition-opacity hover:opacity-90"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* GitHub link */}
          {modal.github && (
            <div className="mt-8 pt-6 border-t border-dark-600">
              <a
                href={modal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-primary-400 transition-colors font-mono"
              >
                <GitHubIcon />
                View on GitHub
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Zoomed image lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          style={{ backgroundColor: 'rgba(0,0,0,0.9)' }}
          onClick={(e) => { e.stopPropagation(); setZoomed(null) }}
        >
          <img
            src={zoomed}
            alt=""
            className="max-w-full max-h-full rounded-lg border border-dark-500 object-contain"
          />
        </div>
      )}
    </div>
  )
}
