import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './components/Layout.jsx'
import { SiteProvider } from './components/SiteProvider.jsx'
import { Articles } from './pages/Articles.jsx'
import { Blog } from './pages/Blog.jsx'
import { Home } from './pages/Home.jsx'
import { Login } from './pages/Login.jsx'
import { NotFound } from './pages/NotFound.jsx'
import { Post } from './pages/Post.jsx'
import { Projects } from './pages/Projects.jsx'
import { WritePost } from './pages/WritePost.jsx'

// Each address maps to a page. Layout wraps them all with the nav and footer.
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/projects', element: <Projects /> },
      { path: '/articles', element: <Articles /> },
      { path: '/blog', element: <Blog /> },
      { path: '/blog/new', element: <WritePost key="new" /> },
      { path: '/blog/:slug', element: <Post /> },
      { path: '/blog/:slug/edit', element: <WritePost key="edit" /> },
      { path: '/login', element: <Login /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return (
    <SiteProvider>
      <RouterProvider router={router} />
    </SiteProvider>
  )
}
