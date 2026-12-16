import { createClient } from "./client";

export interface Budget {
  id: string;
  user_id: string;
  category: string;
  limit_amount: number;
  month: string; // e.g. "2026-12"
  created_at: string;
}

export type NewBudget = {
  category: string;
  limit_amount: number;
  month: string;
};

/** Fetch all budgets for the current user (optionally filtered by month). */
export async function getBudgets(month?: string) {
  const supabase = createClient();
  let query = supabase.from("budgets").select("*").order("category");
  if (month) {
    query = query.eq("month", month);
  }
  return query;
}

/** Create or update a budget for a category + month. */
export async function upsertBudget(budget: NewBudget) {
  const supabase = createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    return { data: null, error: new Error("Not authenticated") };
  }

  return supabase
    .from("budgets")
    .upsert(
      { ...budget, user_id: userData.user.id },
      { onConflict: "user_id,category,month" }
    )
    .select()
    .single();
}

/** Delete a budget by ID. */
export async function deleteBudget(id: string) {
  const supabase = createClient();
  return supabase.from("budgets").delete().eq("id", id);
}
