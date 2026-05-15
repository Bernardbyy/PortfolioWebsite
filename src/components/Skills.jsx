import { useInView } from '../hooks/useInView'

const categories = [
  {
    title: 'AI & LLMs',
    skills: ['LangGraph', 'LangChain', 'OpenAI API', 'Azure AI', 'Ollama', 'RAG', 'Prompt Engineering', 'Multi-Agent Systems'],
  },
  {
    title: 'Computer Vision',
    skills: ['YOLOv11', 'OpenCV', 'Scikit-learn', 'XGBoost', 'MLBP', 'Image Augmentation', 'Object Detection'],
  },
  {
    title: 'Backend & APIs',
    skills: ['Python', 'FastAPI', 'Falcon', 'REST APIs', 'PostgreSQL', 'Redis', 'WebSockets', 'SQL'],
  },
  {
    title: 'Infrastructure & Cloud',
    skills: ['Docker', 'Azure', 'GitHub Actions', 'CI/CD', 'Linux', 'Nginx', 'Git'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Vite', 'Tailwind CSS', 'TypeScript', 'JavaScript'],
  },
  {
    title: 'Integrations & Tools',
    skills: ['WhatsApp Business API', 'Telegram Bot API', 'Postman', 'Jupyter', 'VS Code'],
  },
]

function SkillCard({ category, delay }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className={`card transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <h3 className="text-slate-200 font-semibold text-sm mb-4 tracking-wide">
        {category.title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span key={skill} className="tag">{skill}</span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-bg-alt">
      <div className="section-container">
        <div className="text-center mb-14">
          <p className="text-primary-400 font-mono text-xs mb-3 tracking-[0.2em] uppercase">
            Expertise
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
            Skills & Technologies
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Tools and technologies I use to design and ship production AI systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <SkillCard key={cat.title} category={cat} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  )
}
