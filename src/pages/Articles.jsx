import { DropCap } from '../components/DropCap.jsx'
import { EntryRow } from '../components/EntryRow.jsx'
import { ExternalLink } from '../components/ExternalLink.jsx'
import { NetworkFigure } from '../components/NetworkFigure.jsx'
import { PageHead } from '../components/PageHead.jsx'
import { articles } from '../data/articles.js'
import { roman } from '../lib/roman.js'

export function Articles() {
  const [latest, ...older] = articles
  return (
    <>
      <PageHead title="Articles">Long, interactive pieces that take one idea and work through it slowly.</PageHead>

      <section className="chapter">
        <div className="prose">
          <p className="meta">{latest.date} · {latest.kind}</p>
          <h2>{latest.url ? <ExternalLink href={latest.url}>{latest.title}</ExternalLink> : latest.title}</h2>
          <DropCap text={latest.abstract} />
        </div>
        <figure className="figure wide">
          <div className="data-fig"><NetworkFigure /></div>
          <figcaption>
            <b>Figure 1.</b> The network from the essay: 49 pixels in, 6 hidden neurons, 10 digits out.
          </figcaption>
        </figure>
        <div className="prose after">
          <h3 className="toc-h">In this article</h3>
          <ol className="toc">
            {latest.chapters.map((chapter, i) => (
              <li key={chapter}><span className="chapter-num" aria-hidden="true">{roman(i)}</span>{chapter}</li>
            ))}
          </ol>
          {latest.url
            ? <ExternalLink className="btn" href={latest.url}>Read the article</ExternalLink>
            : <ExternalLink className="btn" href={latest.source}>See the source on GitHub ↗</ExternalLink>}
        </div>
      </section>

      {older.length > 0 && (
        <section className="chapter">
          <div className="prose">
            <h2>Earlier articles</h2>
            <div className="entries">
              {older.map(({ id, date, title, summary, url }) => (
                <EntryRow key={id} date={date} summary={summary}><ExternalLink href={url}>{title}</ExternalLink></EntryRow>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
