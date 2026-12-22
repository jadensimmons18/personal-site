import { useEffect, useId, useState } from 'react'

/** Picks a picture and previews it. Sends the file as imageFile, and removeImage when it is cleared. */
export function ImageField({ current }) {
  const id = useId()
  const [picked, setPicked] = useState(null)
  const [removed, setRemoved] = useState(false)
  useEffect(() => () => { if (picked) URL.revokeObjectURL(picked) }, [picked])

  const shown = picked ?? (removed || current === 'network' ? null : current)
  return (
    <div className="field">
      <label htmlFor={id}>Picture</label>
      {shown && <img className="shot" src={shown} alt="" />}
      <input
        id={id}
        type="file"
        name="imageFile"
        accept="image/jpeg,image/png,image/webp"
        aria-describedby={`${id}-hint`}
        onChange={(event) => {
          const [file] = event.target.files
          setPicked(file ? URL.createObjectURL(file) : null)
        }}
      />
      <p className="field-hint" id={`${id}-hint`}>JPG, PNG or WebP. Pictures twice as wide as they are tall fit best.</p>
      {current && !picked && (
        <label className="check">
          <input type="checkbox" name="removeImage" checked={removed} onChange={(event) => setRemoved(event.target.checked)} />
          {current === 'network' ? 'Remove the network drawing' : 'Remove the current picture'}
        </label>
      )}
    </div>
  )
}
