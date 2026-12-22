import { ExternalLink } from './ExternalLink.jsx'

/** The live and GitHub links that exist, plus the optional note. */
export function ProjectLinks({ project }) {
  const { title, live, github, note } = project
  return (
    <>
      {live && <ExternalLink className="link-btn" href={live} aria-label={`${title}, live site`}>Live site ↗</ExternalLink>}
      {github && <ExternalLink className="link-btn" href={github} aria-label={`${title} on GitHub`}>GitHub ↗</ExternalLink>}
      {note && <span className="link-note">{note}</span>}
    </>
  )
}
