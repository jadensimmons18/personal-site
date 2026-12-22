# personal-site

My personal website: projects, articles and a blog. Built with React, Vite and React Router.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Changing the content

| To change | Edit |
|---|---|
| Name, biography, footer links | `src/data/profile.js` |
| Projects | `src/data/projects.js` |
| Articles | `src/data/articles.js` |
| Blog posts | `src/data/posts.js` |
| Colours, fonts, spacing | `src/styles/tokens.css` |

Pages are in `src/pages/`, the pieces they share are in `src/components/`, and `src/App.jsx` maps addresses to pages.

## Deploying

`dist/` is a static site. The host must serve `index.html` for every address, or reloading `/projects` returns a 404.
