import CollectionPanel from './CollectionPanel'
import Field, { Checkbox } from './Field'
import FormActions from './FormActions'
import { useForm } from './useForm'
import { skillsApi } from '../services/admin'
import { validateSkill } from '../lib/validation'

const blank = { name: '', category: '', visible: true }

export default function SkillsPanel() {
  return (
    <CollectionPanel
      api={skillsApi}
      noun="skill"
      nameOf={(skill) => skill.name}
      detailOf={(skill) => skill.category}
      blank={blank}
      Form={SkillForm}
    />
  )
}

function SkillForm({ item, busy, onSave, onCancel }) {
  const { text, check, submit } = useForm(item, validateSkill, onSave)
  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field label="Name" {...text('name')} />
      <Field label="Category" hint="Use an existing category name to add to that group, for example Backend" {...text('category')} />
      <Checkbox label="Visible on the site" {...check('visible')} />
      <FormActions busy={busy} onCancel={onCancel} />
    </form>
  )
}
