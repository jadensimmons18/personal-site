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

/** The nav bar and footer around every page. <Outlet /> is where the page goes. */
export function Layout() {
  const { pathname } = useLocation()
  const { isOwner } = useSite()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={pathname === '/' ? 'nav' : 'nav scrolled'}>
        <Link className="brand" to="/" aria-label="Home" title="Home">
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
      <ScrollRestoration />
    </>
  )
}
