import { Link, useNavigate } from 'react-router'
import { EntryRow } from '../components/EntryRow.jsx'
import { LoadStatus } from '../components/LoadStatus.jsx'
import { OwnerActions } from '../components/OwnerActions.jsx'
import { PageHead } from '../components/PageHead.jsx'
import { removePost } from '../lib/content.js'
import { formatDate } from '../lib/format.js'
import { useSite } from '../lib/site.js'

export function Blog() {
  const { posts, status, isOwner, reload } = useSite()
  const navigate = useNavigate()
  return (
    <>
      <PageHead title="Blog">Shorter notes, between articles.</PageHead>
      <section className="prose list-page">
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
              <EntryRow
                key={post.id}
                date={post.published ? formatDate(post.date) : 'Draft'}
                summary={post.summary}
                actions={(
                  <OwnerActions
                    title={post.title}
                    onEdit={() => navigate(`/blog/${post.slug}/edit`)}
                    onDelete={async () => { await removePost(post.id); await reload() }}
                  />
                )}
              >
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </EntryRow>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
