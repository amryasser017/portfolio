import './Skills.css'

function groupByCategory(skills) {
  const groups = new Map()
  for (const skill of skills) {
    groups.set(skill.category, [...(groups.get(skill.category) ?? []), skill])
  }
  return [...groups]
}

export default function Skills({ skills, loading }) {
  return (
    <section id="skills" className="band skills" aria-labelledby="skills-heading">
      <div className="wrap">
        <h2 id="skills-heading">Skills</h2>
        {loading && <p role="status">Loading skills…</p>}
        {!loading && skills.length === 0 && <p>No skills are published yet.</p>}
        {!loading && (
          <dl className="skill-groups">
            {groupByCategory(skills).map(([category, items]) => (
              <div key={category}>
                <dt>{category}</dt>
                {items.map((skill) => <dd key={skill.id}>{skill.name}</dd>)}
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}
