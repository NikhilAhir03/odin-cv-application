import { formatRange } from '../data/cv.js'
import '../styles/preview.css'

function CvPreview({ cv }) {
  const { general, education, experience } = cv
  const contact = [general.email, general.phone, general.location].filter(Boolean)
  const nothingYet = !general.name && education.length === 0 && experience.length === 0

  return (
    <article className="cv" aria-label="CV preview">
      {nothingYet ? (
        <p className="cv-placeholder">Your CV will appear here once you submit a section.</p>
      ) : (
        <>
          <header className="cv-header">
            <h2 className="cv-name">{general.name || 'Your name'}</h2>
            {general.title && <p className="cv-title">{general.title}</p>}
            {contact.length > 0 && (
              <ul className="cv-contact">
                {contact.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </header>

          {experience.length > 0 && (
            <section className="cv-section">
              <h3>Experience</h3>
              {experience.map((job) => (
                <div className="cv-item" key={job.id}>
                  <div className="cv-item-top">
                    <p className="cv-item-heading">{job.position}</p>
                    <p className="cv-item-dates">{formatRange(job.from, job.to)}</p>
                  </div>
                  <p className="cv-item-sub">{job.company}</p>
                  <DutyList text={job.duties} />
                </div>
              ))}
            </section>
          )}

          {education.length > 0 && (
            <section className="cv-section">
              <h3>Education</h3>
              {education.map((course) => (
                <div className="cv-item" key={course.id}>
                  <div className="cv-item-top">
                    <p className="cv-item-heading">{course.study}</p>
                    <p className="cv-item-dates">{formatRange(course.from, course.to)}</p>
                  </div>
                  <p className="cv-item-sub">{course.school}</p>
                </div>
              ))}
            </section>
          )}
        </>
      )}
    </article>
  )
}

function DutyList({ text }) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  if (lines.length === 0) return null

  return (
    <ul className="cv-duties">
      {lines.map((line, index) => (
        <li key={index}>{line}</li>
      ))}
    </ul>
  )
}

export default CvPreview
