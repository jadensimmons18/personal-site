import { useState } from 'react'
import { ArticleForm } from '../components/ArticleForm.jsx'
import { EntryRow } from '../components/EntryRow.jsx'
import { ExternalLink } from '../components/ExternalLink.jsx'
import { LoadStatus } from '../components/LoadStatus.jsx'
import { OwnerActions } from '../components/OwnerActions.jsx'
import { PageHead } from '../components/PageHead.jsx'
import { remove } from '../lib/content.js'
import { formatDate } from '../lib/format.js'
import { useSite } from '../lib/site.js'

export function Articles() {
  const { articles, status, isOwner, reload } = useSite()
  const [editing, setEditing] = useState(null) // an article, 'new' or null

  return (
    <>
      <PageHead title="Articles">Long, interactive pieces that take one idea and work through it slowly.</PageHead>
      <section className="prose list-page">
        <LoadStatus />
        {isOwner && <p className="add"><button className="btn" type="button" onClick={() => setEditing('new')}>Add an article</button></p>}
        {status === 'ready' && articles.length === 0 && <p className="instructions"><b>Nothing is published yet.</b></p>}
        {articles.length > 0 && (
          <div className="entries">
            {articles.map((article) => (
              <EntryRow
                key={article.id}
                date={formatDate(article.date)}
                summary={article.summary}
                actions={(
                  <OwnerActions
                    title={article.title}
                    onEdit={() => setEditing(article)}
                    onDelete={async () => { await remove('articles', article.id); await reload() }}
                  />
                )}
              >
                <ExternalLink href={article.url}>{article.title}</ExternalLink>
              </EntryRow>
            ))}
          </div>
        )}
      </section>
      {editing && <ArticleForm article={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
    </>
  )
}
