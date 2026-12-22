import { Link, useNavigate, useParams } from 'react-router'
import { NotFound } from './NotFound.jsx'
import { OwnerActions } from '../components/OwnerActions.jsx'
import { RichText } from '../components/RichText.jsx'
import { profile } from '../data/profile.js'
import { remove, removeImage } from '../lib/content.js'
import { formatDate } from '../lib/format.js'
import { pictures } from '../lib/postBody.js'
import { useSite } from '../lib/site.js'
import { usePost } from '../lib/usePost.js'

export function Post() {
  const { slug } = useParams()
  const { reload } = useSite()
  const navigate = useNavigate()
  const { state, post } = usePost(slug)

  if (state === 'missing') return <NotFound />
  if (state !== 'ready') {
    return (
      <p className="load-status prose" role="status">
        {state === 'loading' ? 'Loading…' : 'This post can’t be loaded right now. Try again in a moment.'}
      </p>
    )
  }

  async function deletePost() {
    await remove('posts', post.id)
    await Promise.all(pictures(post.body).map((src) => removeImage(src).catch(console.error)))
    await reload()
    navigate('/blog')
  }

  return (
    <article className="prose post">
      <title>{`${post.title} · ${profile.firstName} ${profile.lastName}`}</title>
      <p className="meta">{post.published ? formatDate(post.date) : 'Draft. Only you can see this.'}</p>
      <h1>{post.title}</h1>
      <OwnerActions title={post.title} onEdit={() => navigate(`/blog/${slug}/edit`)} onDelete={deletePost} />
      <RichText body={post.body} />
      <p className="post-end"><Link className="btn ghost" to="/blog">All posts</Link></p>
    </article>
  )
}
