import { useSite } from '../lib/site.js'

/** Says when content is still loading, or when the latest version can't be reached. */
export function LoadStatus() {
  const { status } = useSite()
  if (status === 'loading') return <p className="load-status prose" role="status">Loading…</p>
  if (status === 'offline') {
    return <p className="load-status prose" role="status">The latest version can’t be reached right now, so this is a saved copy.</p>
  }
  return null
}
