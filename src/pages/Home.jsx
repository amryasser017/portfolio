import { useState } from 'react'
import { useContent } from '../hooks/useContent'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import ProjectDialog from '../components/ProjectDialog'
import Contact from '../components/Contact'

export default function Home() {
  const { status, content, retry } = useContent()
  const [openProject, setOpenProject] = useState(null)
  const { profile, skills, projects } = content
  const loading = status === 'loading'

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header name={profile.name} />
      <main id="main">
        <Hero profile={profile} projects={projects} loading={loading} />
        <Projects projects={projects} status={status} onRetry={retry} onOpen={setOpenProject} />
        <About profile={profile} />
        <Skills skills={skills} loading={loading} />
        <Contact profile={profile} />
      </main>
      {openProject && <ProjectDialog project={openProject} onClose={() => setOpenProject(null)} />}
    </>
  )
}
