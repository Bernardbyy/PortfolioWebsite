// Ask my AI, keyword mode. The chat checks these rules before anything else.
// Matching ignores capitals and accents and only counts whole words or phrases.
// The longest phrase wins, a message gets at most 2 replies, and rules with a
// tier only answer when no ordinary rule did (general first, then greet).
// {kw} in a reply is replaced by the keyword the visitor used, shown in bold.
//
// Link targets: { p: projectId } { cat: category } { q: searchWords } { all: true }
// { tools: toolkitGroup } { jump: homeSection } { href: 'whatsapp' | 'linkedin' | 'github' | 'email' }

const PRIVATE = 'It was built for an employer, so the page is text only.'

export const CHAT_RULES = [
  // ---- Projects ----
  {
    id: 'meetingai',
    keys: ['ai meeting notetaker', 'meeting notetaker', 'notetaker', 'note taker', 'meetingai', 'meeting ai', 'meeting minutes', 'meeting notes', 'transcription', 'transcribe', 'whisper', 'pyannote', 'diarization', 'speaker diarization'],
    reply: 'Good pick! **{kw}** brings us to the AI Meeting Notetaker, a Windows app that writes meeting minutes right on your laptop, so nothing leaves the machine.',
    links: [{ label: 'Open AI Meeting Notetaker', to: { p: 'meetingai' } }],
  },
  {
    id: 'jev',
    keys: ['decision models experiment', 'decision models', 'decision model', 'jevexperiment', 'jev experiment', 'jev', 'guardrail', 'guardrails', 'small llm', 'small llms'],
    reply: 'Ah, **{kw}**! That’s the Decision Models Experiment, where Bernard tested whether small LLMs make good chatbot guardrails.',
    links: [{ label: 'Open Decision Models Experiment', to: { p: 'jev' } }],
  },
  {
    id: 'boondly',
    keys: ['boondly', 'boondly crm', 'crm'],
    reply: 'You mentioned **{kw}**. Boondly CRM is a side project, with 9 screenshots you can flip through.',
    links: [{ label: 'Open Boondly CRM', to: { p: 'boondly' } }],
  },
  {
    id: 'reporting',
    keys: ['ai data analyst', 'data analyst', 'reporting agent', 'reporting agents', 'ai reporting', 'business questions'],
    reply: '**{kw}** sounds like the AI Data Analyst: a team of agents that answers business questions in chat with tables and charts. ' + PRIVATE,
    links: [{ label: 'Open AI Data Analyst', to: { p: 'reporting' } }],
  },
  {
    id: 'helpdesk',
    keys: ['ai helpdesk support', 'ai helpdesk', 'helpdesk support', 'helpdesk', 'help desk', 'manual helpdesk', 'product manual', 'support assistant'],
    reply: 'Nice, **{kw}**! AI HelpDesk Support is a support assistant that answers only from the product manual and cites every section it used. ' + PRIVATE,
    links: [{ label: 'Open AI HelpDesk Support', to: { p: 'helpdesk' } }],
  },
  {
    id: 'docsanitizer',
    keys: ['pii redaction sanitizer', 'pii redaction', 'redaction', 'sanitizer', 'docsanitizer', 'doc sanitizer', 'pii', 'data masking', 'personal data', 'presidio'],
    reply: 'A privacy fan! **{kw}** leads to the PII Redaction Sanitizer, which finds and masks personal data in documents before they reach public AI tools. ' + PRIVATE,
    links: [{ label: 'Open PII Redaction Sanitizer', to: { p: 'docsanitizer' } }],
  },
  {
    id: 'platform',
    keys: ['enterprise ai platform', 'ai platform', 'azure', 'azure openai'],
    reply: '**{kw}** points to the Enterprise AI Platform, a governed AI setup on Azure with sign-in, usage metering and full tracing. ' + PRIVATE,
    links: [{ label: 'Open Enterprise AI Platform', to: { p: 'platform' } }],
  },
  {
    id: 'landmark',
    keys: ['ekyc document detector', 'ekyc', 'e kyc', 'document detector', 'yolo', 'yolov11', 'yolo v11', 'landmark detection', 'document landmark', 'document detection', 'id documents'],
    reply: 'Oh, **{kw}**! The eKYC Document Detector cut inference from 808 ms to 99 ms across 7 document types. It’s public, with the results chart and sample cards.',
    links: [{ label: 'Open eKYC Document Detector', to: { p: 'landmark' } }],
  },
  {
    id: 'floorplan',
    keys: ['floor plan', 'floorplan', 'floor plans', 'floorplan editor', 'cad'],
    reply: '**{kw}** takes you to the Floor-plan Editor, which turns a CAD floor plan into labelled slots and tables. ' + PRIVATE,
    links: [{ label: 'Open Floor-plan Editor', to: { p: 'floorplan' } }],
  },
  {
    id: 'propertylead',
    keys: ['property lead', 'property leads', 'property agent', 'real estate'],
    reply: 'Good one, **{kw}**! The Property Lead Agent replies to property leads in seconds and books showroom visits. ' + PRIVATE,
    links: [{ label: 'Open Property Lead Agent', to: { p: 'propertylead' } }],
  },

  // ---- Groups and sections ----
  {
    id: 'agents',
    keys: ['ai agents', 'ai agent', 'agents', 'agent', 'agentic', 'langgraph', 'chatbots', 'ai assistant', 'ai assistants', 'multi agent'],
    reply: 'Agents are Bernard’s favourite thing to build! Here’s everything under **{kw}**.',
    links: [{ label: 'See the agent projects', to: { cat: 'agents' } }, { label: 'Projects tagged Agents', to: { q: 'Agents' } }],
  },
  {
    id: 'vision',
    keys: ['computer vision', 'vision', 'object detection'],
    reply: 'Love it, **{kw}**! Here’s the computer vision work.',
    links: [{ label: 'See the vision projects', to: { cat: 'vision' } }, { label: 'Projects tagged Vision', to: { q: 'Vision' } }],
  },
  {
    id: 'privacy',
    keys: ['privacy', 'data privacy', 'enterprise privacy'],
    reply: '**{kw}** matters a lot to Bernard. Here are the privacy and platform projects.',
    links: [{ label: 'See the privacy projects', to: { cat: 'privacy' } }, { label: 'Projects tagged Privacy', to: { q: 'Privacy' } }],
  },
  // ---- Project tags ----
  {
    id: 'tag-governance',
    keys: ['governance', 'ai governance', 'compliance', 'audit', 'auditable'],
    reply: '**{kw}** is a big one at work. These projects are tagged Governance: control, tracing and audit built in.',
    links: [{ label: 'Projects tagged Governance', to: { q: 'Governance' } }],
  },
  {
    id: 'tag-insights',
    keys: ['insights', 'insight', 'business insights'],
    reply: 'Good one, **{kw}**! These projects turn data into answers people can act on.',
    links: [{ label: 'Projects tagged Insights', to: { q: 'Insights' } }],
  },
  {
    id: 'tag-productivity',
    keys: ['productivity', 'productive', 'save time', 'time saving'],
    reply: '**{kw}** it is! These projects help people get through their work faster.',
    links: [{ label: 'Projects tagged Productivity', to: { q: 'Productivity' } }],
  },
  {
    id: 'tag-automation',
    keys: ['automation', 'automate', 'automated', 'workflow automation'],
    reply: 'Nice, **{kw}**! These projects take repeat work off people’s plates.',
    links: [{ label: 'Projects tagged Automation', to: { q: 'Automation' } }],
  },
  {
    id: 'tag-efficiency',
    keys: ['efficiency', 'efficient', 'cost saving', 'cost savings', 'save cost'],
    reply: '**{kw}** is where the savings show up. These projects cut time or cost.',
    links: [{ label: 'Projects tagged Efficiency', to: { q: 'Efficiency' } }],
  },
  {
    id: 'tag-speech',
    keys: ['speech', 'speech to text', 'voice', 'audio'],
    reply: '**{kw}**! Here are the projects that work with spoken audio.',
    links: [{ label: 'Projects tagged Speech', to: { q: 'Speech' } }],
  },
  {
    id: 'tag-human-in-the-loop',
    keys: ['human in the loop', 'human-in-the-loop', 'hitl', 'human review'],
    reply: '**{kw}** matters when AI shouldn’t act alone. These projects keep a person in charge of the final call.',
    links: [{ label: 'Projects tagged Human-in-the-loop', to: { q: 'Human-in-the-loop' } }],
  },
  {
    id: 'tag-rag',
    keys: ['rag', 'retrieval', 'retrieval augmented generation', 'grounded answers'],
    reply: '**{kw}**! These projects answer from trusted documents and show their sources.',
    links: [{ label: 'Projects tagged RAG', to: { q: 'RAG' } }],
  },
  {
    id: 'public',
    keys: ['public', 'public projects', 'open source', 'live demo'],
    reply: 'Happy to help with **{kw}**! Boondly CRM, the AI Meeting Notetaker, the Decision Models Experiment and the eKYC Document Detector are the public ones, with screenshots and videos.',
    links: [{ label: 'See the public projects', to: { q: 'public' } }],
  },
  {
    id: 'experience',
    keys: ['experience', 'job', 'jobs', 'career', 'worked', 'employer', 'internship', 'genting', 'e genting', 'gentech', 'innov8tif', 'inari', 'robots2u', 'robot2u'],
    reply: 'Sure thing! For **{kw}**, here’s where Bernard has worked so far.',
    links: [{ label: 'See Experience', to: { jump: 'experience' } }],
  },
  {
    id: 'education',
    keys: ['education', 'degree', 'university', 'tar umt', 'tarumt', 'data science', 'diploma', 'mechatronics', 'spm', 'school', 'studied'],
    reply: 'Glad you asked about **{kw}**! Here’s Bernard’s education.',
    links: [{ label: 'See Education', to: { jump: 'education' } }],
  },
  {
    id: 'genai',
    keys: ['generative ai', 'gen ai', 'genai', 'llm', 'llms', 'openai', 'chatgpt', 'claude', 'gemini', 'langchain', 'langsmith', 'prompt engineering'],
    reply: 'Ooh, **{kw}**! Here’s the generative AI and agents toolkit.',
    links: [{ label: 'See the GenAI toolkit', to: { tools: 'genai' } }],
  },
  {
    id: 'dl',
    keys: ['deep learning', 'pytorch', 'tensorflow', 'opencv', 'neural network', 'neural networks'],
    reply: 'Nice, **{kw}**! Here’s the deep learning and computer vision toolkit.',
    links: [{ label: 'See the deep learning toolkit', to: { tools: 'dl' } }],
  },
  {
    id: 'backend',
    keys: ['backend', 'back end', 'fastapi', 'docker', 'deployment', 'deploy', 'kubernetes'],
    reply: 'For **{kw}**, here’s the backend and deployment toolkit.',
    links: [{ label: 'See the backend toolkit', to: { tools: 'backend' } }],
  },
  {
    id: 'data',
    keys: ['sql', 'pandas', 'data analysis', 'analytics', 'power bi', 'data engineering'],
    reply: 'Good one, **{kw}**! Here’s the data toolkit.',
    links: [{ label: 'See the data toolkit', to: { tools: 'data' } }],
  },

  // ---- Contact ----
  {
    id: 'contact',
    keys: ['contact', 'hire', 'hiring', 'email', 'get in touch', 'reach out', 'whatsapp', 'phone', 'call', 'open to work', 'available'],
    reply: 'Bernard would love to hear from you! For **{kw}**, WhatsApp is the quickest way, and LinkedIn works too.',
    links: [{ label: 'Chat on WhatsApp', to: { href: 'whatsapp' } }, { label: 'Open LinkedIn', to: { href: 'linkedin' } }],
  },
  {
    id: 'linkedin',
    keys: ['linkedin'],
    reply: 'Here you go! **{kw}** is a great way to connect with Bernard.',
    links: [{ label: 'Open LinkedIn', to: { href: 'linkedin' } }],
  },
  {
    id: 'github',
    keys: ['github', 'source code', 'repository', 'repo', 'repos'],
    reply: 'Sure! For **{kw}**, here’s Bernard’s GitHub.',
    links: [{ label: 'Open GitHub', to: { href: 'github' } }],
  },
  {
    id: 'resume',
    keys: ['resume', 'cv'],
    reply: 'Thanks for asking about the **{kw}**! A fresh one is on its way. Meanwhile, here’s Bernard’s work history.',
    links: [{ label: 'See Experience', to: { jump: 'experience' } }],
  },
  {
    id: 'about',
    keys: ['introduce', 'introduce yourself', 'about bernard', 'who is bernard', 'about you', 'who are you', 'tell me about yourself'],
    reply: 'Nice to meet you! Bernard is an AI engineer in Malaysia who builds AI agents and solutions that fit real business workflows, privately and safely, and works with AI coding assistants to ship them faster.',
    links: [{ label: 'Back to Home', to: { jump: 'home' } }],
  },

  // ---- Only when nothing more specific matched ----
  {
    id: 'projects', tier: 'general',
    keys: ['projects', 'project', 'portfolio'],
    reply: 'You bet! Here are all 10 of Bernard’s **{kw}**.',
    links: [{ label: 'See all projects', to: { all: true } }],
  },
  {
    id: 'toolkit', tier: 'general',
    keys: ['skills', 'skill', 'toolkit', 'tools', 'tech stack', 'technologies'],
    reply: 'Great question about **{kw}**! Here’s everything Bernard works with.',
    links: [{ label: 'See the Toolkit', to: { jump: 'toolkit' } }],
  },
  {
    id: 'hello', tier: 'greet',
    keys: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening'],
    reply: '**{kw}** to you too! Ask me about a project, a skill, Bernard’s experience, or how to get in touch.',
    links: [],
  },
  {
    id: 'thanks', tier: 'greet',
    keys: ['thanks', 'thank you', 'thx'],
    reply: 'You’re very welcome! Anything else you’d like to see?',
    links: [],
  },
]

export const CHAT_FALLBACK = 'Hmm, I don’t know that one yet. Try a project name, a skill like “LangGraph”, or “contact”. Or tap one of these:'

const norm = (s) => ' ' + String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' '

const INDEX = CHAT_RULES.flatMap((rule) => rule.keys.map((k) => ({ rule, key: k, n: norm(k) })))
  .sort((a, b) => b.n.length - a.n.length)

// Returns up to 2 { rule, key } matches, in the order they appear in the message.
export function matchRules(text) {
  const t = norm(text)
  const taken = []
  const hits = []
  for (const e of INDEX) {
    let from = 0
    for (;;) {
      const at = t.indexOf(e.n, from)
      if (at < 0) break
      const end = at + e.n.length
      if (!taken.some(([a, b]) => at < b - 1 && end - 1 > a)) {
        taken.push([at, end])
        if (!hits.some((h) => h.rule === e.rule)) hits.push({ rule: e.rule, key: e.key, at })
      }
      from = at + 1
    }
  }
  for (const tier of [undefined, 'general', 'greet']) {
    const got = hits.filter((h) => h.rule.tier === tier).sort((a, b) => a.at - b.at)
    if (got.length) return got.slice(0, 2)
  }
  return []
}
