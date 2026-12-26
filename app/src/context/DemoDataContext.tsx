"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  getExpenses as fetchExpenses,
  addExpense as insertExpense,
  updateExpense as patchExpense,
  deleteExpense as removeExpense,
} from "@/lib/supabase/expenses";
import {
  getBudgets as fetchBudgets,
  upsertBudget as saveBudget,
} from "@/lib/supabase/budgets";

export type Expense = {
  id: string | number;
  title: string;
  category: string;
  amount: number;
  date: string;
};

export type Budget = {
  category: string;
  limit: number;
};

// Every new account starts with ৳0 limits until the user sets real budgets
// (or applies suggestions from the Smart Budget Generator on /budgets).
const emptyBudgets: Budget[] = [
  { category: "Food", limit: 0 },
  { category: "Transport", limit: 0 },
  { category: "Shopping", limit: 0 },
  { category: "Bills", limit: 0 },
  { category: "Entertainment", limit: 0 },
];

function getCurrentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

type DemoDataType = {
  expenses: Expense[];
  budgets: Budget[];
  isLoading: boolean;
  loadError: string | null;
  addExpense: (expense: Omit<Expense, "id">) => Promise<string | null>;
  updateExpense: (id: string | number, expense: Omit<Expense, "id">) => Promise<string | null>;
  deleteExpense: (id: string | number) => Promise<string | null>;
  updateBudget: (category: string, limit: number) => Promise<string | null>;
};

const DemoDataContext = createContext<DemoDataType | undefined>(undefined);

export function DemoDataProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>(emptyBudgets);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadData() {
      setIsLoading(true);
      setLoadError(null);
      const month = getCurrentMonth();
      const [expRes, budRes] = await Promise.all([
        fetchExpenses(),
        fetchBudgets(month),
      ]);

      if (!active) return;

      if (expRes.error || budRes.error) {
        setLoadError(expRes.error?.message || budRes.error?.message || "Failed to load data.");
      }

      if (expRes.data) {
        setExpenses(
          expRes.data.map((e) => ({
            id: e.id,
            title: e.title,
            category: e.category,
            amount: Number(e.amount),
            date: e.date,
          }))
        );
      }

      // Only show saved Supabase limits; unsaved categories stay at ৳0 (never fake ৳17,000)
      if (budRes.data) {
        setBudgets(
          emptyBudgets.map((def) => {
            const match = budRes.data.find((b) => b.category === def.category);
            return match
              ? { category: match.category, limit: Number(match.limit_amount) }
              : def;
          })
        );
      }

      setIsLoading(false);
    }

    loadData();
    return () => {
      active = false;
    };
  }, []);

  async function addExpense(expense: Omit<Expense, "id">) {
    const { data, error } = await insertExpense(expense);
    if (error || !data) {
      return error?.message ?? "Failed to add expense.";
    }
    setExpenses((prev) => [
      {
        id: data.id,
        title: data.title,
        category: data.category,
        amount: Number(data.amount),
        date: data.date,
      },
      ...prev,
    ]);
    return null;
  }

  async function updateExpense(id: string | number, updated: Omit<Expense, "id">) {
    const { data, error } = await patchExpense(String(id), updated);
    if (error || !data) {
      return error?.message ?? "Failed to update expense.";
    }
    setExpenses((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              id: data.id,
              title: data.title,
              category: data.category,
              amount: Number(data.amount),
              date: data.date,
            }
          : e
      )
    );
    return null;
  }

  async function deleteExpense(id: string | number) {
    const { error } = await removeExpense(String(id));
    if (error) {
      return error.message;
    }
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    return null;
  }

  async function updateBudget(category: string, limit: number) {
    const month = getCurrentMonth();
    const { error } = await saveBudget({
      category,
      limit_amount: limit,
      month,
    });
    if (error) {
      return error.message;
    }
    setBudgets((prev) =>
      prev.map((b) => (b.category === category ? { ...b, limit } : b))
    );
    return null;
  }

  return (
    <DemoDataContext.Provider
      value={{
        expenses,
        budgets,
        isLoading,
        loadError,
        addExpense,
        updateExpense,
        deleteExpense,
        updateBudget,
      }}
    >
      {children}
    </DemoDataContext.Provider>
  );
}

export function useDemoData() {
  const context = useContext(DemoDataContext);
  if (!context) {
    throw new Error("useDemoData must be used inside DemoDataProvider");
  }
  return context;
}
