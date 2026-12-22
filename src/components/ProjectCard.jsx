import { ProjectLinks } from './ProjectLinks.jsx'
import { ProjectPicture } from './ProjectPicture.jsx'

export function ProjectCard({ project }) {
  return (
    <article className="card project">
      <div className="plate"><ProjectPicture project={project} /></div>
      <p className="card-num">{project.tools.join(' · ')}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="links"><ProjectLinks project={project} /></div>
    </article>
  )
}
