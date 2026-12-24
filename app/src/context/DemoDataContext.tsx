
"use client";

import { createContext, useContext, useState } from "react";

// 1. Expense data structure
export type Expense = {
  id: number;
  title: string;
  category: string;
  amount: number;
  date: string;
};

// 2. Budget data structure
export type Budget = {
  category: string;
  limit: number;
};

// 3. Sample expenses
const initialExpenses: Expense[] = [
  {
    id: 1,
    title: "Lunch",
    category: "Food",
    amount: 250,
    date: "2026-12-17",
  },
  {
    id: 2,
    title: "Bus fare",
    category: "Transport",
    amount: 80,
    date: "2026-12-16",
  },
  {
    id: 3,
    title: "Groceries",
    category: "Shopping",
    amount: 1200,
    date: "2026-12-15",
  },
  {
    id: 4,
    title: "Mobile recharge",
    category: "Bills",
    amount: 200,
    date: "2026-12-14",
  },
  {
    id: 5,
    title: "Coffee",
    category: "Food",
    amount: 150,
    date: "2026-12-13",
  },
];

// 4. Sample budgets
const initialBudgets: Budget[] = [
  { category: "Food", limit: 5000 },
  { category: "Transport", limit: 3000 },
  { category: "Shopping", limit: 4000 },
  { category: "Bills", limit: 3000 },
  { category: "Entertainment", limit: 2000 },
];

// 5. Shared data structure
type DemoDataType = {
  expenses: Expense[];
  budgets: Budget[];
  addExpense: (expense: Omit<Expense, "id">) => void;
  updateExpense: (id: number, expense: Omit<Expense, "id">) => void;
  deleteExpense: (id: number) => void;
};

const DemoDataContext = createContext<DemoDataType | undefined>(
  undefined
);

// 6. Provider makes the data available to all pages
export function DemoDataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [budgets] = useState(initialBudgets);

  // Add a new expense
  function addExpense(expense: Omit<Expense, "id">) {
    const newExpense = {
      ...expense,
      id: Date.now(),
    };

    setExpenses((currentExpenses) => [
      newExpense,
      ...currentExpenses,
    ]);
  }

  // Update an existing expense
  function updateExpense(
    id: number,
    updatedExpense: Omit<Expense, "id">
  ) {
    setExpenses((currentExpenses) =>
      currentExpenses.map((expense) =>
        expense.id === id
          ? { ...updatedExpense, id }
          : expense
      )
    );
  }

  // Delete an expense
  function deleteExpense(id: number) {
    setExpenses((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== id)
    );
  }

  return (
    <DemoDataContext.Provider
      value={{
        expenses,
        budgets,
        addExpense,
        updateExpense,
        deleteExpense,
      }}
    >
      {children}
    </DemoDataContext.Provider>
  );
}

// 7. Pages use this function to access shared data
export function useDemoData() {
  const context = useContext(DemoDataContext);

  if (!context) {
    throw new Error(
      "useDemoData must be used inside DemoDataProvider"
    );
  }

  return context;
}
