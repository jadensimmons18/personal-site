import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { articles } from '../data/articles.js'
import { projects } from '../data/projects.js'
import { fetchContent } from '../lib/content.js'
import { SiteContext } from '../lib/site.js'
import { supabase } from '../lib/supabase.js'

const STARTER = { projects, articles, posts: [] }

/**
 * Loads the content and keeps track of who is signed in.
 *
 * status: 'loading', 'ready', or 'offline' when the database cannot be reached
 * and the starter content is shown instead.
 * account: undefined while checking, null when signed out, otherwise { isOwner }.
 */
export function SiteProvider({ children }) {
  const [content, setContent] = useState(supabase ? { projects: [], articles: [], posts: [] } : STARTER)
  const [status, setStatus] = useState(supabase ? 'loading' : 'ready')
  const [userId, setUserId] = useState(supabase ? undefined : null)
  const [account, setAccount] = useState(supabase ? undefined : null)
  const latest = useRef(0)

  const reload = useCallback(async () => {
    if (!supabase) return
    const request = ++latest.current
    try {
      const loaded = await fetchContent()
      if (request !== latest.current) return
      setContent(loaded)
      setStatus('ready')
    } catch (error) {
      console.error('Could not load the content.', error)
      if (request !== latest.current) return
      // Keep what is on screen if something already loaded.
      setStatus((now) => {
        if (now === 'loading') setContent(STARTER)
        return now === 'ready' ? now : 'offline'
      })
    }
  }, [])

  useEffect(() => {
    if (!supabase) return
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUserId(session?.user.id ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  // Drafts are only sent to the owner, so load again when who is signed in changes.
  useEffect(() => {
    if (!supabase || userId === undefined) return
    let current = true
    async function check() {
      let next = null
      if (userId) {
        const { data, error } = await supabase.rpc('is_owner')
        next = { isOwner: data === true, error }
      }
      if (!current) return
      setAccount(next)
      reload()
    }
    check()
    return () => { current = false }
  }, [userId, reload])

  const site = useMemo(
    () => ({ ...content, status, account, isOwner: account?.isOwner === true, reload }),
    [content, status, account, reload],
  )
  return <SiteContext value={site}>{children}</SiteContext>
}
