import { Link } from 'react-router'
import { EntryRow } from '../components/EntryRow.jsx'
import { LoadStatus } from '../components/LoadStatus.jsx'
import { PageHead } from '../components/PageHead.jsx'
import { formatDate } from '../lib/format.js'
import { useSite } from '../lib/site.js'

export function Blog() {
  const { posts, status, isOwner } = useSite()
  return (
    <>
      <PageHead title="Blog">Shorter notes, between articles.</PageHead>
      <section className="prose blog">
        <LoadStatus />
        {isOwner && <p className="add"><Link className="btn" to="/blog/new">Write a post</Link></p>}
        {status === 'ready' && posts.length === 0 && (
          <p className="instructions">
            <b>Nothing is published yet.</b> Finished writing is under <Link to="/articles">Articles</Link>.
          </p>
        )}
        {posts.length > 0 && (
          <div className="entries">
            {posts.map((post) => (
              <EntryRow key={post.id} date={post.published ? formatDate(post.date) : 'Draft'} summary={post.summary}>
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </EntryRow>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
