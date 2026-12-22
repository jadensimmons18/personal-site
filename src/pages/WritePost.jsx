import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router'
import { NotFound } from './NotFound.jsx'
import { PageHead } from '../components/PageHead.jsx'
import { useSite } from '../lib/site.js'
import { usePost } from '../lib/usePost.js'

// The editor is large, so it is only downloaded when this page is opened.
const PostForm = lazy(() => import('../components/PostForm.jsx').then((file) => ({ default: file.PostForm })))

/** /blog/new writes a post, and /blog/:slug/edit changes one. */
export function WritePost() {
  const { slug } = useParams()
  const { account, isOwner } = useSite()
  const { state, post } = usePost(slug)

  if (account !== undefined && !isOwner) {
    return (
      <>
        <PageHead title="Sign in to write">Only the owner of this site can write posts.</PageHead>
        <section className="prose blog"><Link className="btn" to="/login">Go to sign in</Link></section>
      </>
    )
  }
  if (slug && state === 'missing') return <NotFound />

  const loading = <p role="status">Loading…</p>
  return (
    <>
      <PageHead title={slug ? 'Edit post' : 'New post'} />
      <section className="prose blog">
        {slug && state === 'error' && <p className="form-error" role="alert">This post can’t be loaded right now.</p>}
        {account === undefined || (slug && state === 'loading') ? loading : (!slug || post) && (
          <Suspense fallback={loading}><PostForm key={post?.id ?? 'new'} post={slug ? post : null} /></Suspense>
        )}
      </section>
    </>
  )
}
