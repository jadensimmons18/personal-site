import { ExternalLink } from '../components/ExternalLink.jsx'
import { PageHead } from '../components/PageHead.jsx'
import { ProjectLinks } from '../components/ProjectLinks.jsx'
import { ProjectPicture } from '../components/ProjectPicture.jsx'
import { projects } from '../data/projects.js'

export function Projects() {
  const [featured] = projects
  return (
    <>
      <PageHead title="Projects">
        Things I have built, newest first, with links to the live site or the source on GitHub.
      </PageHead>

      <section className="figure wide">
        <div className="feature">
          <div className="plate"><ProjectPicture project={featured} /></div>
          <div className="feature-text">
            <p className="card-num">{featured.tools.join(' · ')}</p>
            <h2>{featured.title}</h2>
            <p>{featured.description}</p>
            <div className="hero-cta">
              {featured.live && <ExternalLink className="btn" href={featured.live}>Live site ↗</ExternalLink>}
              {featured.github && (
                <ExternalLink className={featured.live ? 'btn ghost' : 'btn'} href={featured.github}>GitHub ↗</ExternalLink>
              )}
            </div>
          </div>
        </div>
        {featured.caption && <p className="fig-note"><b>Figure 1.</b> {featured.caption}</p>}
      </section>

      <section className="chapter index">
        <div className="figure wide">
          <h2>Index of projects</h2>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Index of projects">
            <table className="results">
              <thead>
                <tr><th>Project</th><th>What it is</th><th>Built with</th><th>Links</th></tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td>{project.title}</td>
                    <td>{project.summary}</td>
                    <td>{project.tools.join(', ')}</td>
                    <td><ProjectLinks project={project} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
