import { supabase } from "./client";

export async function getUser() {
  const { data, error } = await supabase.auth.getUser();

  if (error) return null;
  return data.user;
}

export async function signOut() {
  return supabase.auth.signOut();
}

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}
