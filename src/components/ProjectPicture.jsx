import { NetworkFigure } from './NetworkFigure.jsx'

/** A project's screenshot, or the network drawing if it has none. */
export function ProjectPicture({ project }) {
  if (!project.image) return <NetworkFigure compact />
  return <img className="shot" src={project.image} alt={project.imageAlt} loading="lazy" />
}
