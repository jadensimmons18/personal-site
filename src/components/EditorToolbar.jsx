import { useEditorState } from '@tiptap/react'
import { useRef, useState } from 'react'
import { uploadImage } from '../lib/content.js'
import { cleanUrl } from '../lib/format.js'

// Each button: label, how to tell it is on, and what it does.
const BUTTONS = [
  ['Heading', (e) => e.isActive('heading', { level: 2 }), (c) => c.toggleHeading({ level: 2 })],
  ['Subheading', (e) => e.isActive('heading', { level: 3 }), (c) => c.toggleHeading({ level: 3 })],
  ['Bold', (e) => e.isActive('bold'), (c) => c.toggleBold()],
  ['Italic', (e) => e.isActive('italic'), (c) => c.toggleItalic()],
  ['Bullets', (e) => e.isActive('bulletList'), (c) => c.toggleBulletList()],
  ['Numbers', (e) => e.isActive('orderedList'), (c) => c.toggleOrderedList()],
  ['Quote', (e) => e.isActive('blockquote'), (c) => c.toggleBlockquote()],
  ['Code', (e) => e.isActive('codeBlock'), (c) => c.toggleCodeBlock()],
]

export function EditorToolbar({ editor, onError }) {
  const picker = useRef(null)
  const [uploading, setUploading] = useState(false)
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({ on: BUTTONS.map(([, isOn]) => isOn(e)), link: e.isActive('link'), undo: e.can().undo(), redo: e.can().redo() }),
  })

  function setLink() {
    const answer = window.prompt('Link address. Leave it empty to remove the link.', editor.getAttributes('link').href ?? '')
    if (answer === null) return
    try {
      const href = /^mailto:/i.test(answer.trim()) ? answer.trim() : cleanUrl(answer)
      const chain = editor.chain().focus().extendMarkRange('link')
      if (!href) chain.unsetLink().run()
      else if (editor.state.selection.empty && !state.link) {
        chain.insertContent({ type: 'text', text: answer.trim(), marks: [{ type: 'link', attrs: { href } }] }).run()
      } else chain.setLink({ href }).run()
      onError(null)
    } catch (error) {
      onError(error.message)
    }
  }

  async function addPicture(event) {
    const [file] = event.target.files
    event.target.value = ''
    if (!file) return
    setUploading(true)
    onError(null)
    try {
      const src = await uploadImage(file)
      const alt = window.prompt('Describe the picture for people who can’t see it.') ?? ''
      editor.chain().focus().setImage({ src, alt }).run()
    } catch (error) {
      onError(error.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="toolbar" role="group" aria-label="Formatting">
      {BUTTONS.map(([label, , act], i) => (
        <button key={label} type="button" aria-pressed={state.on[i]} onClick={() => act(editor.chain().focus()).run()}>{label}</button>
      ))}
      <button type="button" aria-pressed={state.link} onClick={setLink}>Link</button>
      <button type="button" disabled={uploading} onClick={() => picker.current.click()}>{uploading ? 'Uploading…' : 'Picture'}</button>
      <input ref={picker} type="file" hidden accept="image/jpeg,image/png,image/webp" aria-label="Choose a picture" onChange={addPicture} />
      <button type="button" disabled={!state.undo} onClick={() => editor.chain().focus().undo().run()}>Undo</button>
      <button type="button" disabled={!state.redo} onClick={() => editor.chain().focus().redo().run()}>Redo</button>
    </div>
  )
}
