// Shared sign-in setup, loaded by every page after config.js and the Supabase library.
// It exposes window.App with the Supabase client and a few helpers.
(function () {
  "use strict";

  const cfg = window.INTENTIONS_CONFIG || {};
  const configured = !!(cfg.url && cfg.anonKey && window.supabase);

  const client = configured
    ? window.supabase.createClient(cfg.url, cfg.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      })
    : null;

  // Supabase's messages are mostly clear; a few are reworded.
  function explain(err) {
    const m = (err && err.message) || String(err);
    if (/invalid login credentials/i.test(m)) return "That email and password don’t match an account.";
    if (/email not confirmed/i.test(m)) return "Please confirm your email first: open the link we sent you.";
    if (/failed to fetch|network/i.test(m)) return "Couldn’t reach the server. Check your internet connection.";
    if (/relation .*intentions.* does not exist|could not find the table/i.test(m))
      return "The intentions table isn’t set up yet: run supabase/schema.sql in your Supabase project.";
    return m;
  }

  async function session() {
    if (!client) return null;
    const { data } = await client.auth.getSession();
    return data.session;
  }

  // The address of a page in this site, for links in emails.
  function pageUrl(name) {
    return location.href.split("#")[0].split("?")[0].replace(/[^/]*$/, name);
  }

  window.App = { configured, client, explain, session, pageUrl };
})();
