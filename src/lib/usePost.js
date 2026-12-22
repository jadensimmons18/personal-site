import { useEffect, useState } from 'react'
import { fetchPost } from './content.js'
import { useSite } from './site.js'
import { supabase } from './supabase.js'

/** Loads one post. state: 'loading', 'ready', 'missing' or 'error'. */
export function usePost(slug) {
  const { account, isOwner } = useSite()
  const [result, setResult] = useState({ state: supabase ? 'loading' : 'missing' })
  const checked = account !== undefined

  useEffect(() => {
    // Wait to know who is signed in: only the owner can load a draft.
    if (!supabase || !checked || !slug) return
    let current = true
    fetchPost(slug).then(
      (post) => current && setResult(post ? { state: 'ready', post } : { state: 'missing' }),
      (error) => {
        console.error('Could not load the post.', error)
        if (current) setResult({ state: 'error' })
      },
    )
    return () => { current = false }
  }, [slug, checked, isOwner])

  return result
}
