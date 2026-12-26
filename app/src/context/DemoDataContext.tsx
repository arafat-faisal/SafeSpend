"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  getExpenses as fetchExpenses,
  addExpense as insertExpense,
  updateExpense as patchExpense,
  deleteExpense as removeExpense,
} from "@/lib/supabase/expenses";
import { getBudgets as fetchBudgets } from "@/lib/supabase/budgets";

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

type DemoDataType = {
  expenses: Expense[];
  budgets: Budget[];
  addExpense: (expense: Omit<Expense, "id">) => Promise<void>;
  updateExpense: (id: string | number, expense: Omit<Expense, "id">) => Promise<void>;
  deleteExpense: (id: string | number) => Promise<void>;
};

const DemoDataContext = createContext<DemoDataType | undefined>(undefined);

export function DemoDataProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>(defaultBudgets);

  useEffect(() => {
    async function loadData() {
      const [{ data: expData }, { data: budData }] = await Promise.all([
        fetchExpenses(),
        fetchBudgets(),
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
          budData.map((b) => ({
            category: b.category,
            limit: Number(b.limit_amount),
          }))
        );
      }
    }

    loadData();
  }, []);

  async function addExpense(expense: Omit<Expense, "id">) {
    const { data, error } = await insertExpense(expense);
    if (!error && data) {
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
    }
  }

  async function updateExpense(id: string | number, updated: Omit<Expense, "id">) {
    const { data, error } = await patchExpense(String(id), updated);
    if (!error && data) {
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
    }
  }

  async function deleteExpense(id: string | number) {
    const { error } = await removeExpense(String(id));
    if (!error) {
      setExpenses((prev) => prev.filter((e) => e.id !== id));
    }
  }

  return (
    <DemoDataContext.Provider
      value={{ expenses, budgets, addExpense, updateExpense, deleteExpense }}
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
