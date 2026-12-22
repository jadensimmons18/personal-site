import { ExternalLink } from './ExternalLink.jsx'
import { ProjectPicture } from './ProjectPicture.jsx'

/** The wide project card on the Projects page: picture on the left, text on the right. */
export function ProjectPanel({ project, actions }) {
  const { title, tools, description, live, github, note } = project
  return (
    <article className="feature">
      <div className="plate"><ProjectPicture project={project} /></div>
      <div className="feature-text">
        <p className="card-num">{tools.join(' · ')}</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="hero-cta">
          {live && <ExternalLink className="btn" href={live} aria-label={`${title}, live site`}>Live site ↗</ExternalLink>}
          {github && (
            <ExternalLink className={live ? 'btn ghost' : 'btn'} href={github} aria-label={`${title} on GitHub`}>GitHub ↗</ExternalLink>
          )}
          {note && <span className="link-note">{note}</span>}
        </div>
        {actions}
      </div>
    </article>
  )
}
