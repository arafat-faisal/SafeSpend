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

const defaultBudgets: Budget[] = [
  { category: "Food", limit: 5000 },
  { category: "Transport", limit: 3000 },
  { category: "Shopping", limit: 4000 },
  { category: "Bills", limit: 3000 },
  { category: "Entertainment", limit: 2000 },
];

function getCurrentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

type DemoDataType = {
  expenses: Expense[];
  budgets: Budget[];
  addExpense: (expense: Omit<Expense, "id">) => Promise<string | null>;
  updateExpense: (id: string | number, expense: Omit<Expense, "id">) => Promise<string | null>;
  deleteExpense: (id: string | number) => Promise<string | null>;
  updateBudget: (category: string, limit: number) => Promise<string | null>;
};

const DemoDataContext = createContext<DemoDataType | undefined>(undefined);

export function DemoDataProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>(defaultBudgets);

  useEffect(() => {
    async function loadData() {
      const month = getCurrentMonth();
      const [{ data: expData }, { data: budData }] = await Promise.all([
        fetchExpenses(),
        fetchBudgets(month),
      ]);

      if (expData) {
        setExpenses(
          expData.map((e) => ({
            id: e.id,
            title: e.title,
            category: e.category,
            amount: Number(e.amount),
            date: e.date,
          }))
        );
      }

      if (budData && budData.length > 0) {
        setBudgets(
          defaultBudgets.map((def) => {
            const match = budData.find((b) => b.category === def.category);
            return match ? { category: match.category, limit: Number(match.limit_amount) } : def;
          })
        );
      }
    }

    loadData();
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
      value={{ expenses, budgets, addExpense, updateExpense, deleteExpense, updateBudget }}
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
