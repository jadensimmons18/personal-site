import { profile } from '../data/profile.js'

/** The large title at the top of an inner page. Also sets the browser tab title. */
export function PageHead({ title, children }) {
  return (
    <section className="page-head prose">
      <title>{`${title} · ${profile.firstName} ${profile.lastName}`}</title>
      <h1>{title}</h1>
      {children && <p className="lede">{children}</p>}
    </section>
  )
}
