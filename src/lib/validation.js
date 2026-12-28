// Pure checks for the admin forms. Each returns { field: message }.
const isHttps = (value) => {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}
const isSitePath = (value) => /^\/(?!\/)/.test(value)

function checkUrls(values, fields, errors, { allowPath = [] } = {}) {
  for (const field of fields) {
    const value = values[field]
    if (!value || isHttps(value)) continue
    if (allowPath.includes(field) && isSitePath(value)) continue
    errors[field] = 'Enter a full link that starts with https://'
  }
}

export function validateProject(project) {
  const errors = {}
  if (!project.title) errors.title = 'Enter a title'
  if (!project.summary) errors.summary = 'Enter a short summary'
  checkUrls(project, ['liveUrl', 'githubUrl', 'imageUrl'], errors, { allowPath: ['imageUrl'] })
  return errors
}

export function validateProfile(profile) {
  const errors = {}
  if (!profile.name) errors.name = 'Enter your name'
  if (!profile.title) errors.title = 'Enter your title'
  if (!/^\S+@\S+\.\S+$/.test(profile.email)) errors.email = 'Enter a valid email address'
  checkUrls(profile, ['github', 'linkedin', 'photoUrl', 'cvUrl'], errors, { allowPath: ['photoUrl', 'cvUrl'] })
  return errors
}

export function validateSkill(skill) {
  const errors = {}
  if (!skill.name) errors.name = 'Enter a skill name'
  if (!skill.category) errors.category = 'Enter a category'
  return errors
}
