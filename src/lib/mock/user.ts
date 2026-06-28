// Mock signed-in user used by the wired (fake) auth flow across the app.
//
// TODO(auth): replace with the real authenticated user. Once Supabase auth is
// wired, this should come from the session (e.g. `supabase.auth.getUser()`),
// not a hardcoded constant. `id` is what should be used to look up the user's
// reported cases server-side — `name` matching is only a stand-in for the mock.

export interface MockUser {
  id: string;
  name: string;
  email: string;
  /** ISO date (YYYY-MM-DD) the account was created. */
  joinedAt: string;
}

export const MOCK_USER: MockUser = {
  id: "usr-karla-martinez",
  name: "Karla Martínez",
  email: "karla.martinez@example.com",
  joinedAt: "2026-06-15",
};
