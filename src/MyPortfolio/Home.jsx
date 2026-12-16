import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, ChevronLeft, ChevronRight,
  Github, Linkedin, MapPin, Menu, X,
} from 'lucide-react'
import { experiments, profile, projects } from '../projects'
import routes from '../routes.json'
import './home.css'

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header" onKeyDown={e => {
      if (e.key === 'Escape') {
        setOpen(false)
        e.currentTarget.querySelector('button').focus()
      }
    }}>
      <nav className="wrap" aria-label="Main">
        <a className="signature" href="#home" onClick={() => setOpen(false)}>
          <svg width="33" height="32" viewBox="0 0 33 32" fill="none" aria-hidden="true">
            <path d="M3 27 16 4l13 23H15l4-7" stroke="currentColor" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx="9" cy="16" r="3.5" fill="var(--mint)" />
          </svg>
          Anushka
        </a>
        <button className="menu" aria-expanded={open} aria-controls="navigation"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div id="navigation" className={open ? 'is-open' : ''} onClick={() => setOpen(false)}>
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="resume" href={profile.resume} target="_blank" rel="noreferrer">
          Résumé <ArrowUpRight size={17} />
        </a>
      </nav>
    </header>
  )
}

function RouteExample() {
  const [index, setIndex] = useState(0)
  const { distance, expanded, start, end, path } = routes[index]
  function changeRoute(step) {
    setIndex(i => (i + step + routes.length) % routes.length)
  }

  return (
    <figure className="example" id="featured" aria-label="CityRoute sample routes">
      <div className="map">
        <svg viewBox="0 0 600 380" aria-hidden="true">
          <image href="/kanpur.svg" width="600" height="380" />
          <path d={path} stroke="#06242a" strokeWidth="9" fill="none" />
          <path key={index} className="trip" pathLength="1" d={path} fill="none" strokeWidth="4.5"
            stroke="var(--mint)" strokeLinecap="round" strokeLinejoin="round" />
          {[start, end].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r="22" fill="var(--mint)" opacity=".18" />
              <circle r="10" fill={i ? 'var(--mint)' : '#0a1822'} stroke="var(--mint)" strokeWidth="4" />
              <circle r="3.5" fill={i ? '#0a1822' : 'var(--mint)'} />
            </g>
          ))}
        </svg>
        <span className="place"><MapPin size={15} /> Kanpur, India</span>
        <a className="credit" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
      </div>
      <figcaption>
        <div aria-live="polite" aria-atomic="true">
          <Link to="/route-optimizer">CityRoute <ArrowUpRight size={16} /></Link>
          <span>Sample {index + 1} of {routes.length} · {(distance / 1000).toFixed(2)} km
            <span className="nodes"> · {expanded.toLocaleString('en-US')} nodes expanded</span>
          </span>
        </div>
        <div className="arrows">
          <button aria-label="Previous sample route" onClick={() => changeRoute(-1)}><ChevronLeft /></button>
          <button aria-label="Next sample route" onClick={() => changeRoute(1)}><ChevronRight /></button>
        </div>
      </figcaption>
    </figure>
  )
}

function ProjectLinks({ project }) {
  const { repo, route, evidence, title } = project
  const url = `${profile.github}/${repo}`
  return (
    <div className="project-links">
      {route && <Link to={route} aria-label={`${title} case study`}>Case study <ArrowRight /></Link>}
      <a href={url} aria-label={`${title} source on GitHub`}>Source <ArrowUpRight /></a>
      {evidence && <a href={`${url}/blob/${evidence[1]}`}>{evidence[0]} <ArrowUpRight /></a>}
    </div>
  )
}

export default function Home() {
  return (
    <div className="folio" id="home">
      <a className="skip" href="#projects">Skip to projects</a>
      <Header />
      <main>
        <section className="intro wrap" aria-labelledby="name">
          <div>
            <p className="kicker"><span /> Open to internships</p>
            <h1 id="name">Anushka<span>.</span></h1>
            <h2>Backend engineering &amp; applied AI</h2>
            <p className="summary">
              I’m a computer science student in Kanpur. My projects include a delivery routing API,
              a PDF search tool and a compiler that reads Roman and Devanagari scripts.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">View my work <ArrowDown size={18} /></a>
              <a href={profile.github}><Github size={20} /> GitHub <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <RouteExample />
        </section>
        <section id="projects" className="wrap" aria-labelledby="work-title">
          <h2 className="section-title" id="work-title">Selected work</h2>
          {projects.map((project, index) => (
            <article key={project.repo} className="project">
              <div className="title-block">
                <span className="number">0{index + 1}</span>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.area}</p>
                </div>
              </div>
              <div>
                <p>{project.description}</p>
                <p className="tools">{project.tools}</p>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </section>
        <section className="wrap more" aria-labelledby="more-title">
          <h2 id="more-title" className="section-title">Monitoring &amp; computer vision</h2>
          <div className="more-grid">
            {experiments.map(project => (
              <article key={project.repo}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ProjectLinks project={project} />
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="about">
          <div className="wrap">
            <h2 className="section-title">About me</h2>
            <div>
              <p>I’m studying computer science with a focus on AI and machine learning
                at Dr. A.P.J. Abdul Kalam Technical University. I expect to graduate in 2027.</p>
              <p>I like to start with a question I can test. Does a faster routing algorithm
                still find the shortest path? Can I trace a generated answer back to the page
                it came from? These questions shape how I design APIs and write tests.</p>
              <dl id="skills">
                <div><dt>Backend</dt><dd>Python, FastAPI, TypeScript, Express, PostgreSQL, Redis</dd></div>
                <div><dt>Applied AI</dt><dd>PyTorch, OpenCV, XGBoost, FAISS</dd></div>
                <div><dt>Web &amp; delivery</dt><dd>React, Vite, Docker, GitHub Actions</dd></div>
              </dl>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" className="wrap">
        <h2 className="section-title">Get in touch</h2>
        <p>I’m open to software engineering internships and collaborations.</p>
        <a className="email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a>
        <div className="footer-links">
          <a href={profile.github}><Github size={18} /> GitHub</a>
          <a href={profile.linkedin}><Linkedin size={18} /> LinkedIn</a>
          <a href="#home">Back to top <ArrowUp size={16} /></a>
        </div>
      </footer>
    </div>
  )
}
