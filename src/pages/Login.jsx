import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { PageHead } from '../components/PageHead.jsx'
import { useSite } from '../lib/site.js'
import { supabase } from '../lib/supabase.js'

/** Sign in for the owner. Nothing links here, because visitors never need it. */
export function Login() {
  const { account } = useSite()
  const [params] = useSearchParams()
  const [error, setError] = useState(params.get('error_description'))

  async function signIn() {
    setError(null)
    const { error: problem } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: `${window.location.origin}/login` },
    })
    if (problem) setError(problem.message)
  }

  let body
  if (!supabase) {
    body = <p>Sign-in isn’t set up yet. The steps are in README.md.</p>
  } else if (account === undefined) {
    body = <p role="status">Checking…</p>
  } else if (account === null) {
    body = (
      <>
        <p>Only the owner needs to sign in. Everything here is open to read without an account.</p>
        <p><button className="btn" type="button" onClick={signIn}>Sign in with GitHub</button></p>
      </>
    )
  } else if (account.isOwner) {
    body = (
      <>
        <p>You’re signed in. Edit buttons now appear on <Link to="/projects">Projects</Link>, <Link to="/articles">Articles</Link> and <Link to="/blog">Blog</Link>.</p>
        <p><button className="btn ghost" type="button" onClick={() => supabase.auth.signOut()}>Sign out</button></p>
      </>
    )
  } else {
    body = (
      <>
        <p>
          {account.error
            ? 'You’re signed in, but the site couldn’t check whether you can edit. Reload the page to try again.'
            : 'You’re signed in, but this account can’t edit the site.'}
        </p>
        <p><button className="btn ghost" type="button" onClick={() => supabase.auth.signOut()}>Sign out</button></p>
      </>
    )
  }

  return (
    <>
      <PageHead title="Sign in" />
      <section className="prose blog">
        {error && <p className="form-error" role="alert">Sign-in didn’t work. {error}</p>}
        {body}
      </section>
    </>
  )
}
