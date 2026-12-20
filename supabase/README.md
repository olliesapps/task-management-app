# Setting up sign-in and storage

The site uses the same Supabase project as the Spanish Learning App (`config.js` already has its
Project URL and publishable key), so there is no new project to create.

1. **Create the table.** In Supabase, open the project, then **SQL Editor → New query**, paste all of
   [`schema.sql`](schema.sql) and press **Run**. It should say "Success. No rows returned". It only adds
   an `intentions` table and doesn't touch the Spanish app's data.
2. **Put the site on Netlify.** On netlify.com: **Add new site → Import an existing project → GitHub**,
   pick this repository, and leave the build settings as they are (`netlify.toml` sets them). Choose a
   site name under **Site configuration → Change site name** if you like.
3. **Let emails link back to the new site.** In Supabase, **Authentication → URL Configuration →
   Redirect URLs → Add URL**, and add the new site's address followed by `/**`, for example
   `https://my-intentions.netlify.app/**`. Leave **Site URL** as the Spanish app's address. Without
   this step, password-reset emails from this site would open the Spanish app instead.

That's it: open the site, and sign in with your existing account or create one.

## Using a separate Supabase project instead

If you'd rather keep the accounts apart, create a new project, run `schema.sql` in it, set its Site
URL to this site's address, and put its Project URL and publishable key in `../config.js`. Never use
the `service_role` or `secret` key there.
