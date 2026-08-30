import './ProjectCard.css'
function ProjectCard({ title, description, tag, tech, highlighted }) {
    return (
        <div className={highlighted ? "project-card highlighted" : "project-card"}>
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="tag">{tag}</span>
            <div className="tech">
                {tech.map((t)=> (
                    <span key={t} className="tech-badge">{t}</span>
                ))}
            </div>
        </div>
    )
}

export default ProjectCard