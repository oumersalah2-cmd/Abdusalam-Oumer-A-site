import { useEffect, useState } from 'react'
import { profile, projects, experience, education, skills, recognition } from './data.js'
import './styles.css'

const nav = [['projects', 'Work'], ['about', 'About'], ['experience', 'Experience'], ['contact', 'Contact']]
const filters = ['All', 'AI', 'Web', 'Systems']

function ExternalLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true">↗</span></a>
}

function ProjectCard({ project }) {
  const [primary, ...more] = project.links
  return (
    <article className={project.featured ? 'showcase' : 'work-row'}>
      {project.featured && (
        <div className={'cover ' + project.theme} aria-hidden="true">
          <i /><i /><i /><i />
        </div>
      )}
      <div className="work-info">
        <p className="discipline">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <div className="work-links">
          {primary && <ExternalLink href={primary.url}>{primary.label}</ExternalLink>}
          <details>
            <summary>Details</summary>
            {project.details && <p>{project.details}</p>}
            <ul className="tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
            {more.map(link => <ExternalLink key={link.url} href={link.url}>{link.label}</ExternalLink>)}
          </details>
        </div>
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
  const [expanded, setExpanded] = useState(false)
  const [filter, setFilter] = useState('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0b0e16' : '#f7f6f2'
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
          <a className="wordmark" href="#top" aria-label="Abdusalam Oumer A, home"><img className="avatar" src="/profile.jpg" alt="" width="44" height="44" /><span className="wordmark-name">Abdusalam Oumer A</span></a>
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
            <h1 id="hero-heading">Abdusalam<br />Oumer A<span className="accent">.</span></h1>
            <p className="hero-role">Full-Stack &amp; AI Engineer</p>
          </div>
          <div className="hero-intro">
            <p className="hero-description">I build web and mobile applications that put AI to practical use. I’m especially interested in Python and how the right data structures and algorithms help software stay fast as it grows.</p>
            <div className="hero-actions"><a className="button primary" href="#projects">View work <span aria-hidden="true">↓</span></a><a className="button secondary" href="/cv.pdf" download>Download CV <span aria-hidden="true">↓</span></a></div>
            <div className="social-links"><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><a href={`mailto:${profile.email}`}>Email <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>
        <section id="projects" className="section">
          <div className="section-heading">
            <h2>Selected work<span className="accent">.</span></h2>
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map(item => (
                <button type="button" key={item} aria-pressed={filter === item}
                  onClick={() => { setFilter(item); setExpanded(false) }}>{item}</button>
              ))}
            </div>
          </div>
          <div className="work-list" id="work-list">
            {shown.filter(project => filter !== 'All' || expanded || project.featured)
              .map(project => <ProjectCard key={project.name} project={project} />)}
          </div>
          <div className="work-footer">
            {filter === 'All' && (
              <button type="button" aria-expanded={expanded} aria-controls="work-list"
                onClick={() => setExpanded(!expanded)}>
                {expanded ? '− Show fewer projects' : '+ View all ' + projects.length + ' projects'}
              </button>
            )}
            <ExternalLink className="inline-link" href={profile.github}>GitHub</ExternalLink>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="about-intro"><p className="eyebrow">About me</p><h2>Engineering with purpose<span className="accent">.</span></h2><p>I study software engineering at Addis Ababa University. I enjoy working with teams to make complex technology simple to use.</p>
            <p>I founded Gebere 360 so farmers could get crop guidance in their own language by sending a photo through Telegram.</p>
            <p>Competitive programming has taught me to question assumptions, compare solutions and test the edge cases that make software more reliable.</p></div>
          <div className="skills-grid">{skills.map(skill => <article className="skill-card" key={skill.name}><h3>{skill.name}</h3><p>{skill.description}</p><ul className="tags">{skill.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </section>

        <section id="experience" className="section">
          <div className="section-heading"><div><p className="eyebrow">Background</p><h2>Experience &amp; education<span className="accent">.</span></h2></div><a className="inline-link" href="/cv.pdf" target="_blank" rel="noopener noreferrer">View full résumé <span aria-hidden="true">↗</span></a></div>
          <div className="experience-grid"><div><h3 className="column-heading">Experience</h3><Timeline items={experience} /></div><div><h3 className="column-heading">Education &amp; training</h3><Timeline items={education} /></div></div>
          <div className="recognition"><h3 className="column-heading">Recognition</h3>{recognition.map(item => <article key={item.title}><span>{item.year}</span><div><h4>{item.title}</h4><p>{item.body}</p></div></article>)}</div>
        </section>

        <section id="contact" className="section contact-section"><div><p className="eyebrow">Get in touch</p><h2>Let's build something<br />meaningful<span className="accent">.</span></h2><p>Open to conversations about engineering roles, freelance projects, AI products and collaborations.</p><a className="button primary" href={`mailto:${profile.email}`}>Send an email <span aria-hidden="true">↗</span></a></div><div className="contact-links"><div className="email-row"><a href={`mailto:${profile.email}`}>{profile.email}</a><button type="button" onClick={copyEmail}>Copy</button></div><p className="copy-status" role="status">{copyStatus}</p><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.upwork}>Upwork</ExternalLink><ExternalLink href={profile.twitter}>X / Twitter</ExternalLink><ExternalLink href={profile.telegram}>Telegram</ExternalLink></div></section>
      </main>
      <footer className="container footer"><span>© {new Date().getFullYear()} Abdusalam Oumer A</span><a href="#top">Back to top ↑</a></footer>
    </>
  )
}
