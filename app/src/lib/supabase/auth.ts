import { createClient } from "./client";

/** Sign in an existing user with email and password. */
export async function signIn(email: string, password: string) {
  const supabase = createClient();
  return supabase.auth.signInWithPassword({ email, password });
}

/** Register a new user with email, password, and full name. */
export async function signUp(email: string, password: string, fullName: string) {
  const supabase = createClient();
  return supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
}

/** Sign out the currently authenticated user. */
export async function signOut() {
  const supabase = createClient();
  return supabase.auth.signOut();
}

/** Get the currently authenticated user, or null if not logged in. */
export async function getCurrentUser() {
  const supabase = createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error) return null;
  return data.user;
}
