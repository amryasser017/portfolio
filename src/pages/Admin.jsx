import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { isFirebaseConfigured } from '../lib/firebase'
import { useUser } from '../hooks/useUser'
import { signOut } from '../services/auth'
import LoginForm from '../admin/LoginForm'
import ProjectsPanel from '../admin/ProjectsPanel'
import SkillsPanel from '../admin/SkillsPanel'
import ProfilePanel from '../admin/ProfilePanel'
import SeedPanel from '../admin/SeedPanel'
import '../admin/admin.css'

export default function Admin() {
  useEffect(() => {
    document.title = 'Admin | Amr Yasser'
  }, [])
  return isFirebaseConfigured ? <AdminGate /> : <NotConfigured />
}

/** Shows the login form or the panel. Data stays safe either way: firestore.rules decide who can write. */
function AdminGate() {
  const user = useUser()
  if (user === undefined) return <p className="page-message">Checking your sign-in…</p>
  return user ? <Dashboard email={user.email} /> : <LoginForm />
}

function NotConfigured() {
  return (
    <main className="page-message">
      <h1>The admin panel isn't connected yet</h1>
      <p>Add the Firebase settings listed in SETUP.md, then redeploy.</p>
      <p><Link to="/">Go to the portfolio</Link></p>
    </main>
  )
}

const tabs = [
  { id: 'projects', label: 'Projects', Panel: ProjectsPanel },
  { id: 'skills', label: 'Skills', Panel: SkillsPanel },
  { id: 'profile', label: 'Profile', Panel: ProfilePanel },
  { id: 'import', label: 'Import', Panel: SeedPanel },
]

function Dashboard({ email }) {
  const [activeId, setActiveId] = useState('projects')
  const { Panel } = tabs.find((tab) => tab.id === activeId)
  return (
    <div className="admin wrap">
      <header className="admin-top">
        <h1>Portfolio admin</h1>
        <div className="admin-account">
          <span>{email}</span>
          <a className="button small quiet" href="/" target="_blank" rel="noreferrer">View site</a>
          <button type="button" className="button small quiet" onClick={signOut}>Sign out</button>
        </div>
      </header>
      <nav className="admin-tabs" aria-label="Sections">
        {tabs.map(({ id, label }) => (
          <button key={id} type="button" aria-current={id === activeId ? 'page' : undefined} onClick={() => setActiveId(id)}>{label}</button>
        ))}
      </nav>
      <main><Panel /></main>
    </div>
  )
}
