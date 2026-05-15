import { useInView } from '../hooks/useInView'

const pillars = [
  {
    heading: 'Automate the boring stuff',
    body: 'Reports, data entry, document sorting, customer replies — anything repetitive can be handled by AI so your team focuses on work that actually matters.',
  },
  {
    heading: 'Stay available around the clock',
    body: 'AI agents don\'t sleep. Your customers can get answers, book appointments, or browse your offerings at any hour — without adding headcount.',
  },
  {
    heading: 'Get answers from your own data',
    body: 'I build private AI tools that read your documents, databases, and reports — so you can ask plain questions and get instant, accurate answers.',
  },
]

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="section-bg-alt">
      <div className="section-container">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl mb-14">
            <p className="text-primary-400 font-mono text-xs mb-3 tracking-[0.2em] uppercase">
              How I Help
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-5 leading-snug">
              AI that makes sense<br />for your business
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Most business owners know AI is important but aren't sure where to start. I work with
              you to find where AI can make the biggest difference — then build it. No technical
              knowledge required on your end.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {pillars.map((p) => (
              <div key={p.heading} className="card border-l-2 border-l-primary-500 rounded-l-none">
                <h3 className="text-slate-100 font-semibold mb-3">{p.heading}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
