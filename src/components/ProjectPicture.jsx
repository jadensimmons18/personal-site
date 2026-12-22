import { NetworkFigure } from './NetworkFigure.jsx'

/** A project's picture, the network drawing, or its first letter if it has neither. */
export function ProjectPicture({ project }) {
  if (project.image === 'network') return <NetworkFigure compact />
  if (!project.image) return <div className="shot no-picture" aria-hidden="true">{project.title[0]}</div>
  return <img className="shot" src={project.image} alt={project.image_alt ?? ''} loading="lazy" />
}
