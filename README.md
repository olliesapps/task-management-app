# Intentions

Live at **https://ollies-intentions.netlify.app**.

A personal intention / manifestation page. Type an intention and it joins your list. Writing the same
intention again (capitals, punctuation and extra spaces don't matter) adds to its count and raises it
toward the top, with a colour that grows with it:

| Times written | Colour |
|---|---|
| 1 | grey · Planted |
| 2 | teal · Sprouting |
| 3–4 | green · Growing |
| 5–9 | amber · Strong |
| 10+ | rose, glowing · Manifesting |

Each intention has a **+1** button to write it again, and **✕** to remove it.

## How it's built

Plain HTML, CSS and JavaScript with no build step, like the Spanish Learning App:

- `login.html`: sign in, create an account, reset a password
- `index.html`: the intentions page (sends you to `login.html` if you aren't signed in)
- `auth.js`, `config.js`: the Supabase connection, shared by both pages
- `vendor/`: the Supabase library, so nothing loads from a CDN
- `supabase/schema.sql`: the database table and its access rules

Accounts and intentions are stored in [Supabase](https://supabase.com). `config.js` points at the same
project as the Spanish app, so one account signs in on both. Netlify publishes the site from GitHub.

## Setting it up

See [supabase/README.md](supabase/README.md).
