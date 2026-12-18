import { createClient } from "./client";

export interface Expense {
  id: string;
  user_id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  created_at: string;
}

export type NewExpense = {
  title: string;
  amount: number;
  category: string;
  date: string;
};

/** Fetch all expenses for the current user, newest first. */
export async function getExpenses() {
  const supabase = createClient();
  return supabase
    .from("expenses")
    .select("*")
    .order("date", { ascending: false });
}

/** Insert a new expense for the current user. */
export async function addExpense(expense: NewExpense) {
  const supabase = createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    return { data: null, error: new Error("Not authenticated") };
  }

  return supabase
    .from("expenses")
    .insert({ ...expense, user_id: userData.user.id })
    .select()
    .single();
}

/** Update an existing expense by ID. */
export async function updateExpense(id: string, updates: Partial<NewExpense>) {
  const supabase = createClient();
  return supabase
    .from("expenses")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
}

/** Delete an expense by ID. */
export async function deleteExpense(id: string) {
  const supabase = createClient();
  return supabase.from("expenses").delete().eq("id", id);
}
