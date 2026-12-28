// Public reads. Components never talk to Firebase directly.
import { getDb, isFirebaseConfigured } from '../lib/firebase'
import { seedProfile, seedProjects, seedSkills } from '../data/seed'

const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0)
const visibleInOrder = (items) => items.filter((item) => item.visible).sort(byOrder)

/** The copy that ships with the site. Used before Firebase is set up, or if it is unreachable. */
export const savedContent = {
  profile: seedProfile,
  skills: visibleInOrder(seedSkills),
  projects: visibleInOrder(seedProjects),
}

async function getVisible(name) {
  const { db, fs } = await getDb()
  // Sorting happens here rather than in the query, so no composite index is needed.
  const snapshot = await fs.getDocs(fs.query(fs.collection(db, name), fs.where('visible', '==', true)))
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })).sort(byOrder)
}

async function getProfile() {
  const { db, fs } = await getDb()
  const snapshot = await fs.getDoc(fs.doc(db, 'profile', 'main'))
  return snapshot.exists() ? { ...seedProfile, ...snapshot.data() } : null
}

export async function getPublicContent() {
  if (!isFirebaseConfigured) return savedContent
  const [profile, skills, projects] = await Promise.all([getProfile(), getVisible('skills'), getVisible('projects')])
  // Connected but nothing imported yet: keep showing the saved copy.
  if (!profile && skills.length === 0 && projects.length === 0) return savedContent
  return { profile: profile ?? seedProfile, skills, projects }
}
