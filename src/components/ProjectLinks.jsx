/** The same three actions everywhere a project appears. Pass no onOpen to leave out Details. */
export default function ProjectLinks({ project, onOpen }) {
  const { title, liveUrl, githubUrl, details } = project
  return (
    <div className="project-links">
      {liveUrl && (
        <a className="button small" href={liveUrl} target="_blank" rel="noreferrer">
          Live site<span className="visually-hidden"> for {title} (opens in a new tab)</span>
        </a>
      )}
      {githubUrl && (
        <a className="button small quiet" href={githubUrl} target="_blank" rel="noreferrer">
          GitHub<span className="visually-hidden"> for {title} (opens in a new tab)</span>
        </a>
      )}
      {onOpen && details && (
        <button type="button" className="button small quiet" onClick={() => onOpen(project)}>
          Details<span className="visually-hidden"> about {title}</span>
        </button>
      )}
    </div>
  )
}
