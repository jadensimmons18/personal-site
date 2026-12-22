import { useId } from 'react'

/** A labelled text box. Pass lines for a taller one. */
export function Field({ label, hint, lines, ...input }) {
  const id = useId()
  const props = { id, 'aria-describedby': hint ? `${id}-hint` : undefined, autoComplete: 'off', ...input }
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {lines ? <textarea rows={lines} {...props} /> : <input type="text" {...props} />}
      {hint && <p className="field-hint" id={`${id}-hint`}>{hint}</p>}
    </div>
  )
}
