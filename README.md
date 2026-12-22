# personal-site

My personal website: projects, articles and a blog. Built with React, Vite and React Router.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Changing the content

Sign in at `/login`, then use the buttons on the Projects, Articles and Blog pages. Nothing on the site links to `/login`. Everyone else can read everything without an account.

These are still changed in code:

| To change | Edit |
|---|---|
| Name, biography, footer links | `src/data/profile.js` |
| Colours, fonts, spacing | `src/styles/tokens.css` |

`src/data/projects.js` and `src/data/articles.js` hold the starting content. The site shows them before the database is set up, or if it can't be reached.

## Setting up editing (once)

1. **Create a project** at [supabase.com](https://supabase.com). The free plan is enough.
2. **Create the tables.** In the dashboard, open SQL Editor, paste all of `supabase/setup.sql` and run it.
3. **Connect the site.** Copy `.env.example` to `.env.local`. Fill in the project URL and the publishable key, both found under the project's API settings. Restart `npm run dev`.
4. **Turn on GitHub sign-in.** In Supabase, open Authentication > Sign In / Providers > GitHub and copy the callback URL. On GitHub, open Settings > Developer settings > OAuth Apps > New OAuth App. Use the site's address as the homepage and the copied address as the callback. Paste the client ID and client secret back into Supabase, and nowhere else.
5. **Allow the way back.** In Supabase, open Authentication > URL Configuration and add `http://localhost:5173/login` and `http://localhost:5174/login` to the redirect URLs.
6. **Become the owner.** Sign in at `/login`. It will say the account can't edit yet. Run `supabase/owner.sql` in the SQL Editor, which should return one row, then reload the page.
7. **Close the door.** In Supabase's sign-in settings, turn off new user sign-ups. Other accounts couldn't edit anyway, but they have no reason to exist.

Free Supabase projects pause after about a week with little activity. Once the site is online, `api/keep-awake.js` asks the database for something every four hours to prevent that. If it does pause, the site shows the starting content until you restore the project from the dashboard.

### How editing is protected

The rules live in the database, in `supabase/setup.sql`. It checks every change against the owner's account, so hiding the buttons is only a convenience. The publishable key is meant to be public. Never put a `service_role` or secret key in this project.

## Articles

`articles/introduction-to-neural-networks/` is a copy of the nn-visualizer project with only its name changed. It is a page of its own, with its own styles, and `npm run build` builds it along with the site. Its MNIST sample is `public/data/mnist-subset.bin`.

## Putting it online with Vercel

1. Push this project to GitHub.
2. In Vercel, choose Add New > Project and import the repository. `vercel.json` already holds the settings.
3. Before deploying, add both values from `.env.local` as environment variables. If you add them later, redeploy, because they are built into the site.
4. In Supabase, open Authentication > URL Configuration. Set the Site URL to the Vercel address, and add that address followed by `/login` to the redirect URLs.
5. Check the job: open `/api/keep-awake` on the live site. It should say the database is awake. Its past runs are in Vercel under Observability > Schedules.

After that, every push to `main` updates the site. Adding projects, articles or posts on the site itself needs no push.
