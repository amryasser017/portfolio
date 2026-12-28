// Owner-only reads and writes. The real protection is firestore.rules: these
// calls fail for anyone else, whatever the interface shows.
import { getDb } from '../lib/firebase'
import { seedProfile, seedProjects, seedSkills } from '../data/seed'

const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0)

async function listAll(name) {
  const { db, fs } = await getDb()
  const snapshot = await fs.getDocs(fs.collection(db, name))
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })).sort(byOrder)
}

async function save(name, { id, ...data }) {
  const { db, fs } = await getDb()
  if (id) {
    await fs.setDoc(fs.doc(db, name, id), data, { merge: true })
    return id
  }
  const created = await fs.addDoc(fs.collection(db, name), { ...data, createdAt: fs.serverTimestamp() })
  return created.id
}

async function remove(name, id) {
  const { db, fs } = await getDb()
  await fs.deleteDoc(fs.doc(db, name, id))
}

/** Saves the position of every item in one batch, so the order is never half-written. */
async function saveOrder(name, ids) {
  const { db, fs } = await getDb()
  const batch = fs.writeBatch(db)
  ids.forEach((id, index) => batch.update(fs.doc(db, name, id), { order: index + 1 }))
  await batch.commit()
}

const collectionApi = (name) => ({
  list: () => listAll(name),
  save: (item) => save(name, item),
  remove: (id) => remove(name, id),
  saveOrder: (ids) => saveOrder(name, ids),
})

export const projectsApi = collectionApi('projects')
export const skillsApi = collectionApi('skills')

export async function loadProfile() {
  const { db, fs } = await getDb()
  const snapshot = await fs.getDoc(fs.doc(db, 'profile', 'main'))
  return snapshot.exists() ? { ...seedProfile, ...snapshot.data() } : seedProfile
}

export async function saveProfile(profile) {
  const { db, fs } = await getDb()
  await fs.setDoc(fs.doc(db, 'profile', 'main'), profile)
}

/** Adds only what is missing. Running it again never duplicates or overwrites. */
export async function importSeed() {
  const { db, fs } = await getDb()
  const [projects, skills, profile] = await Promise.all([
    listAll('projects'),
    listAll('skills'),
    fs.getDoc(fs.doc(db, 'profile', 'main')),
  ])
  const batch = fs.writeBatch(db)
  let added = 0
  const addMissing = (name, seed, existing) => {
    const known = new Set(existing.map((item) => item.id))
    for (const { id, ...data } of seed) {
      if (known.has(id)) continue
      batch.set(fs.doc(db, name, id), { ...data, createdAt: fs.serverTimestamp() })
      added += 1
    }
  }
  addMissing('projects', seedProjects, projects)
  addMissing('skills', seedSkills, skills)
  if (!profile.exists()) {
    batch.set(fs.doc(db, 'profile', 'main'), seedProfile)
    added += 1
  }
  if (added > 0) await batch.commit()
  return added
}
