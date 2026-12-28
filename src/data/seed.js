import raw from './seed.json'

const slug = (text) => text.toLowerCase().replace(/\+/g, 'p').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Fills in the fields the JSON leaves out. Ids are stable, which is what makes
// importing the seed twice safe.
export const seedProfile = raw.profile

export const seedSkills = raw.skills.map((skill, index) => ({
  id: slug(skill.name),
  visible: true,
  ...skill,
  order: index + 1,
}))

export const seedProjects = raw.projects.map((project, index) => ({
  details: '',
  liveUrl: '',
  githubUrl: '',
  imageUrl: '',
  coverText: '',
  featured: false,
  visible: true,
  ...project,
  order: index + 1,
}))
