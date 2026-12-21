import { useEffect, useState } from 'react'
import { profile, projects, experience, education, skills, recognition } from './data.js'
import './styles.css'

const nav = [['projects', 'Work'], ['about', 'About'], ['experience', 'Experience'], ['contact', 'Contact']]
const filters = ['All', 'AI', 'Web', 'Systems']

function ExternalLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true">↗</span></a>
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? 'featured' : ''}`}>
      {project.featured && <div className={`project-art ${project.theme}`} aria-hidden="true">
        <div className="art-pattern" />
        <div className="art-mark">{project.mark}<span>.</span></div>
        <span className="art-name">{project.name}</span>
      </div>}
      <div className="project-body">
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        {project.details && <p className="project-details">{project.details}</p>}
        <ul className="tags" aria-label="Technologies">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
        {project.links.length > 0 && <div className="project-links">{project.links.map(link => <ExternalLink key={link.url} href={link.url}>{link.label}</ExternalLink>)}</div>}
      </div>
    </article>
  )
}

function Timeline({ items }) {
  return <div className="timeline">{items.map(item => <article key={item.role} className="timeline-item">
    <p className="timeline-date">{item.date}</p>
    <div><h3>{item.role}</h3><p className="organization">{item.organization}</p><p>{item.description}</p></div>
  </article>)}</div>
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light' } catch { return 'light' }
  })
  const [filter, setFilter] = useState('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* storage may be disabled */ }
  }, [theme])

  useEffect(() => {
    if (!copyStatus) return
    const timeout = setTimeout(() => setCopyStatus(''), 3000)
    return () => clearTimeout(timeout)
  }, [copyStatus])

  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopyStatus('Email copied.') }
    catch { setCopyStatus('Copy unavailable. Use the email link instead.') }
  }

  const shown = projects.filter(project => filter === 'All' || project.type === filter)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="Abdusalam Oumer Aman, home"><span className="monogram">AO<span>.</span></span><span className="wordmark-name">Abdusalam Oumer</span></a>
          <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation" id="main-nav">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>{theme === 'light' ? '☾' : '☀'}</button>
            <a className="header-cv" href="/cv.pdf" target="_blank" rel="noopener noreferrer">Résumé <span aria-hidden="true">↗</span></a>
            <button className="mobile-toggle" type="button" aria-controls="main-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
          </div>
        </div>
      </header>
      <main id="main" className="container">
        <section id="top" className="hero" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Addis Ababa, Ethiopia</p>
            <h1 id="hero-heading">Abdusalam<br />Oumer Aman<span className="accent">.</span></h1>
            <p className="hero-role">Full-Stack &amp; AI Engineer</p>
            <p className="hero-description">I build intelligent web and mobile applications, with a focus on reliable software, applied AI and technology that solves real problems for my community.</p>
            <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a><a className="button secondary" href="/cv.pdf" download>Download CV <span aria-hidden="true">↓</span></a></div>
            <div className="social-links"><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><a href={`mailto:${profile.email}`}>Email <span aria-hidden="true">↗</span></a></div>
          </div>
          <div className="portrait-panel">
            <div className="portrait-frame"><img src="/profile.jpg" alt="Portrait of Abdusalam Oumer Aman" width="240" height="240" fetchPriority="high" /></div>
            <div className="portrait-caption"><span>Founder, Gebere 360</span><span>Software Engineering · AAU</span></div>
          </div>
        </section>
        <div className="credibility" aria-label="Professional highlights"><div><strong>Gebere 360</strong><span>Founder &amp; applied AI</span></div><div><strong>MIT Open Learning</strong><span>Universal AI Program</span></div><div><strong>INSA</strong><span>Cyber Talent Camp</span></div><div><strong>AAU</strong><span>Software Engineering</span></div></div>

        <section id="projects" className="section">
          <div className="section-heading"><div><p className="eyebrow">Portfolio</p><h2>Selected work<span className="accent">.</span></h2></div><p>Projects across AI, web engineering and software systems.</p></div>
          <div className="filters" role="group" aria-label="Filter projects">{filters.map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item === 'All' ? 'All projects' : item}</button>)}</div>
          <div className="project-grid">{shown.map(project => <ProjectCard key={project.name} project={project} />)}</div>
          <div className="section-end"><ExternalLink className="inline-link" href={profile.github}>More projects on GitHub</ExternalLink></div>
        </section>

        <section id="about" className="section about-section">
          <div className="about-intro"><p className="eyebrow">About me</p><h2>Engineering with purpose<span className="accent">.</span></h2><p>I'm a software engineering student at Addis Ababa University and the founder of Gebere 360. I enjoy turning complex problems into practical products, from AI that helps farmers to platforms that expand access to education.</p><p>My focus is full-stack development and AI engineering, backed by a commitment to Python, data structures, algorithms, secure architecture and continuous learning.</p></div>
          <div className="skills-grid">{skills.map(skill => <article className="skill-card" key={skill.name}><h3>{skill.name}</h3><p>{skill.description}</p><ul className="tags">{skill.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </section>

        <section id="experience" className="section">
          <div className="section-heading"><div><p className="eyebrow">Background</p><h2>Experience &amp; education<span className="accent">.</span></h2></div><a className="inline-link" href="/cv.pdf" target="_blank" rel="noopener noreferrer">View full résumé <span aria-hidden="true">↗</span></a></div>
          <div className="experience-grid"><div><h3 className="column-heading">Experience</h3><Timeline items={experience} /></div><div><h3 className="column-heading">Education &amp; training</h3><Timeline items={education} /></div></div>
          <div className="recognition"><h3 className="column-heading">Recognition</h3>{recognition.map(item => <article key={item.title}><span>{item.year}</span><div><h4>{item.title}</h4><p>{item.body}</p></div></article>)}</div>
        </section>

        <section id="contact" className="section contact-section"><div><p className="eyebrow">Get in touch</p><h2>Let's build something<br />meaningful<span className="accent">.</span></h2><p>Open to conversations about engineering roles, freelance projects, AI products and collaborations.</p><a className="button primary" href={`mailto:${profile.email}`}>Send an email <span aria-hidden="true">↗</span></a></div><div className="contact-links"><div className="email-row"><a href={`mailto:${profile.email}`}>{profile.email}</a><button type="button" onClick={copyEmail}>Copy</button></div><p className="copy-status" role="status">{copyStatus}</p><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.upwork}>Upwork</ExternalLink><ExternalLink href={profile.twitter}>X / Twitter</ExternalLink><ExternalLink href={profile.telegram}>Telegram</ExternalLink></div></section>
      </main>
      <footer className="container footer"><span>© {new Date().getFullYear()} Abdusalam Oumer Aman</span><a href="#top">Back to top ↑</a></footer>
    </>
  )
}
