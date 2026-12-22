import { useState } from 'react'
import { useSite } from '../lib/site.js'

/** Edit and Delete buttons. Only the owner sees them. */
export function OwnerActions({ title, onEdit, onDelete }) {
  const { isOwner } = useSite()
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState(null)
  if (!isOwner) return null

  async function confirmDelete() {
    if (!window.confirm(`Delete “${title}”? This can’t be undone.`)) return
    setDeleting(true)
    setError(null)
    try {
      await onDelete()
    } catch (problem) {
      setError(problem.message)
      setDeleting(false)
    }
  }

  return (
    <div className="owner-actions">
      <button className="link-btn" type="button" aria-label={`Edit ${title}`} onClick={onEdit}>Edit</button>
      <button className="link-btn" type="button" aria-label={`Delete ${title}`} disabled={deleting} onClick={confirmDelete}>
        {deleting ? 'Deleting…' : 'Delete'}
      </button>
      {error && <span className="form-error" role="alert">Not deleted. {error}</span>}
    </div>
  )
}
