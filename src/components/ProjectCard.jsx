import ShotImage from './ShotImage'
import ProjectLinks from './ProjectLinks'

export default function ProjectCard({ project, onOpen }) {
  return (
    <li className="card">
      <div className={project.imageUrl ? 'card-cover' : 'card-cover card-cover-text'} aria-hidden="true">
        {project.imageUrl ? (
          <ShotImage src={project.imageUrl} sizes="(max-width: 760px) 92vw, 600px" />
        ) : (
          <span>{project.coverText || project.title}</span>
        )}
      </div>
      <div className="card-body">
        {project.kind && <p className="card-kind">{project.kind}</p>}
        <h3>{project.title}</h3>
        <p className="card-summary">{project.summary}</p>
        <ul className="tags" aria-label="Built with">
          {project.tech.map((name) => <li key={name}>{name}</li>)}
        </ul>
        <ProjectLinks project={project} onOpen={onOpen} />
      </div>
    </li>
  )
}
