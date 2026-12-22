import { Link } from 'react-router'
import { PageHead } from '../components/PageHead.jsx'

export function NotFound() {
  return (
    <>
      <PageHead title="Page not found">There is nothing at this address.</PageHead>
      <section className="prose blog"><Link className="btn" to="/">Go to the home page</Link></section>
    </>
  )
}
