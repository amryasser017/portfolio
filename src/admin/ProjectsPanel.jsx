import CollectionPanel from './CollectionPanel'
import Field, { Checkbox } from './Field'
import FormActions from './FormActions'
import { useForm } from './useForm'
import { projectsApi } from '../services/admin'
import { validateProject } from '../lib/validation'

const blank = { title: '', kind: '', summary: '', details: '', tech: [], liveUrl: '', githubUrl: '', imageUrl: '', coverText: '', featured: false, visible: true }

export default function ProjectsPanel() {
  return (
    <CollectionPanel
      api={projectsApi}
      noun="project"
      nameOf={(project) => project.title}
      detailOf={(project) => [project.featured ? 'Featured' : 'In the list', project.liveUrl ? 'has a live link' : 'no live link'].join(', ')}
      blank={blank}
      Form={ProjectForm}
    />
  )
}

function ProjectForm({ item, busy, onSave, onCancel }) {
  const { text, check, submit } = useForm({ ...item, tech: item.tech.join(', ') }, validateProject, (values) =>
    onSave({ ...values, tech: values.tech.split(',').map((name) => name.trim()).filter(Boolean) }),
  )
  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field label="Title" {...text('title')} />
      <Field label="Type" hint="For example: Client work, Personal, University" {...text('kind')} />
      <Field label="Summary" hint="One or two sentences for the card" multiline rows="3" {...text('summary')} />
      <Field label="Details" hint="One point per line. Shown when someone opens Details." multiline rows="6" {...text('details')} />
      <Field label="Built with" hint="Separate with commas" {...text('tech')} />
      <Field label="Live site link" inputMode="url" {...text('liveUrl')} />
      <Field label="GitHub link" inputMode="url" {...text('githubUrl')} />
      <Field label="Image link" hint="A https:// link, or a path like /shots/forge.webp" {...text('imageUrl')} />
      <Field label="Cover text" hint="Shown large on the card when there is no image" {...text('coverText')} />
      <Checkbox label="Featured: show as a large card" {...check('featured')} />
      <Checkbox label="Visible on the site" {...check('visible')} />
      <FormActions busy={busy} onCancel={onCancel} />
    </form>
  )
}
