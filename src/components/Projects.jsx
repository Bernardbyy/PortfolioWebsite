import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import ProjectModal from './ProjectModal'

import ragQuestionInput from '../assets/projects/rag/question-input.png'
import ragDocumentSearch from '../assets/projects/rag/document-search.png'
import ragThinkingAnswer from '../assets/projects/rag/thinking-answer.png'

import resumeLanding from '../assets/projects/resume/landing.png'
import resumeJdInput from '../assets/projects/resume/jd-input.png'
import resumeCandidateAnalysis from '../assets/projects/resume/candidate-analysis.png'
import resumeMatchOutput from '../assets/projects/resume/match-output.png'

import leadSearch from '../assets/projects/lead-gen/lead-search.png'
import leadCompanyScraping from '../assets/projects/lead-gen/company-scraping.png'
import leadContacts from '../assets/projects/lead-gen/contacts-import.png'
import leadKanban from '../assets/projects/lead-gen/kanban-funnel.png'
import leadEmailCampaign from '../assets/projects/lead-gen/email-campaign.png'
import leadEmailThread from '../assets/projects/lead-gen/email-thread.png'
import leadDashboard from '../assets/projects/lead-gen/analytics-dashboard.png'
import leadAiAssistant from '../assets/projects/lead-gen/ai-assistant.png'
import leadSla from '../assets/projects/lead-gen/sla-settings.png'

const projects = [
  {
    industry: 'Gaming & Hospitality',
    title: 'Automated Business Reporting',
    problem: 'Management needed reports from multiple data sources — a process that consumed hours of manual work every single week across a large hospitality operation.',
    result: 'An AI assistant that generates instant reports, charts, and written summaries on demand. What used to take hours now takes seconds.',
    metric: 'Hours of reporting → seconds',
    thumbnail: null,
    thumbnailGradient: 'linear-gradient(135deg, #1a0a2e 0%, #2d1469 40%, #0f0920 100%)',
    modal: null,
  },
  {
    industry: 'Real Estate',
    title: '24/7 Lead Nurturing on WhatsApp',
    problem: 'A property company was losing leads outside office hours. Slow response times meant prospects moved on before an agent could call back.',
    result: 'An AI agent that instantly responds to every lead on WhatsApp — pitching relevant properties, sending brochures, and booking appointments around the clock.',
    metric: 'Zero leads missed after hours',
    thumbnail: null,
    thumbnailGradient: 'linear-gradient(135deg, #0a1f12 0%, #0d3320 40%, #061209 100%)',
    modal: null,
  },
  {
    industry: 'Telecoms',
    title: 'Instant Staff Knowledge Assistant',
    problem: 'Employees were spending too much time searching through hundreds of internal documents just to answer routine questions.',
    result: 'A private AI chatbot that reads all company documents and answers staff questions instantly. No data ever leaves the company\'s own servers.',
    metric: 'Instant answers from internal docs',
    thumbnail: ragQuestionInput,
    thumbnailGradient: null,
    modal: {
      github: 'https://github.com/Bernardbyy/RAG',
      walkthrough: [
        {
          caption: 'A staff member types a question in plain English — no commands or special training required',
          image: ragQuestionInput,
        },
        {
          caption: 'The AI searches through all internal documents and surfaces the most relevant passages',
          image: ragDocumentSearch,
        },
        {
          caption: 'It shows its full reasoning process, then delivers a clear and sourced answer in seconds',
          image: ragThinkingAnswer,
        },
      ],
    },
  },
  {
    industry: 'HR & Recruitment',
    title: 'AI Resume Screening Tool',
    problem: 'Reviewing resumes for each open role was slow and inconsistent, leading to strong candidates being overlooked.',
    result: 'An AI tool that scores each resume against the job description and gives HR a clear match report — dramatically cutting the time to shortlist.',
    metric: 'Screening time cut dramatically',
    thumbnail: resumeLanding,
    thumbnailGradient: null,
    modal: {
      github: 'https://github.com/Bernardbyy/ResumeParser-LLM',
      walkthrough: [
        {
          caption: 'Clean, simple interface — upload a resume and paste in the job description, that\'s all',
          image: resumeLanding,
        },
        {
          caption: 'Paste the job description and hit Process — the AI takes it from there',
          image: resumeJdInput,
        },
        {
          caption: 'The AI extracts and profiles the candidate\'s full background, experience, and skills',
          image: resumeCandidateAnalysis,
        },
        {
          caption: 'It then generates a detailed match score showing exactly how well the candidate fits the role',
          image: resumeMatchOutput,
        },
      ],
    },
  },
  {
    industry: 'Sales & Lead Generation',
    title: 'End-to-End Sales CRM & Lead Engine',
    problem: 'Sales teams were stitching together separate tools — one to find leads, another to send outreach, a spreadsheet to track it all — with no single view of the pipeline and hours lost to manual data entry.',
    result: 'A full custom CRM that finds businesses via Google Places, scrapes their contact emails, runs Gmail outreach campaigns, and tracks every lead through a drag-and-drop funnel — with an AI assistant to query it all in plain English.',
    metric: 'Entire pipeline in one platform',
    thumbnail: leadDashboard,
    thumbnailGradient: null,
    modal: {
      github: null,
      walkthrough: [
        {
          caption: 'Search any business type and location — the tool pulls matching companies straight from Google Places, complete with phone, website, and ratings.',
          image: leadSearch,
        },
        {
          caption: 'A scraping engine visits each company website and extracts contact emails automatically, turning raw listings into a ready-to-contact list.',
          image: leadCompanyScraping,
        },
        {
          caption: 'Import existing leads from a CSV — everything lands in one contact database alongside the freshly found ones.',
          image: leadContacts,
        },
        {
          caption: 'Track every lead through a drag-and-drop funnel — New → Contacted → Replied → Closed — with live SLA indicators on each card.',
          image: leadKanban,
        },
        {
          caption: 'Build an email template and launch a bulk outreach campaign, sending from your own Gmail account with multi-account support.',
          image: leadEmailCampaign,
        },
        {
          caption: 'Every reply threads back into the CRM, so the full conversation with each lead stays in one place.',
          image: leadEmailThread,
        },
        {
          caption: 'A real-time dashboard shows pipeline health at a glance — leads found, scrape coverage, and funnel status across pie, bar, and timeline charts.',
          image: leadDashboard,
        },
        {
          caption: 'Ask the built-in AI assistant anything about your CRM data in plain English — it answers with clean tables and point-form summaries.',
          image: leadAiAssistant,
        },
        {
          caption: 'Set response-time SLAs so the board flags leads that need a follow-up before they go cold.',
          image: leadSla,
        },
      ],
    },
  },
]

function ChevronIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  )
}

function CardThumbnail({ project }) {
  const hasImage = !!project.thumbnail

  return (
    <div className="relative h-44 overflow-hidden">
      {hasImage ? (
        <img
          src={project.thumbnail}
          alt=""
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full" style={{ background: project.thumbnailGradient }}>
          {/* Subtle dot pattern overlay */}
          <div
            className="w-full h-full opacity-20"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
        </div>
      )}

      {/* Gradient overlay — transparent at top, solid at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-700 via-dark-700/50 to-transparent" />

      {/* Industry badge — top left */}
      <div className="absolute top-3 left-4">
        <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-dark-900/70 text-primary-300 border border-primary-700/40 backdrop-blur-sm">
          {project.industry}
        </span>
      </div>

      {/* "Click to explore" hint — top right, only for modal cards */}
      {project.modal && (
        <div className="absolute top-3 right-3">
          <span className="text-xs text-slate-300/70 font-mono flex items-center gap-1 bg-dark-900/50 backdrop-blur-sm px-2 py-1 rounded-md">
            Explore <ChevronIcon />
          </span>
        </div>
      )}

      {/* Title — pinned to bottom of thumbnail */}
      <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
        <h3 className="text-white font-bold text-lg leading-snug drop-shadow-lg">
          {project.title}
        </h3>
      </div>
    </div>
  )
}

function ProjectCard({ project, delay, onOpen }) {
  const [ref, inView] = useInView()
  const hasModal = !!project.modal

  return (
    <div
      ref={ref}
      className={`bg-dark-700 border border-dark-600 rounded-xl overflow-hidden flex flex-col
        transition-all duration-700
        hover:border-primary-500/40 hover:shadow-xl hover:shadow-primary-500/5
        ${hasModal ? 'cursor-pointer' : ''}
        ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={hasModal ? () => onOpen(project) : undefined}
      role={hasModal ? 'button' : undefined}
      tabIndex={hasModal ? 0 : undefined}
      onKeyDown={hasModal ? (e) => e.key === 'Enter' && onOpen(project) : undefined}
    >
      <CardThumbnail project={project} />

      {/* Content */}
      <div className="p-5 flex flex-col gap-4 flex-1">
        <div>
          <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1.5">
            The Challenge
          </p>
          <p className="text-slate-400 text-sm leading-relaxed">
            {project.problem}
          </p>
        </div>

        <div className="border-t border-dark-500" />

        <div>
          <p className="text-xs font-mono text-primary-400 uppercase tracking-wider mb-1.5">
            The Outcome
          </p>
          <p className="text-slate-300 text-sm leading-relaxed">
            {project.result}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-primary-600/15 text-primary-300 border border-primary-500/25">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400 inline-block" />
            {project.metric}
          </span>

          {hasModal && (
            <span className="text-xs text-primary-400 font-medium flex items-center gap-1 transition-all duration-200">
              See how it works <ChevronIcon />
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section id="projects">
      <div className="section-container">
        <div className="text-center mb-14">
          <p className="text-primary-400 font-mono text-xs mb-3 tracking-[0.2em] uppercase">
            Real Work, Real Results
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
            Projects
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Every project below solved a real problem for a real business. Here's what the challenge
            was — and what changed after.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              delay={i * 80}
              onOpen={setActiveProject}
            />
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  )
}
