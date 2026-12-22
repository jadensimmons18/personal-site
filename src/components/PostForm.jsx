import Image from '@tiptap/extension-image'
import { Placeholder } from '@tiptap/extensions'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useEffect, useRef, useState } from 'react'
import { useBlocker, useNavigate } from 'react-router'
import { EditorToolbar } from './EditorToolbar.jsx'
import { Field } from './Field.jsx'
import { savePost } from '../lib/content.js'
import { today } from '../lib/format.js'
import { excerpt } from '../lib/postBody.js'
import { useSite } from '../lib/site.js'

const EXTENSIONS = [
  StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false, defaultProtocol: 'https' } }),
  Image,
  Placeholder.configure({ placeholder: 'Write your post here.' }),
]

/** The blog editor. Pass a post to edit it, or nothing to write a new one. */
export function PostForm({ post }) {
  const { reload } = useSite()
  const navigate = useNavigate()
  const form = useRef(null)
  const unsaved = useRef(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const editor = useEditor({
    extensions: EXTENSIONS,
    content: post?.body,
    editorProps: { attributes: { class: 'rich', role: 'textbox', 'aria-multiline': 'true', 'aria-label': 'Post' } },
    onUpdate: () => { unsaved.current = true },
  })

  // Ask before losing work, on this site and when closing the tab.
  const blocker = useBlocker(() => unsaved.current)
  useEffect(() => {
    if (blocker.state !== 'blocked') return
    if (window.confirm('Leave without saving your changes?')) blocker.proceed()
    else blocker.reset()
  }, [blocker])
  useEffect(() => {
    const warn = (event) => { if (unsaved.current) event.preventDefault() }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [])

  async function store(published) {
    if (!form.current.reportValidity()) return
    if (published && editor.isEmpty) return setError('Write something before publishing.')
    setSaving(true)
    setError(null)
    try {
      const values = new FormData(form.current)
      const body = editor.getJSON()
      const saved = await savePost({
        id: post?.id,
        title: values.get('title').trim(),
        summary: values.get('summary').trim() || excerpt(body),
        body,
        published,
        // A post is dated the day it is first published.
        date: published && !post?.published ? today() : post?.date ?? today(),
      })
      unsaved.current = false
      await reload()
      navigate(`/blog/${saved.slug}`)
    } catch (problem) {
      setError(`Not saved. ${problem.message}`)
      setSaving(false)
    }
  }

  return (
    <form ref={form} className="post-form" onSubmit={(event) => event.preventDefault()} onInput={() => { unsaved.current = true }}>
      <Field label="Title" name="title" required defaultValue={post?.title} />
      <Field label="Summary" name="summary" hint="Shown in the list of posts. Leave it empty to use the opening lines." defaultValue={post?.summary} />
      <div className="editor">
        <EditorToolbar editor={editor} onError={setError} />
        <EditorContent editor={editor} />
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-buttons">
        <button className="btn ghost" type="button" disabled={saving} onClick={() => navigate(post ? `/blog/${post.slug}` : '/blog')}>Cancel</button>
        <button className="btn ghost" type="button" disabled={saving} onClick={() => store(false)}>
          {post?.published ? 'Unpublish to draft' : 'Save draft'}
        </button>
        <button className="btn" type="button" disabled={saving} onClick={() => store(true)}>
          {saving ? 'Saving…' : post?.published ? 'Save changes' : 'Publish'}
        </button>
      </div>
    </form>
  )
}
