/**
 * A link that opens in a new tab: another website, or an article that is a page
 * of its own. mailto links open the mail app, so they need no tab. Use <Link>
 * for the pages in src/pages.
 */
export function ExternalLink({ href, children, ...rest }) {
  const newTab = href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' }
  return <a href={href} {...newTab} {...rest}>{children}</a>
}
