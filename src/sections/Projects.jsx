import ProjectCard from '../components/ProjectCard';
import './Projects.css'
const projects = [
  {
    title: "Secured Bank System",
    description: "A secure banking application developed for the DeepMinds Competition, featuring authentication, transaction processing, and data protection mechanisms.",
    tag: "🏆 1st Place, DeepMinds Competition",
    tech: ["Python", "Django", "PostgreSQL", "JWT"],
    highlighted: true
  },
  {
    title: "EVORAZAR ERP System",
    description: "A full-featured ERP system developed as a real client project, covering multiple business operations and management modules.",
    tag: "Client Project, EVORAZAR",
    tech: ["React", "Django", "MySQL"],
    highlighted: false
  },
  {
    title: "EVORAZAR File Portal",
    description: "A file management platform supporting file upload, download, and preview across multiple file types, with dark and light themes and undo/redo functionality.",
    tag: "Client Project, EVORAZAR",
    tech: ["React", "Flask", "MySQL"],
    highlighted: false
  },
  {
    title: "E-Commerce Store",
    description: "A full-stack e-commerce platform featuring product management, shopping cart, checkout, and order processing, with stock validation and role-based product controls.",
    tag: "Personal Project",
    tech: ["React", "Django REST Framework", "PostgreSQL"],
    highlighted: false
  },
  {
    title: "Blog Platform",
    description: "A full-stack blogging platform with JWT authentication, post management, CRUD functionality, and a responsive dark-themed interface.",
    tag: "Personal Project",
    tech: ["React", "Django REST Framework", "JWT"],
    highlighted: false
  },
  {
    title: "Toka Foundation Charity System",
    description:"A charity management platform developed to support Toka Foundation's donation tracking and operational management.",
    tag: "Non-Profit Project",
    tech: ["React", "Flask", "MySQL"],
    highlighted: false
  },
  {
    title: "Dragon Mind",
    description: "A multi-user task manager with folder organization, task status workflows (active/done/deleted), and JWT-authenticated accounts. Containerized with Docker for simple client deployment.",
    tag: "Client Project",
    tech: ["Flask", "MySQL", "JWT", "Docker"],
    highlighted: false
}
];



function Projects() {
    return (
        <section id="projects">
            <div className="projects-grid">
                {
                    projects.map((project) => (
                        <ProjectCard
                            key={project.title}
                            title={project.title}
                            description={project.description}
                            tag={project.tag}
                            tech={project.tech}
                            highlighted={project.highlighted}
                        />

                    ))
                }
            </div>
        </section>
    )
}
export default Projects