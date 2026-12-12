import { useId } from 'react'

function Field({ label, type = 'text', hint, value, onChange, ...rest }) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const shared = {
    id,
    value,
    onChange: (event) => onChange(event.target.value),
    'aria-describedby': hintId,
    ...rest,
  }

  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {rest.required && <span className="field-required"> *</span>}
      </label>
      {type === 'textarea' ? <textarea rows={4} {...shared} /> : <input type={type} {...shared} />}
      {hint && (
        <p className="field-hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  )
}

export default Field
