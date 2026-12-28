import { useState } from 'react'

const trimText = (values) =>
  Object.fromEntries(Object.entries(values).map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value]))

/** Form values, validation on submit, and props for each kind of field. */
export function useForm(initial, validate, onValid) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const set = (name, value) => setValues((current) => ({ ...current, [name]: value }))

  return {
    text: (name) => ({ name, value: values[name] ?? '', error: errors[name], onChange: (event) => set(name, event.target.value) }),
    check: (name) => ({ name, checked: Boolean(values[name]), onChange: (event) => set(name, event.target.checked) }),
    submit: (event) => {
      event.preventDefault()
      const clean = trimText(values)
      const found = validate(clean)
      setErrors(found)
      const [firstInvalid] = Object.keys(found)
      if (firstInvalid) event.currentTarget.elements[firstInvalid]?.focus()
      else onValid(clean)
    },
  }
}
