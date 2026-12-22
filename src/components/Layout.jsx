import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { ExternalLink } from './ExternalLink.jsx'
import { profile } from '../data/profile.js'
import { useSite } from '../lib/site.js'
import { supabase } from '../lib/supabase.js'

const PAGES = [
  ['/projects', 'Projects'],
  ['/articles', 'Articles'],
  ['/blog', 'Blog'],
]

// What a scroll position is remembered by. The home page uses its address, so any
// link to it returns to where you left off. Other pages are remembered per visit:
// a link opens them at the top, and the Back button returns to where you were.
const scrollKey = ({ pathname, key }) => (pathname === '/' ? pathname : key)

/** The nav bar and footer around every page. <Outlet /> is where the page goes. */
export function Layout() {
  const { pathname } = useLocation()
  const { isOwner } = useSite()

  // Already on the home page, so the home button goes to the top instead.
  function goToTop(event) {
    if (pathname !== '/' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    window.scrollTo({ top: 0 })
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={pathname === '/' ? 'nav' : 'nav scrolled'}>
        <Link className="brand" to="/" aria-label="Home" title="Home" onClick={goToTop}>
          <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
            <circle cx="16" cy="16" r="13" className="mk-o" />
            <circle cx="16" cy="16" r="5" className="mk-i" />
          </svg>
        </Link>
        <nav aria-label="Pages">
          {PAGES.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'on' : undefined)}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="footer">
        {isOwner && (
          <button className="link-btn sign-out" type="button" onClick={() => supabase.auth.signOut()}>Sign out</button>
        )}
        <nav aria-label="Elsewhere">
          {profile.links.map(({ label, href }) => (
            <ExternalLink key={label} href={href}>{label}</ExternalLink>
          ))}
        </nav>
      </footer>
      <ScrollRestoration getKey={scrollKey} />
    </>
  )
}
