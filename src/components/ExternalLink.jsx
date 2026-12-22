/**
 * A link that leaves the site. Web addresses open in a new tab; mailto links
 * open the mail app, so they need no tab. Use <Link> for pages on this site.
 */
export function ExternalLink({ href, children, ...rest }) {
  const newTab = /^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return <a href={href} {...newTab} {...rest}>{children}</a>
}
