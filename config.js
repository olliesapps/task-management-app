// Supabase settings for signing in and saving intentions (see supabase/README.md).
//
// These point at the same Supabase project as the Spanish Learning App, so the same account
// signs in on both sites. Both values are meant to be public and are safe to commit: the database
// rules in supabase/schema.sql only let each signed-in person read and change their own intentions.
// Never put the "service_role" or "secret" key here.
window.INTENTIONS_CONFIG = {
  url: "https://atwrqtpcyssrkwkwszon.supabase.co",
  anonKey: "sb_publishable_IOUbWXJpOlMQlFLqG0aA-A_UpTXiSwY",
};
