import { linesOf } from '../lib/format'
import './About.css'

export default function About({ profile }) {
  return (
    <section id="about" className="band" aria-labelledby="about-heading">
      <div className="wrap about-grid">
        <div>
          <h2 id="about-heading">About</h2>
          {profile.photoUrl && <img className="about-photo" src={profile.photoUrl} alt={profile.name} loading="lazy" />}
          <div className="about-text">
            {linesOf(profile.aboutText).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        {profile.highlights?.length > 0 && (
          <dl className="highlights">
            {profile.highlights.map(({ label, text }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}
