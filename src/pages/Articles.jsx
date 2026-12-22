import { useState } from 'react'
import { ArticleForm } from '../components/ArticleForm.jsx'
import { DropCap } from '../components/DropCap.jsx'
import { EntryRow } from '../components/EntryRow.jsx'
import { ExternalLink } from '../components/ExternalLink.jsx'
import { LoadStatus } from '../components/LoadStatus.jsx'
import { NetworkFigure } from '../components/NetworkFigure.jsx'
import { OwnerActions } from '../components/OwnerActions.jsx'
import { PageHead } from '../components/PageHead.jsx'
import { articleDetails } from '../data/articles.js'
import { remove } from '../lib/content.js'
import { formatDate } from '../lib/format.js'
import { roman } from '../lib/roman.js'
import { useSite } from '../lib/site.js'

export function Articles() {
  const { articles, isOwner, reload } = useSite()
  const [editing, setEditing] = useState(null) // an article, 'new' or null
  const [latest, ...older] = articles
  const details = articleDetails[latest?.url]

  const actions = (article) => (
    <OwnerActions
      title={article.title}
      onEdit={() => setEditing(article)}
      onDelete={async () => { await remove('articles', article.id); await reload() }}
    />
  )

  return (
    <>
      <PageHead title="Articles">Long, interactive pieces that take one idea and work through it slowly.</PageHead>
      <LoadStatus />
      {isOwner && <p className="prose add"><button className="btn" type="button" onClick={() => setEditing('new')}>Add an article</button></p>}

      {latest && (
        <section className="chapter">
          <div className="prose">
            <p className="meta">{formatDate(latest.date)}{details && ` · ${details.kind}`}</p>
            <h2><ExternalLink href={latest.url}>{latest.title}</ExternalLink></h2>
            {details ? <DropCap text={details.abstract} /> : <p>{latest.summary}</p>}
            {actions(latest)}
          </div>
          {details && (
            <figure className="figure wide">
              <div className="data-fig"><NetworkFigure /></div>
              <figcaption>
                <b>Figure 1.</b> The network from the essay: 49 pixels in, 6 hidden neurons, 10 digits out.
              </figcaption>
            </figure>
          )}
          <div className={details ? 'prose after' : 'prose'}>
            {details && (
              <>
                <h3 className="toc-h">In this article</h3>
                <ol className="toc">
                  {details.chapters.map((chapter, i) => (
                    <li key={chapter}><span className="chapter-num" aria-hidden="true">{roman(i)}</span>{chapter}</li>
                  ))}
                </ol>
              </>
            )}
            <ExternalLink className="btn" href={latest.url}>Read the article</ExternalLink>
          </div>
        </section>
      )}

      {older.length > 0 && (
        <section className="chapter">
          <div className="prose">
            <h2>Earlier articles</h2>
            <div className="entries">
              {older.map((article) => (
                <EntryRow key={article.id} date={formatDate(article.date)} summary={article.summary} actions={actions(article)}>
                  <ExternalLink href={article.url}>{article.title}</ExternalLink>
                </EntryRow>
              ))}
            </div>
          </div>
        </section>
      )}

      {editing && <ArticleForm article={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
    </>
  )
}
