export const profile = {
  name: 'Abdusalam Oumer Aman',
  email: 'oumersalah2@gmail.com',
  phone: '+251934978247',
  github: 'https://github.com/oumersalah2-cmd',
  linkedin: 'https://www.linkedin.com/in/abdusalamoumeraman',
  upwork: 'https://www.upwork.com/freelancers/~013401fa91baaa52d5',
  twitter: 'https://x.com/titanic66834',
  telegram: 'https://t.me/ggedAbdusay',
}

export const projects = [
  {
    name: 'Gebere 360', mark: 'G', theme: 'agri', category: 'AI · Agriculture', type: 'AI', featured: true,
    summary: 'Making agricultural knowledge more accessible to Ethiopian farmers through AI-powered crop diagnosis and multilingual support.',
    details: 'Includes Gebere Vision AI, a Telegram bot for image-based crop diagnosis, with a human-in-the-loop verification workflow.',
    stack: ['AI vision', 'Node.js', 'Supabase', 'Telegram'],
    links: [{ label: 'Live platform', url: 'https://gebere-360.vercel.app/' }, { label: 'Telegram bot', url: 'https://t.me/gebere_vision_bot' }, { label: 'Source', url: 'https://github.com/oumersalah2-cmd/gebere-360' }],
  },
  {
    name: 'LAMIF', mark: 'L', theme: 'education', category: 'Full-stack · Education', type: 'Web', featured: true,
    summary: 'A digital tutoring platform connecting students with instructors and simplifying onboarding, booking and session coordination.',
    details: 'Role-based authentication, instructor review, scheduling and a responsive web experience.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: [{ label: 'Live platform', url: 'https://www.httpslamif-platfor.me/' }],
  },
  {
    name: 'Lucy CSR', mark: 'L', theme: 'ai', category: 'AI · Customer support', type: 'AI',
    summary: 'An AI-assisted customer support system built during the Vision Vertex × ISHUB hackathon, with contextual resolution and escalation workflows.',
    stack: ['React', 'TypeScript', 'RAG', 'PostgreSQL'], links: [{ label: 'Live demo', url: 'https://ishub-hackathon.vercel.app/' }],
  },
  {
    name: 'Hikaya Tour & Travel', mark: 'H', theme: 'travel', category: 'Full-stack · Client work', type: 'Web',
    summary: 'A responsive travel website with destination discovery, tour inquiries and streamlined booking workflows.',
    stack: ['Next.js', 'Tailwind CSS', 'REST APIs'], links: [{ label: 'Live website', url: 'https://hikayatourandtravel.com' }],
  },
  {
    name: 'AAU Café Management', mark: 'A', theme: 'campus', category: 'Full-stack · Campus', type: 'Web',
    summary: 'A campus dining and student stipend management project with ordering, meal quotas and database-backed workflows.',
    stack: ['JavaScript', 'PostgreSQL'], links: [{ label: 'Live demo', url: 'https://addis-ababa-university-cafe-managem.vercel.app/' }],
  },
  {
    name: 'SmartBiz ERP Lite', mark: 'S', theme: 'systems', category: 'Systems · Offline-first', type: 'Systems',
    summary: 'An offline-first progressive web app for business pricing and inventory, designed for unreliable connectivity.',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'IndexedDB'], links: [],
  },
  {
    name: 'EduBridge', mark: 'E', theme: 'education', category: 'AI · Accessibility', type: 'AI',
    summary: 'An inclusive learning platform focused on accessible interfaces and multilingual assistive learning pathways.',
    stack: ['React', 'TypeScript', 'AI integration'], links: [{ label: 'Source code', url: 'https://github.com/oumersalah2-cmd/EduBridge' }],
  },
  {
    name: 'EthioBucks', mark: 'E', theme: 'systems', category: 'Systems · Fintech', type: 'Systems',
    summary: 'A task-based earning platform with transaction tracking, referral workflows and withdrawal requests.',
    stack: ['Python', 'Django', 'PostgreSQL'], links: [{ label: 'Source code', url: 'https://github.com/oumersalah2-cmd/EthioBucks' }],
  },
]

export const experience = [
  { date: '2025 — Present', role: 'Founder · Gebere 360', organization: 'Applied AI & agriculture', description: 'Building AI-powered tools for farmers, including multilingual image-based crop diagnosis and human verification workflows.' },
  { date: '2026', role: 'Full-Stack Development Trainee', organization: 'INSA · Cyber Talent Camp', description: 'Hands-on training in full-stack and mobile development, Docker, application security and problem-solving.' },
  { date: 'Jun — Sep 2026', role: 'Software Engineering Intern', organization: 'Sof Omar Technologies', description: 'Contributed to web and mobile development, working with APIs, databases, version control and team delivery.' },
]

export const education = [
  { date: '2024 — Present', role: 'B.Sc. Software Engineering', organization: 'Addis Ababa University', description: 'Computer science fundamentals, software design, data structures and algorithms, and database systems.' },
  { date: 'Completed Oct 2026', role: 'Universal AI Program', organization: 'MIT Open Learning', description: 'Completed 16 courses exploring artificial intelligence concepts, generative AI, and real-world AI applications.' },
  { date: '2025 — 2026', role: 'Software Development & Competitive Programming', organization: 'Nexus Tutorial', description: 'Strengthened algorithmic thinking, data structures and practical problem-solving.' },
]

export const skills = [
  { name: 'AI engineering', description: 'Intelligent applications', items: ['Python', 'LLM integration', 'RAG', 'Computer vision', 'Groq', 'Gemini', 'OpenAI'] },
  { name: 'Frontend & mobile', description: 'Responsive user experiences', items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Flutter', 'Dart'] },
  { name: 'Backend & data', description: 'Reliable systems and APIs', items: ['Node.js', 'Express', 'Django', 'NestJS', 'PostgreSQL', 'Supabase', 'MongoDB'] },
  { name: 'Infrastructure & fundamentals', description: 'Maintainable, secure software', items: ['Docker', 'Linux', 'Git', 'Vercel', 'Render', 'JWT', 'DSA', 'OOP'] },
]

export const recognition = [
  { year: '2025', title: 'UniPods AI venture grant', body: 'METI × Ethiopian Artificial Intelligence Institute · Gebere Vision AI' },
  { year: '2026', title: 'Vision Vertex × ISHUB hackathon finalist', body: 'Lucy CSR · Addis Ababa University' },
  { year: '2026', title: 'Universal AI Program completion', body: 'MIT Open Learning · 16 courses' },
]
