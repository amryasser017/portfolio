import './Contact.css'

export default function Contact({ profile }) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <h2 id="contact-heading">Have a role or a project in mind?</h2>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="contact-foot">
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.github}>GitHub</a>
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  )
}
