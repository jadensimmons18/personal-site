import { Link } from 'react-router'
import { EntryRow } from '../components/EntryRow.jsx'
import { ProjectCard } from '../components/ProjectCard.jsx'
import { articles } from '../data/articles.js'
import { posts } from '../data/posts.js'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'

export function Home() {
  return (
    <>
      <title>{`${profile.firstName} ${profile.lastName}`}</title>

      <section className="hero">
        <h1>{profile.firstName} <em>{profile.lastName}</em></h1>
        <p className="lede">{profile.bio}</p>
      </section>

      <section className="chapter">
        <div className="prose">
          <p className="chapter-num">I.</p>
          <h2>Projects</h2>
          <p>Things I have built, with links to the live site or the source on GitHub.</p>
        </div>
        <div className="cards">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
        <p className="more"><Link className="btn ghost" to="/projects">All projects</Link></p>
      </section>

      <section className="chapter">
        <div className="prose">
          <p className="chapter-num">II.</p>
          <h2>Articles</h2>
          <div className="entries">
            {articles.map((article) => (
              <EntryRow key={article.id} date={article.date} summary={article.summary}>
                <Link to="/articles">{article.title}</Link>
              </EntryRow>
            ))}
          </div>
        </div>
      </section>

      <section className="chapter notes">
        <div className="prose">
          <p className="chapter-num">III.</p>
          <h2>Blog</h2>
          <p>Shorter notes, between articles.{posts.length === 0 && ' The first post has not been written yet.'}</p>
          <p><Link className="btn ghost" to="/blog">Go to the blog</Link></p>
        </div>
      </section>
    </>
  )
}
