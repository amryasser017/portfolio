import { useId } from 'react'

/** A labelled input or textarea with its hint and error wired up for screen readers. */
export default function Field({ label, hint, error, multiline = false, ...props }) {
  const id = useId()
  const Input = multiline ? 'textarea' : 'input'
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      <Input id={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy || undefined} {...props} />
      {error && <p id={`${id}-error`} className="form-error">{error}</p>}
    </div>
  )
}

export function Checkbox({ label, ...props }) {
  return (
    <label className="checkbox">
      <input type="checkbox" {...props} />
      {label}
    </label>
  )
}
