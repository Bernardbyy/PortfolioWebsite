const benefits = [
  {
    title: 'Save hours every week',
    desc: 'Automate the repetitive tasks your team does manually — reports, replies, data entry.',
  },
  {
    title: 'Never miss a lead',
    desc: 'AI that responds to customers instantly, 24/7, even when your team is offline.',
  },
  {
    title: 'Make smarter decisions',
    desc: 'Get instant answers from your own business data — no spreadsheet digging required.',
  },
]

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary-600/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-20">
        <div className="text-center mb-16">
          <p
            className="text-primary-400 font-mono text-xs mb-5 tracking-[0.2em] uppercase animate-fade-in"
            style={{ animationDelay: '100ms' }}
          >
            AI Engineering · Kuala Lumpur
          </p>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-[1.1] animate-slide-up"
            style={{ animationDelay: '200ms' }}
          >
            Your business,{' '}
            <span className="gradient-text">powered by AI</span>
          </h1>

          <p
            className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up"
            style={{ animationDelay: '350ms' }}
          >
            I'm Bernard — I build custom AI tools that save time, cut costs, and help small businesses
            grow. No jargon. No fluff. Just results.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-3 justify-center animate-slide-up"
            style={{ animationDelay: '500ms' }}
          >
            <a href="#projects" className="btn-primary text-base">
              See How It Works
            </a>
            <a href="#contact" className="btn-outline text-base">
              Talk to Bernard
            </a>
          </div>
        </div>

        {/* Benefit cards */}
        <div
          className="grid sm:grid-cols-3 gap-4 animate-slide-up"
          style={{ animationDelay: '650ms' }}
        >
          {benefits.map((b) => (
            <div key={b.title} className="card text-center py-6">
              <h3 className="text-slate-100 font-semibold mb-2">{b.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="flex flex-col items-center mt-14 gap-2 opacity-40" aria-hidden="true">
          <span className="text-slate-500 text-xs font-mono tracking-widest uppercase">Scroll to see projects</span>
          <svg className="w-4 h-4 text-slate-400 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  )
}
