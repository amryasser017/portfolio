import { useState } from 'react'
import ShotImage from './ShotImage'
import { hostOf } from '../lib/format'
import './Hero.css'

const MAX_SITES = 7

export default function Hero({ profile, projects, loading }) {
  const sites = projects.filter((project) => project.liveUrl && project.imageUrl).slice(0, MAX_SITES)
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="wrap hero-grid">
        <div className="hero-intro">
          <h1 id="hero-name">{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="actions">
            <a className="button" href={`mailto:${profile.email}`}>Email me</a>
            {profile.cvUrl && <a className="button quiet" href={profile.cvUrl} download>Download CV</a>}
            <a className="button quiet" href={profile.github}>GitHub</a>
            <a className="button quiet" href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>
        {loading ? <div className="showcase showcase-loading" aria-hidden="true" /> : sites.length > 0 && <Showcase sites={sites} />}
      </div>
    </section>
  )
}

/** The list of live sites, with a preview of whichever one is pointed at or focused. */
function Showcase({ sites }) {
  const [activeId, setActiveId] = useState((sites[1] ?? sites[0]).id) // the first site already leads the Projects section
  const active = sites.find((site) => site.id === activeId) ?? sites[0]

  return (
    <div className="showcase">
      <div className="browser" aria-hidden="true">
        <div className="browser-bar">{hostOf(active.liveUrl)}</div>
        <div className="browser-view" key={active.id}>
          <ShotImage src={active.imageUrl} eager sizes="(max-width: 940px) 92vw, 620px" />
        </div>
      </div>
      <h2 className="showcase-heading">Live now. Open any of them.</h2>
      <ul className="showcase-list">
        {sites.map((site) => (
          <li key={site.id}>
            <a
              href={site.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={site.id === active.id ? 'is-active' : undefined}
              onMouseEnter={() => setActiveId(site.id)}
              onFocus={() => setActiveId(site.id)}
            >
              {site.title}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
