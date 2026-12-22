import { Link } from 'react-router'
import { EntryRow } from '../components/EntryRow.jsx'
import { ExternalLink } from '../components/ExternalLink.jsx'
import { LoadStatus } from '../components/LoadStatus.jsx'
import { ProjectCard } from '../components/ProjectCard.jsx'
import { profile } from '../data/profile.js'
import { formatDate } from '../lib/format.js'
import { useSite } from '../lib/site.js'

const LIST_LIMIT = 5 // articles and posts shown here; the rest are on their own pages

export function Home() {
  const { projects, articles, posts, status } = useSite()
  const published = posts.filter((post) => post.published)
  return (
    <>
      <title>{`${profile.firstName} ${profile.lastName}`}</title>

      <section className="hero">
        <h1>{profile.firstName} <em>{profile.lastName}</em></h1>
        <div className="bio prose">
          {profile.bio.split(/\n\s*\n/).map((paragraph) => <p key={paragraph} className="lede">{paragraph}</p>)}
        </div>
      </section>

      <section className="chapter">
        <div className="prose">
          <p className="chapter-num">I.</p>
          <h2><Link to="/projects">Projects</Link></h2>
        </div>
        <LoadStatus />
        <div className="cards">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
        <p className="more"><Link className="btn ghost" to="/projects">All projects</Link></p>
      </section>

      <section className="chapter">
        <div className="prose">
          <p className="chapter-num">II.</p>
          <h2><Link to="/articles">Articles</Link></h2>
          <div className="entries">
            {articles.slice(0, LIST_LIMIT).map((article) => (
              <EntryRow key={article.id} date={formatDate(article.date)} summary={article.summary}>
                <ExternalLink href={article.url}>{article.title}</ExternalLink>
              </EntryRow>
            ))}
          </div>
          {articles.length > LIST_LIMIT && (
            <p className="view-more"><Link className="btn ghost" to="/articles">View more articles</Link></p>
          )}
        </div>
      </section>

      <section className="chapter notes">
        <div className="prose">
          <p className="chapter-num">III.</p>
          <h2><Link to="/blog">Blog</Link></h2>
          <p>Shorter notes, between articles.{status !== 'loading' && published.length === 0 && ' The first post has not been written yet.'}</p>
          {published.length > 0 && (
            <div className="entries">
              {published.slice(0, LIST_LIMIT).map((post) => (
                <EntryRow key={post.id} date={formatDate(post.date)} summary={post.summary}>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </EntryRow>
              ))}
            </div>
          )}
          {published.length > LIST_LIMIT && (
            <p className="view-more"><Link className="btn ghost" to="/blog">Go to the blog</Link></p>
          )}
        </div>
      </section>
    </>
  )
}
