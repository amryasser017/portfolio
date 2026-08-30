import './Skills.css'
const skills = [
  "Python","C++", "JavaScript", "React", "Django", "Django REST Framework",
  "Flask", "MySQL", "PostgreSQL", "SQLite", "MongoDB",
  "JWT Authentication", "Docker", "Git & GitHub", "REST APIs",
  "HTML", "CSS", "Tailwind CSS", "CI/CD (GitHub Actions)"
];

const alsoWorkingWith = [
  "AWS", "TypeScript", "Next.js", "Vue.js", "FastAPI",
  "Node.js / Express", "GraphQL", "Redis", "Celery"
];

function Skills() {
    return (
        <section id="skills">
            <h2>My Skills</h2>
            <div className="skills-grid">
                {skills.map((skill) => (
                    <p key={skill}>{skill}</p>
                ))}
            </div>
            <br /><br />
            <h2>Also Working With:</h2>
            <div className="also-working-with-viewport">
                {alsoWorkingWith.map((skill, index) => (
                    <p key={skill} className="also-working-with-badge" style={{ '--i': index }}>
                        {skill}
                    </p>
                ))}
            </div>
        </section>
    )
}
export default Skills