import { Link } from 'react-router'
import { EntryRow } from '../components/EntryRow.jsx'
import { ExternalLink } from '../components/ExternalLink.jsx'
import { PageHead } from '../components/PageHead.jsx'
import { posts } from '../data/posts.js'

export function Blog() {
  return (
    <>
      <PageHead title="Blog">Shorter notes, between articles.</PageHead>
      <section className="prose blog">
        {posts.length === 0 ? (
          <p className="instructions">
            <b>Nothing is published yet.</b> Finished writing is under <Link to="/articles">Articles</Link>.
          </p>
        ) : (
          <div className="entries">
            {posts.map(({ id, date, title, summary, url }) => (
              <EntryRow key={id} date={date} summary={summary}><ExternalLink href={url}>{title}</ExternalLink></EntryRow>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
