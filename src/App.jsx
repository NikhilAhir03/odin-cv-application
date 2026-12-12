import { useState } from 'react'
import GeneralSection from './components/GeneralSection.jsx'
import EntrySection from './components/EntrySection.jsx'
import CvPreview from './components/CvPreview.jsx'
import { educationFields, emptyCv, experienceFields, formatRange, sampleCv } from './data/cv.js'
import './styles/app.css'

function App() {
  const [cv, setCv] = useState(sampleCv)
  // Bumped when the whole CV is replaced, so the sections start again
  // from the new values instead of keeping half-typed drafts.
  const [version, setVersion] = useState(0)

  function replaceCv(next) {
    setCv(next)
    setVersion((current) => current + 1)
  }

  function saveGeneral(general) {
    setCv((current) => ({ ...current, general }))
  }

  function saveEntry(list, entry) {
    setCv((current) => {
      const exists = current[list].some((item) => item.id === entry.id)
      return {
        ...current,
        [list]: exists
          ? current[list].map((item) => (item.id === entry.id ? entry : item))
          : [...current[list], entry],
      }
    })
  }

  function removeEntry(list, id) {
    setCv((current) => ({ ...current, [list]: current[list].filter((item) => item.id !== id) }))
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>CV Builder</h1>
          <p>Fill in each section and press Submit. The page on the right updates as you go.</p>
        </div>
        <div className="app-actions">
          <button type="button" className="button" onClick={() => replaceCv(sampleCv)}>
            Load example
          </button>
          <button type="button" className="button" onClick={() => replaceCv(emptyCv)}>
            Clear all
          </button>
          <button type="button" className="button button-primary" onClick={() => window.print()}>
            Print / save PDF
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="editor" key={version}>
          <GeneralSection general={cv.general} onSave={saveGeneral} />

          <EntrySection
            title="Education"
            addLabel="Add education"
            fields={educationFields}
            entries={cv.education}
            onSave={(entry) => saveEntry('education', entry)}
            onRemove={(id) => removeEntry('education', id)}
            summarise={(entry) => ({
              heading: entry.study,
              sub: entry.school,
              dates: formatRange(entry.from, entry.to),
            })}
          />

          <EntrySection
            title="Experience"
            addLabel="Add experience"
            fields={experienceFields}
            entries={cv.experience}
            onSave={(entry) => saveEntry('experience', entry)}
            onRemove={(id) => removeEntry('experience', id)}
            summarise={(entry) => ({
              heading: entry.position,
              sub: entry.company,
              dates: formatRange(entry.from, entry.to),
            })}
          />
        </div>

        <CvPreview cv={cv} />
      </main>
    </div>
  )
}

export default App
