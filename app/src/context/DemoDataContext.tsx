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

export const DEFAULT_CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
];

function getCurrentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

type DemoDataType = {
  expenses: Expense[];
  budgets: Budget[];
  categories: string[];
  budgetMonth: string;
  setBudgetMonth: (month: string) => void;
  isLoading: boolean;
  loadError: string | null;
  addExpense: (expense: Omit<Expense, "id">) => Promise<string | null>;
  updateExpense: (id: string | number, expense: Omit<Expense, "id">) => Promise<string | null>;
  deleteExpense: (id: string | number) => Promise<string | null>;
  updateBudget: (category: string, limit: number, month?: string) => Promise<string | null>;
};

const DemoDataContext = createContext<DemoDataType | undefined>(undefined);

export function DemoDataProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [savedBudgets, setSavedBudgets] = useState<Budget[]>([]);
  const [budgetMonth, setBudgetMonth] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Set default current month on mount (keeps Next.js 16 prerender deterministic)
  useEffect(() => {
    const timer = setTimeout(() => {
      setBudgetMonth((prev) => prev || getCurrentMonth());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Load all user expenses once on mount
  useEffect(() => {
    let active = true;

    async function loadExpenses() {
      const expRes = await fetchExpenses();
      if (!active) return;

      if (expRes.error) {
        setLoadError(expRes.error.message);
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
      setIsLoading(false);
    }

    loadExpenses();
    return () => {
      active = false;
    };
  }, []);

  // Load budgets whenever the selected month changes (Activity Diagram 5)
  useEffect(() => {
    let active = true;

    async function loadMonthBudgets() {
      const budRes = await fetchBudgets(budgetMonth);
      if (!active) return;

      if (budRes.error) {
        setLoadError(budRes.error.message);
        return;
      }

      if (budRes.data) {
        setSavedBudgets(
          budRes.data.map((b) => ({
            category: b.category,
            limit: Number(b.limit_amount),
          }))
        );
      }
    }

    if (budgetMonth) {
      loadMonthBudgets();
    }

    return () => {
      active = false;
    };
  }, [budgetMonth]);

  // Dynamic category list: 5 defaults + any custom categories in user's budgets or expenses
  const categories = Array.from(
    new Set([
      ...DEFAULT_CATEGORIES,
      ...savedBudgets.map((b) => b.category),
      ...expenses.map((e) => e.category),
    ])
  );

  // Build full budget list (saved limits or ৳0 for unsaved categories — never fake ৳17,000)
  const budgets: Budget[] = categories.map((category) => {
    const match = savedBudgets.find((b) => b.category === category);
    return { category, limit: match ? match.limit : 0 };
  });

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

  async function updateBudget(category: string, limit: number, month?: string) {
    const targetMonth = month || budgetMonth || getCurrentMonth();
    const cleanCategory = category.trim();
    if (!cleanCategory) {
      return "Category name is required.";
    }

    const { error } = await saveBudget({
      category: cleanCategory,
      limit_amount: limit,
      month: targetMonth,
    });
    if (error) {
      return error.message;
    }

    if (targetMonth === budgetMonth) {
      setSavedBudgets((prev) => {
        const exists = prev.some((b) => b.category === cleanCategory);
        if (exists) {
          return prev.map((b) =>
            b.category === cleanCategory ? { ...b, limit } : b
          );
        }
        return [...prev, { category: cleanCategory, limit }];
      });
    }
    return null;
  }

  return (
    <DemoDataContext.Provider
      value={{
        expenses,
        budgets,
        categories,
        budgetMonth,
        setBudgetMonth,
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
