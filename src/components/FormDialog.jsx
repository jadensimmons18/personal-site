import { useEffect, useRef, useState } from 'react'

/** A form in a pop-up. onSave gets the FormData, and may throw to show an error. */
export function FormDialog({ heading, onSave, onClose, children }) {
  const dialog = useRef(null)
  const changed = useRef(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => { dialog.current.showModal() }, [])

  const mayClose = () => !saving && (!changed.current || window.confirm('Close without saving your changes?'))

  async function submit(event) {
    event.preventDefault()
    setSaving(true)
    setError(null)
    try {
      await onSave(new FormData(event.target))
      onClose()
    } catch (problem) {
      setError(problem.message)
      setSaving(false)
    }
  }

  return (
    <dialog
      ref={dialog}
      className="dialog"
      aria-label={heading}
      onCancel={(event) => {
        if (event.target !== dialog.current) return // the file picker closing
        event.preventDefault()
        if (mayClose()) onClose()
      }}
    >
      <form onSubmit={submit} onInput={() => { changed.current = true }}>
        <h2>{heading}</h2>
        {children}
        {error && <p className="form-error" role="alert">Not saved. {error}</p>}
        <div className="form-buttons">
          <button className="btn ghost" type="button" disabled={saving} onClick={() => mayClose() && onClose()}>Cancel</button>
          <button className="btn" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
        </div>
      </form>
    </dialog>
  )
}
