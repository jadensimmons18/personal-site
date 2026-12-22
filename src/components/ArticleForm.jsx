import { Field } from './Field.jsx'
import { FormDialog } from './FormDialog.jsx'
import { save } from '../lib/content.js'
import { cleanUrl, today } from '../lib/format.js'
import { useSite } from '../lib/site.js'

/** Adds an article, dated today, or edits the one it is given. */
export function ArticleForm({ article, onClose }) {
  const { reload } = useSite()

  async function submit(form) {
    await save('articles', {
      id: article?.id,
      title: form.get('title').trim(),
      summary: form.get('summary').trim(),
      url: cleanUrl(form.get('url')),
      date: article ? form.get('date') : today(),
    })
    await reload()
  }

  return (
    <FormDialog heading={article ? 'Edit article' : 'New article'} onSave={submit} onClose={onClose}>
      <Field label="Title" name="title" required defaultValue={article?.title} />
      <Field label="Link" name="url" required inputMode="url" placeholder="https://" defaultValue={article?.url} />
      <Field label="Description" name="summary" required lines={3} defaultValue={article?.summary} />
      {article && <Field label="Date" name="date" type="date" required defaultValue={article.date} />}
    </FormDialog>
  )
}
