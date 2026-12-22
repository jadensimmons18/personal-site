/** One dated row in a list of articles or blog posts. */
export function EntryRow({ date, title, summary, children }) {
  return (
    <article className="entry">
      <p className="entry-date">{date}</p>
      <div>
        <h3>{children ?? title}</h3>
        <p>{summary}</p>
      </div>
    </article>
  )
}
