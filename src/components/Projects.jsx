import ProjectCard from './ProjectCard'
import ProjectLinks from './ProjectLinks'
import './Projects.css'

export default function Projects({ projects, status, onRetry, onOpen }) {
  const featured = projects.filter((project) => project.featured)
  const others = projects.filter((project) => !project.featured)

  return (
    <section id="projects" className="band band-purple" aria-labelledby="projects-heading">
      <div className="wrap">
        <h2 id="projects-heading">Projects</h2>
        {status === 'loading' && <ProjectsLoading />}
        {status === 'error' && (
          <p className="notice" role="status">
            The latest updates couldn't load, so this is a saved copy.{' '}
            <button type="button" className="text-button" onClick={onRetry}>Try again</button>
          </p>
        )}
        {status !== 'loading' && projects.length === 0 && <p className="notice">No projects are published yet.</p>}
        {status !== 'loading' && (
          <>
            {featured.length > 0 && (
              <ul className="card-grid">
                {featured.map((project) => <ProjectCard key={project.id} project={project} onOpen={onOpen} />)}
              </ul>
            )}
            {others.length > 0 && <MoreProjects projects={others} onOpen={onOpen} />}
          </>
        )}
      </div>
    </section>
  )
}

function MoreProjects({ projects, onOpen }) {
  return (
    <>
      <h3 className="more-heading">More projects</h3>
      <ul className="more-list">
        {projects.map((project) => (
          <li key={project.id}>
            <div>
              <h4>{project.title}</h4>
              <p>{project.summary}</p>
              <p className="tech">{project.tech.join(', ')}</p>
            </div>
            <ProjectLinks project={project} onOpen={onOpen} />
          </li>
        ))}
      </ul>
    </>
  )
}

function ProjectsLoading() {
  return (
    <div role="status">
      <span className="visually-hidden">Loading projects</span>
      <div className="card-grid" aria-hidden="true">
        {[1, 2, 3].map((key) => <div key={key} className="card card-loading" />)}
      </div>
    </div>
  )
}
