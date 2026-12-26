
"use client";

import { useState } from "react";
import { useDemoData } from "@/context/DemoDataContext";

export default function ExpensesPage() {
  const { expenses, categories, addExpense, updateExpense, deleteExpense } =
    useDemoData();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | number | null>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Food");
  const [customCategory, setCustomCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    const matchesCategory =
      filterCategory === "All" || expense.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  // Open an empty form for adding an expense
  function openAddForm() {
    setEditingId(null);
    setTitle("");
    setCategory(categories[0] || "Food");
    setCustomCategory("");
    setAmount("");
    setDate(new Date().toLocaleDateString("en-CA"));
    setShowForm(true);
  }

  // Load an existing expense into the form
  function handleEdit(expense: (typeof expenses)[number]) {
    setEditingId(expense.id);
    setTitle(expense.title);
    setCategory(expense.category);
    setCustomCategory("");
    setAmount(String(expense.amount));
    setDate(expense.date);
    setShowForm(true);
  }

  // Save a new or edited expense
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const finalCategory =
      category === "__custom__" ? customCategory.trim() : category;

    if (!title.trim() || !finalCategory || !amount || Number(amount) <= 0 || !date) {
      alert("Please enter valid expense details.");
      return;
    }

    const expenseData = {
      title: title.trim(),
      category: finalCategory,
      amount: Number(amount),
      date,
    };

    const err =
      editingId !== null
        ? await updateExpense(editingId, expenseData)
        : await addExpense(expenseData);

    if (err) {
      alert(err);
      return;
    }

    setShowForm(false);
    setEditingId(null);
    setTitle("");
    setCategory("Food");
    setAmount("");
    setDate(new Date().toLocaleDateString("en-CA"));
  }

  function handleCancel() {
    setShowForm(false);
    setEditingId(null);
  }

  return (
    <div className="space-y-8">

      {/* Page heading (compact single row) */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-emerald-950 lg:text-2xl">
            Expenses
          </h1>
          <p className="text-xs text-slate-600">
            Track and manage all your daily expenses
          </p>
        </div>

        <button
          onClick={showForm ? handleCancel : openAddForm}
          className="min-h-[44px] rounded-xl bg-[#14532D] px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#0B3B20] active:scale-[0.98] md:min-h-[38px]"
        >
          {showForm ? "Cancel" : "+ Add Expense"}
        </button>
      </div>

      {/* Summary card */}
      <div className="animate-fade-in-up rounded-xl border border-emerald-950/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,83,45,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Total Expenses
        </p>

        <h2 className="mt-1.5 text-2xl font-bold tabular-nums text-[#14532D]">
          ৳{totalExpenses.toLocaleString("en-BD")}
        </h2>

        <p className="mt-0.5 text-xs text-slate-500">
          {expenses.length} transactions recorded
        </p>
      </div>

      {/* Add / Edit form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[#C9DDCE] bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-bold text-gray-900">
            {editingId !== null ? "Edit Expense" : "Add New Expense"}
          </h2>

          {/* Expense name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Expense Name
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Lunch"
              required
              className="w-full rounded-xl border border-[#C9DDCE] bg-[#F8FAF9] px-4 py-3 text-gray-900 outline-none focus:border-[#267044]"
            />
          </div>

          {/* Category, Amount and Date */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#C9DDCE] bg-[#F8FAF9] px-4 py-3 text-gray-900 outline-none focus:border-[#267044]"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value="__custom__">+ Custom Category...</option>
              </select>

              {category === "__custom__" && (
                <input
                  type="text"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="Enter new category name"
                  required
                  className="mt-2 w-full rounded-xl border border-[#C9DDCE] bg-[#F8FAF9] px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-[#267044]"
                />
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Amount (৳)
              </label>

              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="500"
                required
                className="w-full rounded-xl border border-[#C9DDCE] bg-[#F8FAF9] px-4 py-3 text-gray-900 outline-none focus:border-[#267044]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full rounded-xl border border-[#C9DDCE] bg-[#F8FAF9] px-4 py-3 text-gray-900 outline-none focus:border-[#267044]"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-xl bg-[#14532D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B3B20]"
            >
              {editingId !== null ? "Update Expense" : "Save Expense"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="rounded-xl border border-[#C9DDCE] px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-[#EAF2EC]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Expense list */}
      <div className="rounded-2xl border border-[#C9DDCE] bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="text-xl font-bold text-gray-900">
            Recent Transactions
          </h2>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search expenses..."
              className="min-h-[44px] rounded-xl border border-[#C9DDCE] bg-[#F8FAF9] px-4 py-2 text-sm text-gray-900 outline-none focus:border-[#267044]"
            />

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="min-h-[44px] rounded-xl border border-[#C9DDCE] bg-[#F8FAF9] px-4 py-2 text-sm text-gray-900 outline-none focus:border-[#267044]"
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredExpenses.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">
            {expenses.length === 0
              ? "No expenses yet. Add your first expense!"
              : "No matching expenses found."}
          </p>
        ) : (
          <div className="space-y-3">
            {filteredExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#C9DDCE] bg-[#EAF2EC] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {expense.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-600">
                    {expense.category} · {expense.date}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className="font-bold text-[#14532D]">
                    ৳{expense.amount.toLocaleString("en-BD")}
                  </p>

                  <button
                    onClick={() => handleEdit(expense)}
                    className="min-h-[44px] min-w-[44px] rounded-lg px-2 text-sm font-semibold text-[#267044] hover:bg-white hover:text-[#14532D]"
                  >
                    Edit
                  </button>

                  <button
                    onClick={async () => {
                      if (window.confirm("Delete this expense?")) {
                        const err = await deleteExpense(expense.id);
                        if (err) alert(err);
                      }
                    }}
                    className="min-h-[44px] min-w-[44px] rounded-lg px-2 text-sm font-semibold text-red-600 hover:bg-red-50 hover:text-red-800"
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
