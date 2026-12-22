import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './components/Layout.jsx'
import { Articles } from './pages/Articles.jsx'
import { Blog } from './pages/Blog.jsx'
import { Home } from './pages/Home.jsx'
import { NotFound } from './pages/NotFound.jsx'
import { Projects } from './pages/Projects.jsx'

// Each address maps to a page. Layout wraps them all with the nav and footer.
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/projects', element: <Projects /> },
      { path: '/articles', element: <Articles /> },
      { path: '/blog', element: <Blog /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
