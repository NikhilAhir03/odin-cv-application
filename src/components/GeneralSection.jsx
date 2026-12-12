import { useState } from 'react'
import Field from './Field.jsx'
import Section from './Section.jsx'

const DASH = String.fromCharCode(8212)

function isEmpty(general) {
  return Object.values(general).every((value) => value.trim() === '')
}

function GeneralSection({ general, onSave }) {
  const [editing, setEditing] = useState(isEmpty(general))
  const [draft, setDraft] = useState(general)

  function update(name, value) {
    setDraft((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSave(draft)
    setEditing(false)
  }

  function startEditing() {
    setDraft(general)
    setEditing(true)
  }

  if (!editing) {
    return (
      <Section title="General information">
        <dl className="summary">
          <div>
            <dt>Name</dt>
            <dd>{general.name || DASH}</dd>
          </div>
          <div>
            <dt>Job title</dt>
            <dd>{general.title || DASH}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{general.email || DASH}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{general.phone || DASH}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{general.location || DASH}</dd>
          </div>
        </dl>
        <div className="section-actions">
          <button type="button" className="button" onClick={startEditing}>
            Edit
          </button>
        </div>
      </Section>
    )
  }

  return (
    <Section title="General information">
      <form className="form" onSubmit={handleSubmit}>
        <Field
          label="Full name"
          value={draft.name}
          onChange={(value) => update('name', value)}
          autoComplete="name"
          required
        />
        <Field
          label="Job title"
          value={draft.title}
          onChange={(value) => update('title', value)}
          placeholder="Front-end developer"
        />
        <Field
          label="Email"
          type="email"
          value={draft.email}
          onChange={(value) => update('email', value)}
          autoComplete="email"
          required
        />
        <Field
          label="Phone number"
          type="tel"
          value={draft.phone}
          onChange={(value) => update('phone', value)}
          autoComplete="tel"
          required
        />
        <Field
          label="Location"
          value={draft.location}
          onChange={(value) => update('location', value)}
          placeholder="City, country"
        />
        <div className="section-actions">
          <button type="submit" className="button button-primary">
            Submit
          </button>
        </div>
      </form>
    </Section>
  )
}

export default GeneralSection
