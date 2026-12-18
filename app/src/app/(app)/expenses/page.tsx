
"use client";

import { useState } from "react";
import { useDemoData } from "@/context/DemoDataContext";

export default function ExpensesPage() {
  const { expenses, addExpense, deleteExpense } = useDemoData();

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Food");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("2026-12-18");

  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0 || !date) {
      alert("Please enter valid expense details.");
      return;
    }

    addExpense({
      title: title.trim(),
      category,
      amount: Number(amount),
      date,
    });

    setTitle("");
    setCategory("Food");
    setAmount("");
    setDate("2026-12-18");
    setShowForm(false);
  }

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-emerald-400">Manage your spending</p>
          <h1 className="mt-1 text-3xl font-bold text-white">
            Expenses
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Track and manage all your daily expenses.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
        >
          {showForm ? "Cancel" : "+ Add Expense"}
        </button>
      </div>

      {/* Summary */}
      <div className="rounded-2xl border border-slate-800 bg-[#101d2d] p-6">
        <p className="text-sm text-slate-400">Total Expenses</p>
        <h2 className="mt-2 text-3xl font-bold text-white">
          ৳{totalExpenses.toLocaleString("en-BD")}
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          {expenses.length} transactions recorded
        </p>
      </div>

      {/* Add expense form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-800 bg-[#101d2d] p-6"
        >
          <h2 className="text-lg font-semibold text-white">
            Add New Expense
          </h2>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Expense Name
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Lunch"
              className="w-full rounded-xl border border-slate-700 bg-[#07111f] px-4 py-3 text-white outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-[#07111f] px-4 py-3 text-white outline-none focus:border-emerald-500"
              >
                <option>Food</option>
                <option>Transport</option>
                <option>Shopping</option>
                <option>Bills</option>
                <option>Entertainment</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Amount (৳)
              </label>
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="500"
                className="w-full rounded-xl border border-slate-700 bg-[#07111f] px-4 py-3 text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-[#07111f] px-4 py-3 text-white outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
          >
            Save Expense
          </button>
        </form>
      )}

      {/* Expense list */}
      <div className="rounded-2xl border border-slate-800 bg-[#101d2d] p-6">
        <h2 className="mb-5 text-lg font-semibold text-white">
          Recent Transactions
        </h2>

        {expenses.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-400">
            No expenses yet. Add your first expense!
          </p>
        ) : (
          <div className="space-y-3">
            {expenses.map((expense) => (
              <div
                key={expense.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-[#0b1726] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-medium text-white">
                    {expense.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {expense.category} · {expense.date}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className="font-semibold text-white">
                    ৳{expense.amount.toLocaleString("en-BD")}
                  </p>

                  <button
                    onClick={() => deleteExpense(expense.id)}
                    className="text-sm text-red-400 transition hover:text-red-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
