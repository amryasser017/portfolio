import { useCallback, useEffect, useState } from 'react'
import Field from './Field'
import FormActions from './FormActions'
import { useForm } from './useForm'
import { describeError } from './errors'
import { linesOf } from '../lib/format'
import { loadProfile, saveProfile } from '../services/admin'
import { validateProfile } from '../lib/validation'

export default function ProfilePanel() {
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')
  const load = useCallback(() => {
    loadProfile().then(setProfile, (failure) => setError(describeError(failure)))
  }, [])
  useEffect(load, [load])

  if (error) return <p className="form-error" role="alert">{error}</p>
  return profile ? <ProfileForm profile={profile} /> : <p>Loading…</p>
}

// Highlights are edited as plain lines: "Title | description".
const toLines = (highlights = []) => highlights.map(({ label, text }) => `${label} | ${text}`).join('\n')
const fromLines = (text) =>
  linesOf(text).map((line) => {
    const [label, ...rest] = line.split('|')
    return { label: label.trim(), text: rest.join('|').trim() }
  })

function ProfileForm({ profile }) {
  const [state, setState] = useState({ busy: false, message: '', error: '' })
  const { text, submit } = useForm({ ...profile, highlights: toLines(profile.highlights) }, validateProfile, async (values) => {
    setState({ busy: true, message: '', error: '' })
    try {
      await saveProfile({ ...values, highlights: fromLines(values.highlights) })
      setState({ busy: false, message: 'Saved', error: '' })
    } catch (failure) {
      setState({ busy: false, message: '', error: describeError(failure) })
    }
  })
  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field label="Name" {...text('name')} />
      <Field label="Title" {...text('title')} />
      <Field label="Tagline" {...text('tagline')} />
      <Field label="About" hint="Each new line becomes a paragraph" multiline rows="7" {...text('aboutText')} />
      <Field label="Highlights" hint="One per line, written as: Title | description" multiline rows="6" {...text('highlights')} />
      <Field label="Location" {...text('location')} />
      <Field label="Email" type="email" {...text('email')} />
      <Field label="GitHub link" {...text('github')} />
      <Field label="LinkedIn link" {...text('linkedin')} />
      <Field label="CV link" hint="Adds a Download CV button. Leave empty to hide it." {...text('cvUrl')} />
      <Field label="Photo link" {...text('photoUrl')} />
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <FormActions busy={state.busy} />
      <p role="status">{state.message}</p>
    </form>
  )
}
