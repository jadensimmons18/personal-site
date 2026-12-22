import { Field } from './Field.jsx'
import { FormDialog } from './FormDialog.jsx'
import { ImageField } from './ImageField.jsx'
import { removeImage, save, uploadImage } from '../lib/content.js'
import { cleanUrl, splitList } from '../lib/format.js'
import { useSite } from '../lib/site.js'

/** Adds a project, or edits the one it is given. */
export function ProjectForm({ project, onClose }) {
  const { reload } = useSite()

  async function submit(form) {
    const text = (name) => form.get(name).trim()
    const values = {
      id: project?.id,
      title: text('title'),
      description: text('description'),
      live: cleanUrl(text('live')),
      github: cleanUrl(text('github')),
      tools: splitList(text('tools')),
      category: text('category'),
      topics: splitList(text('topics')),
      note: text('note'),
      image_alt: text('image_alt'),
    }
    const before = project?.image ?? null
    const file = form.get('imageFile')
    let uploaded = null
    if (file?.size) uploaded = await uploadImage(file)
    values.image = uploaded ?? (form.get('removeImage') ? null : before)

    try {
      await save('projects', values)
    } catch (error) {
      if (uploaded) await removeImage(uploaded).catch(() => {})
      throw error
    }
    if (before !== values.image) await removeImage(before).catch(console.error)
    await reload()
  }

  return (
    <FormDialog heading={project ? 'Edit project' : 'New project'} onSave={submit} onClose={onClose}>
      <Field label="Title" name="title" required defaultValue={project?.title} />
      <Field label="Description" name="description" required lines={3} defaultValue={project?.description} />
      <Field label="Link to the project" name="live" inputMode="url" placeholder="https://" defaultValue={project?.live ?? ''} />
      <Field label="GitHub link" name="github" inputMode="url" placeholder="https://github.com/" defaultValue={project?.github ?? ''} />
      <ImageField current={project?.image} />
      <Field label="Tools used" name="tools" hint="Separate with commas, such as React, Vite" defaultValue={project?.tools.join(', ')} />
      <details className="more-fields">
        <summary>More options</summary>
        <Field label="Picture description" name="image_alt" hint="Read aloud to people who can’t see the picture" defaultValue={project?.image_alt} />
        <Field label="Category" name="category" hint="Used by the search only, such as Web app" defaultValue={project?.category} />
        <Field label="Topics" name="topics" hint="Used by the search only. Separate with commas" defaultValue={project?.topics.join(', ')} />
        <Field label="Note" name="note" hint="Short text beside the links, such as Offline for now" defaultValue={project?.note} />
      </details>
    </FormDialog>
  )
}
