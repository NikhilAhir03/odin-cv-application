import { useState } from 'react'
import Field from './Field.jsx'

function EntryForm({ fields, entry, onSubmit, onCancel }) {
  const [draft, setDraft] = useState(entry)
  const [error, setError] = useState('')

  function update(name, value) {
    setDraft((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (draft.from && draft.to && draft.to < draft.from) {
      setError('The end date is before the start date.')
      return
    }
    onSubmit(draft)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {fields.map((field) => (
        <Field
          key={field.name}
          label={field.label}
          type={field.type}
          hint={field.hint}
          placeholder={field.placeholder}
          required={field.required}
          value={draft[field.name]}
          onChange={(value) => update(field.name, value)}
        />
      ))}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="section-actions">
        <button type="button" className="button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="button button-primary">
          Submit
        </button>
      </div>
    </form>
  )
}

export default EntryForm
