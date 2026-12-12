import { useState } from 'react'
import EntryForm from './EntryForm.jsx'
import Section from './Section.jsx'

function blankEntry(fields) {
  const entry = { id: crypto.randomUUID() }
  for (const field of fields) entry[field.name] = ''
  return entry
}

// A list of entries (education or experience). One entry at a time can be
// open as a form; the rest are shown as short summaries with an Edit button.
function EntrySection({ title, addLabel, fields, entries, onSave, onRemove, summarise }) {
  const [openId, setOpenId] = useState(null)
  const [newEntry, setNewEntry] = useState(null)

  function startAdding() {
    setNewEntry(blankEntry(fields))
    setOpenId(null)
  }

  function startEditing(id) {
    setOpenId(id)
    setNewEntry(null)
  }

  function handleSave(entry) {
    onSave(entry)
    setOpenId(null)
    setNewEntry(null)
  }

  return (
    <Section title={title}>
      {entries.length === 0 && !newEntry && <p className="section-empty">Nothing added yet.</p>}

      <ul className="entries">
        {entries.map((entry) => {
          if (entry.id === openId) {
            return (
              <li key={entry.id} className="entry entry-open">
                <EntryForm
                  fields={fields}
                  entry={entry}
                  onSubmit={handleSave}
                  onCancel={() => setOpenId(null)}
                />
              </li>
            )
          }

          const summary = summarise(entry)
          return (
            <li key={entry.id} className="entry">
              <div className="entry-text">
                <p className="entry-heading">{summary.heading}</p>
                <p className="entry-sub">{summary.sub}</p>
                <p className="entry-dates">{summary.dates}</p>
              </div>
              <div className="entry-buttons">
                <button
                  type="button"
                  className="button"
                  onClick={() => startEditing(entry.id)}
                  aria-label={`Edit ${summary.heading}`}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="button button-danger"
                  onClick={() => onRemove(entry.id)}
                  aria-label={`Delete ${summary.heading}`}
                >
                  Delete
                </button>
              </div>
            </li>
          )
        })}

        {newEntry && (
          <li key={newEntry.id} className="entry entry-open">
            <EntryForm
              fields={fields}
              entry={newEntry}
              onSubmit={handleSave}
              onCancel={() => setNewEntry(null)}
            />
          </li>
        )}
      </ul>

      {!newEntry && (
        <div className="section-actions">
          <button type="button" className="button" onClick={startAdding}>
            + {addLabel}
          </button>
        </div>
      )}
    </Section>
  )
}

export default EntrySection
