/** One dated row in a list of articles or blog posts. */
export function EntryRow({ date, title, summary, children, actions }) {
  return (
    <article className="entry">
      <p className="entry-date">{date}</p>
      <div>
        <h3>{children ?? title}</h3>
        {summary && <p>{summary}</p>}
        {actions}
      </div>
    </article>
  )
}
